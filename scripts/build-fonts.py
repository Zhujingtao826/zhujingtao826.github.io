#!/usr/bin/env python3
"""
Rebuild the two Chinese WOFF2 subsets after adding a lot of new Chinese text.

Why this exists
---------------
The site self-hosts Noto Serif SC and Noto Sans SC to stay fast and independent
of font CDNs. Shipping a full Chinese family would add tens of megabytes, so
the WOFF2 files only contain the glyphs used by the page. Any new Chinese
character that is not in the subset still renders with the visitor's local
Chinese font. Run this script if you want the new characters to use Noto too.

Usage
-----
    npm run fonts
    # or: python scripts/build-fonts.py

Requirements
------------
    pip install fonttools brotli

Source fonts (Windows Noto variable fonts by default):
    C:/Windows/Fonts/NotoSerifSC-VF.ttf
    C:/Windows/Fonts/NotoSansSC-VF.ttf

Override the paths if needed:
    NOTO_SERIF_SC=/path/to/NotoSerifSC.ttf NOTO_SANS_SC=/path/to/NotoSansSC.ttf npm run fonts

The source fonts are not redistributed in this repository. The small generated
subsets in assets/fonts/ are what the site loads.
"""

from __future__ import annotations

import os
import string
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

TEXT_FILES = [
    ROOT / "content.js",
    ROOT / "index.html",
    ROOT / "assets" / "js" / "app.js",
]

PUNCTUATION = (
    "　，。；：？！、（）《》「」『』〈〉【】“”‘’…—–·×©•→↗←↑↓≥≤≈≠±"
    "ϵεαβγλμπσΩ"
)

SOURCES = {
    "serif": {
        "env": "NOTO_SERIF_SC",
        "candidates": [
            Path("C:/Windows/Fonts/NotoSerifSC-VF.ttf"),
            Path("C:/Windows/Fonts/NotoSerifSC-VF.otf"),
            Path("/usr/share/fonts/truetype/noto/NotoSerifSC-VF.ttf"),
            Path("/Library/Fonts/NotoSerifSC-VF.ttf"),
        ],
        "output": ROOT / "assets" / "fonts" / "noto-serif-sc-subset.woff2",
    },
    "sans": {
        "env": "NOTO_SANS_SC",
        "candidates": [
            Path("C:/Windows/Fonts/NotoSansSC-VF.ttf"),
            Path("C:/Windows/Fonts/NotoSansSC-VF.otf"),
            Path("/usr/share/fonts/truetype/noto/NotoSansSC-VF.ttf"),
            Path("/Library/Fonts/NotoSansSC-VF.ttf"),
        ],
        "output": ROOT / "assets" / "fonts" / "noto-sans-sc-subset.woff2",
    },
}


def resolve_source(kind: str, spec: dict) -> Path:
    override = os.environ.get(spec["env"])
    if override:
        path = Path(override)
        if path.exists():
            return path
        raise SystemExit(f"✗ {spec['env']} 指向的字体不存在：{path}")
    for candidate in spec["candidates"]:
        if candidate.exists():
            return candidate
    raise SystemExit(
        f"✗ 找不到 {kind} 的 Noto 源字体。\n"
        f"  已尝试：{', '.join(str(p) for p in spec['candidates'])}\n"
        f"  请从 Google Fonts 下载 Noto Serif SC / Noto Sans SC 可变字体，\n"
        f"  或通过环境变量 {spec['env']} 指定字体路径后重试。"
    )


def collect_characters() -> set[str]:
    text = ""
    for path in TEXT_FILES:
        if path.exists():
            text += path.read_text(encoding="utf-8")
    chars = set(text)
    chars |= set(string.printable.strip())
    chars |= set(PUNCTUATION)
    # Keep the normal space and non-breaking space; drop other control characters.
    chars = {ch for ch in chars if ch.isprintable() or ch in "\u00a0"}
    chars.add(" ")
    chars.add("\u00a0")
    return chars


def main() -> int:
    try:
        import fontTools  # noqa: F401
        import brotli  # noqa: F401
    except ImportError:
        print(
            "✗ 缺少字体子集工具。请先运行：\n"
            "    python -m pip install fonttools brotli\n"
            "然后重新执行 npm run fonts。",
            file=sys.stderr,
        )
        return 1

    chars = collect_characters()
    cjk = [ch for ch in chars if "\u4e00" <= ch <= "\u9fff"]
    print(f"从网站文本中收集到 {len(chars)} 个字符（其中汉字 {len(cjk)} 个）。")

    with tempfile.TemporaryDirectory(prefix="jt-glyphs-") as tmp:
        glyph_file = Path(tmp) / "glyphs.txt"
        glyph_file.write_text("".join(sorted(chars)), encoding="utf-8")

        for kind, spec in SOURCES.items():
            source = resolve_source(kind, spec)
            output = spec["output"]
            output.parent.mkdir(parents=True, exist_ok=True)
            cmd = [
                sys.executable,
                "-m",
                "fontTools.subset",
                str(source),
                f"--text-file={glyph_file}",
                "--flavor=woff2",
                f"--output-file={output}",
                "--layout-features=*",
                "--no-hinting",
                "--desubroutinize",
                "--name-IDs=*",
                "--name-languages=*",
                "--notdef-glyph",
                "--notdef-outline",
                "--recommended-glyphs",
            ]
            result = subprocess.run(cmd, capture_output=True, text=True)
            if result.returncode != 0:
                print(result.stderr[-1600:], file=sys.stderr)
                print(f"✗ 生成 {output.name} 失败。", file=sys.stderr)
                return result.returncode
            print(f"✓ {output.relative_to(ROOT)}  ({output.stat().st_size / 1024:.0f} KB)")

    print("\n字体子集已更新。运行 npm run dev 预览效果；记得把 assets/fonts/ 一起提交。\n")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
