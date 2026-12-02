#!/usr/bin/env python3
"""Normalize the colliding Ashen-Pact contributor ID namespaces.

Default behavior is a dry run. Pass --apply to write the changes.
Only the two explicitly listed source files are touched.
"""
from __future__ import annotations

import argparse
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MIGRATIONS = (
    ("card-candidates/deepseek/deepseek_AP1000_V2.md", "DS"),
    ("card-candidates/meta-ai/metaai50card_AP1000_V2.md", "MA"),
)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--apply", action="store_true", help="write normalized IDs")
    args = parser.parse_args()
    errors = []

    for relative_path, new_prefix in MIGRATIONS:
        path = ROOT / relative_path
        if not path.is_file():
            errors.append(f"Missing file: {relative_path}")
            continue

        content = path.read_text(encoding="utf-8")
        old_re = re.compile(r"(?<![A-Z0-9])AI-(\d{3})(?!\d)")
        new_re = re.compile(
            rf"(?<![A-Z0-9]){re.escape(new_prefix)}-(\d{{3}})(?!\d)"
        )
        old_ids = set(old_re.findall(content))
        new_ids = set(new_re.findall(content))
        expected = {f"{number:03d}" for number in range(1, 51)}

        if old_ids:
            if old_ids != expected:
                errors.append(
                    f"{relative_path}: expected AI-001..AI-050, found "
                    f"{len(old_ids)} distinct IDs"
                )
                continue
            updated = old_re.sub(
                lambda match: f"{new_prefix}-{match.group(1)}", content
            )
        elif new_ids == expected:
            updated = content
        else:
            errors.append(
                f"{relative_path}: no complete AI-001..050 or "
                f"{new_prefix}-001..050 set found"
            )
            continue

        if args.apply and updated != content:
            path.write_text(updated, encoding="utf-8")
        status = "UPDATED" if args.apply and updated != content else "READY"
        print(f"{status}: {relative_path} -> {new_prefix}-001..{new_prefix}-050")

    if errors:
        for error in errors:
            print(f"ERROR: {error}")
        return 1

    print("No cards were added, removed, or reordered.")
    if not args.apply:
        print("Dry run only. Re-run with --apply to write changes.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
