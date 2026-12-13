#!/usr/bin/env python3
"""
74-publish-muse-gists.py — Publish/Update Muse General & Private Prompts via native `gitmap gist`.
Saves structured publication telemetry into `.ai-memory/temp-agents/muse-gists.json`.
"""
from __future__ import annotations

import argparse
from importlib import import_module
import json
from pathlib import Path
import shutil
import subprocess
import sys

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

SCRIPTS_DIR = Path(__file__).resolve().parent
REPO_ROOT = SCRIPTS_DIR.parent
sys.path.insert(0, str(SCRIPTS_DIR))
core = import_module("80-python-error-and-json-core")

ExitCodeType = core.ExitCodeType
DEFAULT_GENERAL_GIST_ID = "e75dbfc1ff43a8c8f88195f68e96a5f4"
DEFAULT_PRIVATE_GIST_ID = "4d6e347794cedca220f78c1ad5a7dc35"
GENERAL_PATH = "01-prompts/27-muse-prompts/general/01-muse-master-prompt.md"
PRIVATE_PATH = "01-prompts/27-muse-prompts/private/01-muse-master-prompt.md"


def parse_cli_args() -> argparse.Namespace:
    """Parse CLI arguments for Muse gist deployment."""
    parser = argparse.ArgumentParser(description="Update Muse General and Private GitHub Gists via gitmap gist")
    parser.add_argument("--dry-run", action="store_true", help="Simulate updates without calling GitHub API")
    parser.add_argument("--status", action="store_true", help="Inspect SQLite parity for Muse gists")
    parser.add_argument("--general-id", default="", help="Override target General Muse Gist ID")
    parser.add_argument("--private-id", default="", help="Override target Private Muse Gist ID")
    parser.add_argument("--create-new", action="store_true", help="Create brand new gists instead of updating canonical IDs")
    parser.add_argument("--force", action="store_true", help="Force PATCH even when local SHA-256 matches")

    return parser.parse_args()


def resolve_gist_id(explicit_id: str, saved_id: str, fallback_id: str, is_create_new: bool) -> str:
    """Resolve effective Gist ID honoring --create-new."""
    if is_create_new:
        return ""

    return explicit_id.strip() or saved_id.strip() or fallback_id


def load_saved_ids(state_file: Path) -> tuple[str, str]:
    """Load saved gist IDs from previous run state if present."""
    if not state_file.is_file():
        return "", ""
    res = core.load_json_dict(state_file)
    if not res.is_safe:
        return "", ""
    gen_id = str(res.value.get("general", {}).get("gist_id", "") or "")
    priv_id = str(res.value.get("private", {}).get("gist_id", "") or "")

    return gen_id, priv_id


def run_gitmap_gist(local_rel: str, remote_name: str, gist_id: str, is_public: bool, args: argparse.Namespace) -> dict:
    """Invoke `gitmap gist upload --json` and return parsed first outcome."""
    gitmap_bin = shutil.which("gitmap") or "gitmap"
    cmd = [gitmap_bin, "gist", "upload", local_rel, "--filename", remote_name, "--json"]
    cmd.append("--public" if is_public else "--secret")
    if gist_id and not args.create_new:
        cmd.extend(["--id", gist_id])
    if args.dry_run:
        cmd.append("--dry-run")
    if args.force:
        cmd.append("--force")

    proc = subprocess.run(cmd, cwd=str(REPO_ROOT), capture_output=True, text=True, encoding="utf-8", errors="replace")
    if proc.returncode != 0:
        raise RuntimeError(proc.stderr.strip() or proc.stdout.strip() or "gitmap gist upload failed")

    payload = json.loads(proc.stdout)
    outcomes = payload.get("outcomes") or [{}]

    return outcomes[0]


def format_record(outcome: dict, is_public: bool) -> dict:
    """Convert gitmap gist JSON outcome to Muse summary record."""
    return {
        "html_url": str(outcome.get("htmlUrl", "")),
        "raw_url": str(outcome.get("rawUrl", "")),
        "gist_id": str(outcome.get("gistId", "")),
        "status": str(outcome.get("status", "")),
        "public": is_public,
    }


def main() -> int:
    """CLI entrypoint."""
    args = parse_cli_args()
    state_file = REPO_ROOT / ".ai-memory" / "temp-agents" / "muse-gists.json"
    saved_gen, saved_priv = load_saved_ids(state_file)
    gen_id = resolve_gist_id(args.general_id, saved_gen, DEFAULT_GENERAL_GIST_ID, args.create_new)
    priv_id = resolve_gist_id(args.private_id, saved_priv, DEFAULT_PRIVATE_GIST_ID, args.create_new)

    if args.status:
        proc = subprocess.run([shutil.which("gitmap") or "gitmap", "gist", "status"], cwd=str(REPO_ROOT))
        return proc.returncode

    gen_out = run_gitmap_gist(GENERAL_PATH, "01-muse-master-prompt-general.md", gen_id, True, args)
    priv_out = run_gitmap_gist(PRIVATE_PATH, "01-muse-master-prompt-private.md", priv_id, False, args)
    summary = {"general": format_record(gen_out, True), "private": format_record(priv_out, False)}
    print(json.dumps(summary, indent=2))
    if not args.dry_run:
        core.write_json_file(state_file, summary)

    return ExitCodeType.SUCCESS.value


if __name__ == "__main__":
    sys.exit(main())
