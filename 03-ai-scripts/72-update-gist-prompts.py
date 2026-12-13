#!/usr/bin/env python3
"""
72-update-gist-prompts.py — Native `gitmap gist` Prompt Sync Orchestrator.
Delegates prompt Gist uploads to native `gitmap gist upload` (with SQLite parity
and similarity-based reuse in gist.db) with `gh gist edit` fallback when `gitmap`
is unavailable on PATH.
"""
from __future__ import annotations

import argparse
from dataclasses import dataclass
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


@dataclass(frozen=True)
class GistTargetSpec:
    """Target prompt mapping for Gist synchronization."""

    gist_id: str
    remote_filename: str
    local_path: str
    description: str


TARGET_GISTS: tuple[GistTargetSpec, ...] = (
    GistTargetSpec(
        "9fe8c6fb25ab0e409a22e9c2624915da",
        "00-universal-common-foundation-prompt.md",
        "01-prompts/35-universal-single-file-prompts/00-universal-common-foundation-prompt.md",
        "Universal Common Foundation Master Prompt",
    ),
    GistTargetSpec(
        "fd0953a5f2bfbbc91ae6e3666c5f7c37",
        "python-any-task-prompt.md",
        "01-prompts/35-universal-single-file-prompts/01-universal-python-task-automation-prompt.md",
        "Python Any Task Master Prompt",
    ),
    GistTargetSpec(
        "11900295ef222d921bd646923fbcff3d",
        "universal-wp-modernizing-master-prompt.md",
        "01-prompts/35-universal-single-file-prompts/02-universal-wordpress-elementor-modification-prompt.md",
        "WordPress Modernization Master Prompt",
    ),
    GistTargetSpec(
        "9ee32e9568d0afc4ee4c49c86bedb9e8",
        "elementor-modify-pixel-perfect-loop.md",
        "01-prompts/35-universal-single-file-prompts/elementor-modify-pixel-perfect-loop.md",
        "Elementor Pixel-Perfect Loop Prompt",
    ),
    GistTargetSpec(
        "faa0881913e4029b36951828418f5316",
        "07-universal-ai-memory-folder-structure-prompt.md",
        "01-prompts/35-universal-single-file-prompts/07-universal-ai-memory-folder-structure-prompt.md",
        "Universal AI Memory Folder Structure Prompt",
    ),
    GistTargetSpec(
        "029a817118a07a7ff270eb1d8b20a6eb",
        "Universal Binary Deployment Standalone Prompt.md",
        "01-prompts/35-universal-single-file-prompts/03-universal-binary-deployment-prompt.md",
        "Universal Binary Deployment Standalone Prompt",
    ),
    GistTargetSpec(
        "",
        "04-developer-daily-master-prompt.md",
        "01-prompts/35-universal-single-file-prompts/04-developer-daily-master-prompt.md",
        "Developer Daily Master Prompt",
    ),
    GistTargetSpec(
        "",
        "05-universal-email-integration-prompt.md",
        "01-prompts/35-universal-single-file-prompts/05-universal-email-integration-prompt.md",
        "Universal Email Integration Master Prompt",
    ),
    GistTargetSpec(
        "",
        "06-workstation-and-chat-optimization-prompt.md",
        "01-prompts/35-universal-single-file-prompts/06-workstation-and-chat-optimization-prompt.md",
        "Workstation and Chat Optimization Prompt",
    ),
    GistTargetSpec(
        "e75dbfc1ff43a8c8f88195f68e96a5f4",
        "01-muse-master-prompt-general.md",
        "01-prompts/27-muse-prompts/general/01-muse-master-prompt.md",
        "Muse Master Prompt (General)",
    ),
    GistTargetSpec(
        "4d6e347794cedca220f78c1ad5a7dc35",
        "01-muse-master-prompt-private.md",
        "01-prompts/27-muse-prompts/private/01-muse-master-prompt.md",
        "Muse Master Prompt (Private)",
    ),
)


def resolve_gitmap_binary() -> str:
    """Resolve gitmap executable on PATH when available."""
    return shutil.which("gitmap") or ""


def build_gitmap_upload_cmd(gitmap_bin: str, target: GistTargetSpec, is_dry_run: bool, is_force: bool) -> list[str]:
    """Build native `gitmap gist upload` command arguments."""
    cmd = [gitmap_bin, "gist", "upload", target.local_path, "--filename", target.remote_filename, "--desc", target.description, "--json"]
    if target.gist_id:
        cmd.extend(["--id", target.gist_id])
    if is_dry_run:
        cmd.append("--dry-run")
    if is_force:
        cmd.append("--force")

    return cmd


def sync_via_gitmap(gitmap_bin: str, target: GistTargetSpec, is_dry_run: bool, is_force: bool) -> tuple[bool, str]:
    """Execute native gitmap gist upload for a single prompt."""
    cmd = build_gitmap_upload_cmd(gitmap_bin, target, is_dry_run, is_force)
    res = subprocess.run(cmd, cwd=str(REPO_ROOT), capture_output=True, text=True, encoding="utf-8", errors="replace")
    if res.returncode != 0:
        msg = res.stderr.strip() or res.stdout.strip() or "gitmap gist upload failed"
        return False, msg

    return True, summarize_gitmap_json(res.stdout, target)


def summarize_gitmap_json(raw_stdout: str, target: GistTargetSpec) -> str:
    """Extract compact URL and status message from `gitmap gist upload --json`."""
    try:
        payload = json.loads(raw_stdout)
        outcomes = payload.get("outcomes") or []
        if not outcomes:
            return raw_stdout.strip()
        first = outcomes[0]
        status = first.get("status", "UNKNOWN")
        url = first.get("rawUrl") or first.get("htmlUrl") or f"https://gist.github.com/{first.get('gistId', target.gist_id)}"
        return f"[{status}] {url}"
    except json.JSONDecodeError:
        return raw_stdout.strip()


def sync_via_gh_fallback(target: GistTargetSpec, resolved: Path, is_dry_run: bool) -> tuple[bool, str]:
    """Fallback to `gh gist edit` when gitmap binary is absent and gist_id is known."""
    if not target.gist_id:
        return False, "Cannot auto-discover new Gist without `gitmap` CLI installed"
    if is_dry_run:
        return True, f"[DRY-RUN fallback] {target.local_path} -> {target.gist_id}"
    cmd = ["gh", "gist", "edit", target.gist_id, "--filename", target.remote_filename, str(resolved)]
    res = subprocess.run(cmd, cwd=str(REPO_ROOT), capture_output=True, text=True, encoding="utf-8", errors="replace")
    if res.returncode != 0:
        return False, res.stderr.strip() or res.stdout.strip() or "gh gist edit failed"

    return True, f"https://gist.github.com/{target.gist_id}"


def sync_single_target(gitmap_bin: str, target: GistTargetSpec, is_dry_run: bool, is_force: bool) -> tuple[bool, str]:
    """Synchronize single prompt file through gitmap gist or gh fallback."""
    resolved = REPO_ROOT / target.local_path
    if not resolved.is_file():
        return False, f"Missing file: {target.local_path}"
    if gitmap_bin:
        return sync_via_gitmap(gitmap_bin, target, is_dry_run, is_force)

    return sync_via_gh_fallback(target, resolved, is_dry_run)


def run_status(gitmap_bin: str) -> int:
    """Display gitmap gist parity status or verify target files."""
    if gitmap_bin:
        res = subprocess.run([gitmap_bin, "gist", "status"], cwd=str(REPO_ROOT))
        return res.returncode

    for target in TARGET_GISTS:
        is_present = (REPO_ROOT / target.local_path).is_file()
        print(f"  - {target.description}: {target.local_path} (exists={is_present})")

    return ExitCodeType.SUCCESS.value


def run_sync(is_dry_run: bool, is_force: bool) -> int:
    """Run synchronization across all configured prompt Gists."""
    gitmap_bin = resolve_gitmap_binary()
    has_all_ok = True
    for target in TARGET_GISTS:
        is_ok, message = sync_single_target(gitmap_bin, target, is_dry_run, is_force)
        tag = "OK" if is_ok else "FAIL"
        print(f"[{tag}] {target.description} ({target.remote_filename})\n      -> {message}")
        if not is_ok:
            has_all_ok = False

    return ExitCodeType.SUCCESS.value if has_all_ok else ExitCodeType.GENERAL_ERROR.value


def parse_cli_args() -> argparse.Namespace:
    """Parse CLI arguments."""
    parser = argparse.ArgumentParser(description="Synchronize master prompts via native gitmap gist")
    parser.add_argument("--dry-run", action="store_true", help="Preview gist match/upload without mutating GitHub")
    parser.add_argument("--force", action="store_true", help="Force upload even when local SHA-256 matches")
    parser.add_argument("--status", action="store_true", help="Show SQLite gist.db parity status")

    return parser.parse_args()


def main() -> int:
    """CLI entrypoint."""
    args = parse_cli_args()
    if args.status:
        return run_status(resolve_gitmap_binary())

    return run_sync(is_dry_run=args.dry_run, is_force=args.force)


if __name__ == "__main__":
    sys.exit(main())
