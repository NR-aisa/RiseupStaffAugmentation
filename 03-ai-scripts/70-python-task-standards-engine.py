"""Reusable Python task standards engine: repository, logger, and OS utilities.

Re-exports core Result/AppError/Enum/JSON primitives from `80-python-error-and-json-core.py`
to keep every file compact and backwards-compatible.
"""

from __future__ import annotations

import re
import sqlite3
import sys
from contextlib import contextmanager
from dataclasses import dataclass
from datetime import datetime, timezone
from enum import Enum
from importlib import import_module
from pathlib import Path
from typing import Any, Iterator, Protocol

sys.path.insert(0, str(Path(__file__).resolve().parent))
core = import_module("80-python-error-and-json-core")

ActionType = core.ActionType
AppError = core.AppError
AppErrorCodeType = core.AppErrorCodeType
BaseParsableEnum = core.BaseParsableEnum
EncodingConstants = core.EncodingConstants
ExitCodeType = core.ExitCodeType
LogBadgeConstants = core.LogBadgeConstants
ProtectedNameConstants = core.ProtectedNameConstants
Result = core.Result
TaskCategoryType = core.TaskCategoryType
capture_call_stack = core.capture_call_stack
flatten_json_scalars = core.flatten_json_scalars
format_exception_trace = core.format_exception_trace
load_json_dict = core.load_json_dict
unwrap_data_envelope = core.unwrap_data_envelope
write_json_file = core.write_json_file
write_text_file = core.write_text_file


class TaskSqlType(str, Enum):
    """SQL statements for task execution repository."""

    PRAGMA_BUSY_TIMEOUT = "PRAGMA busy_timeout = 5000"
    CREATE_TABLE = (
        "CREATE TABLE IF NOT EXISTS TaskExecutions ("
        "task_id TEXT PRIMARY KEY, action TEXT NOT NULL, category TEXT NOT NULL, "
        "status TEXT NOT NULL, target_path TEXT NOT NULL, items_affected INTEGER NOT NULL, "
        "duration_sec REAL NOT NULL, executed_at TEXT NOT NULL)"
    )
    INSERT = "INSERT INTO TaskExecutions VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'))"
    SELECT_LATEST = "SELECT * FROM TaskExecutions ORDER BY executed_at DESC LIMIT ?"


@dataclass(frozen=True)
class TaskExecutionRecord:
    """Immutable audit record representing an automated task execution."""

    task_id: str
    action: str
    category: str
    status: str
    target_path: str
    items_affected: int
    duration_sec: float
    executed_at: str = ""


class ITaskRepository(Protocol):
    """Interface isolating SQL execution behind a repository contract."""

    def record_task(self, record: TaskExecutionRecord) -> Result[bool]: ...
    def list_latest(self, limit: int = 10) -> Result[tuple[TaskExecutionRecord, ...]]: ...


class SqliteTaskRepository:
    """SQLite implementation of ITaskRepository keeping init errors unswallowed."""

    def __init__(self, db_path: Path | str = "logs/tasks.db") -> None:
        self._db_path = Path(db_path)
        self.init_result: Result[bool] = self._prepare_storage()

    def _prepare_storage(self) -> Result[bool]:
        """Create storage directory if missing and initialize schema."""
        try:
            self._db_path.parent.mkdir(parents=True, exist_ok=True)
        except OSError as exc:
            return Result.fail(AppError.from_exception(AppErrorCodeType.DATABASE_ERROR.value, exc, "init_db"))

        return self._init_db()

    @contextmanager
    def _open_conn(self) -> Iterator[sqlite3.Connection]:
        """Open SQLite connection and ensure clean closure."""
        conn = sqlite3.connect(str(self._db_path), timeout=5.0)
        conn.row_factory = sqlite3.Row
        conn.execute(TaskSqlType.PRAGMA_BUSY_TIMEOUT.value)
        try:
            yield conn
            conn.commit()
        finally:
            conn.close()

    def _init_db(self) -> Result[bool]:
        """Initialize database schema preserving exception traces."""
        try:
            with self._open_conn() as conn:
                conn.execute(TaskSqlType.CREATE_TABLE.value)

                return Result.ok(True)
        except sqlite3.Error as err:
            return Result.fail(AppError.from_exception(AppErrorCodeType.DATABASE_ERROR.value, err, "init_db"))

    def record_task(self, r: TaskExecutionRecord) -> Result[bool]:
        """Record task execution into SQLite database."""
        if self.init_result.has_error:
            return Result.fail(self.init_result.error)
        try:
            params = (r.task_id, r.action, r.category, r.status, r.target_path, r.items_affected, r.duration_sec)
            with self._open_conn() as conn:
                conn.execute(TaskSqlType.INSERT.value, params)

                return Result.ok(True)
        except sqlite3.Error as err:
            return Result.fail(AppError.from_exception(AppErrorCodeType.DATABASE_ERROR.value, err, "record_task"))

    def list_latest(self, limit: int = 10) -> Result[tuple[TaskExecutionRecord, ...]]:
        """List latest task records."""
        if self.init_result.has_error:
            return Result.fail(self.init_result.error)
        try:
            with self._open_conn() as conn:
                rows = conn.execute(TaskSqlType.SELECT_LATEST.value, (limit,)).fetchall()
                records = tuple(TaskExecutionRecord(r[0], r[1], r[2], r[3], r[4], r[5], r[6], r[7]) for r in rows)

                return Result.ok(records)
        except sqlite3.Error as err:
            return Result.fail(AppError.from_exception(AppErrorCodeType.DATABASE_ERROR.value, err, "list_latest"))


class TaskLogger:
    """Console and LF file logger with stack traces and GitMap envelope summaries."""

    def __init__(self, log_path: Path | str | None = None, is_verbose: bool = False) -> None:
        self.is_verbose = is_verbose
        self.log_path = Path(log_path) if log_path else Path("logs/task.log")
        self.enable_ansi = sys.stdout.isatty()
        self._start_time = datetime.now(timezone.utc)
        self._events: list[dict[str, Any]] = []
        self._error_count = 0
        self._warn_count = 0
        self._last_error: dict[str, Any] | None = None
        self.log_path.parent.mkdir(parents=True, exist_ok=True)

    def _write_file(self, line: str) -> None:
        """Write line to file with LF line ending."""
        try:
            clean_line = re.sub(r"\033\[[0-9;]*m", "", line)
            with open(self.log_path, "a", encoding=EncodingConstants.UTF8, newline="\n") as handle:
                handle.write(clean_line + "\n")
        except OSError as exc:
            self._last_error = AppError.from_exception(AppErrorCodeType.IO_ERROR.value, exc, "task_logger").to_dict()

    def _append_trace_lines(self, stack_trace: str) -> None:
        """Write stack trace lines into task log whenever supplied."""
        clean = stack_trace.strip()
        if not clean:
            return
        for line in clean.splitlines():
            self._write_file(f"    {line}")

    def log(self, badge: str, message: str, details: dict[str, Any] | None = None) -> None:
        """Log entry to console, LF file log, and event ledger."""
        now = datetime.now(timezone.utc)
        print(f"{badge} {message}")
        self._write_file(f"[{now.strftime('%Y-%m-%d %H:%M:%S')}] {badge} {message}")
        self._error_count += 1 if badge == LogBadgeConstants.FAIL else 0
        self._warn_count += 1 if badge == LogBadgeConstants.WARN else 0
        info = dict(details or {})
        self._append_trace_lines(str(info.get("stackTrace") or ""))
        self._events.append({"timestamp": now.isoformat(), "badge": badge, "message": message, "details": info})

    def fail_app_error(self, error: AppError) -> None:
        """Record full AppError metadata including stack trace without swallowing anything."""
        self._last_error = error.to_dict()
        details = dict(error.details)
        if error.stack_trace:
            details["stackTrace"] = error.stack_trace
        self.fail(str(error), details=details)

    def ok(self, message: str, details: dict[str, Any] | None = None) -> None:
        """Log success message."""
        self.log(LogBadgeConstants.OK, message, details)

    def fail(self, message: str, details: dict[str, Any] | None = None) -> None:
        """Log failure message preserving trace details."""
        if self._last_error is None:
            self._last_error = {"message": message, "details": dict(details or {}), "stackTrace": str((details or {}).get("stackTrace") or "")}
        self.log(LogBadgeConstants.FAIL, message, details)

    def warn(self, message: str, details: dict[str, Any] | None = None) -> None:
        """Log warning message."""
        self.log(LogBadgeConstants.WARN, message, details)

    def skip(self, message: str, details: dict[str, Any] | None = None) -> None:
        """Log skipped item message."""
        self.log(LogBadgeConstants.SKIP, message, details)

    def info(self, message: str, details: dict[str, Any] | None = None) -> None:
        """Log info message."""
        self.log(LogBadgeConstants.INFO, message, details)

    def write_summary(self, status: str, summary_path: Path | str = "logs/taskSummary.json") -> Result[Path]:
        """Persist GitMap data.attributes task summary JSON including lastError when present."""
        end_time = datetime.now(timezone.utc)
        attrs: dict[str, Any] = {
            "status": status,
            "startedAt": self._start_time.isoformat(),
            "finishedAt": end_time.isoformat(),
            "errorCount": self._error_count,
            "warningCount": self._warn_count,
            "eventsCount": len(self._events),
        }
        if self._last_error is not None:
            attrs["lastError"] = self._last_error

        return write_json_file(summary_path, {"data": {"attributes": attrs}}, operation="write_summary")


def calculate_disk_gauge(free_gb: float, total_gb: float, bar_width: int = 20) -> str:
    """Render an ASCII progress bar gauge representing free disk space percentage."""
    if total_gb <= 0:
        return "[" + " " * bar_width + "] 0.0%"

    free_ratio = max(0.0, min(1.0, free_gb / total_gb))
    filled_chars = int(free_ratio * bar_width)
    empty_chars = bar_width - filled_chars
    percent = free_ratio * 100.0
    return f"[{'#' * filled_chars}{'-' * empty_chars}] {percent:.1f}% free"


def is_elevated_admin() -> bool:
    """Return True if running process possesses administrator privileges."""
    try:
        import ctypes

        return bool(ctypes.windll.shell32.IsUserAnAdmin())
    except Exception:
        import os

        return hasattr(os, "getuid") and os.getuid() == 0


def main() -> int:
    """Self-test and verification entrypoint."""
    logger = TaskLogger()
    logger.ok("Task standards engine loaded successfully")
    logger.info(f"Sample disk gauge: {calculate_disk_gauge(15.5, 100.0)}")
    logger.info(f"Process elevation: is_admin={is_elevated_admin()}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
