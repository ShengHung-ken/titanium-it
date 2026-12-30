"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { isSafeNavHref, type NavGameItem } from "@/lib/site-content";

function initialRows(value: string, fallback: NavGameItem[]): NavGameItem[] {
  if (value.trim()) {
    try {
      const parsed: unknown = JSON.parse(value);
      if (Array.isArray(parsed)) {
        const rows = parsed
          .filter(
            (item): item is NavGameItem =>
              !!item &&
              typeof item === "object" &&
              typeof (item as NavGameItem).label === "string" &&
              typeof (item as NavGameItem).href === "string",
          )
          .map((item) => ({ label: item.label, href: item.href }));
        if (rows.length > 0) return rows;
      }
    } catch {
      /* 用預設三項 */
    }
  }
  return fallback.map((item) => ({ ...item }));
}

/** 遊戲專區下拉子項編輯器：新增／修改／刪除／排序，存 JSON 設定同步前台。 */
export function NavGamesEditor({
  value,
  fallback,
  disabled,
  onChange,
}: {
  value: string;
  fallback: NavGameItem[];
  disabled?: boolean;
  onChange: (json: string) => void;
}) {
  const [rows, setRows] = useState<NavGameItem[]>(() => initialRows(value, fallback));

  const commit = (next: NavGameItem[]) => {
    setRows(next);
    onChange(JSON.stringify(next));
  };
  const update = (index: number, patch: Partial<NavGameItem>) =>
    commit(rows.map((row, i) => (i === index ? { ...row, ...patch } : row)));
  const move = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= rows.length) return;
    const next = [...rows];
    [next[index], next[target]] = [next[target], next[index]];
    commit(next);
  };
  const remove = (index: number) => {
    if (!window.confirm(`刪除子項「${rows[index].label || "未命名"}」？儲存後前台下拉選單就看不到它。`)) return;
    commit(rows.filter((_, i) => i !== index));
  };

  return (
    <div className="mt-5 rounded-2xl border border-blue-500/25 bg-blue-500/[0.04] p-4">
      <div className="mb-1 text-sm font-semibold text-slate-200">遊戲專區下拉子項</div>
      <p className="mb-4 text-xs leading-5 text-slate-500">
        前台「遊戲專區」下拉選單裡的項目，可新增、修改、刪除與排序；連結填站內路徑（如
        /games/escape）或 http/https 網址，改完按上方「儲存變更」同步前台。
      </p>
      <div className="space-y-3">
        {rows.map((row, index) => {
          const labelError = !row.label.trim();
          const hrefError = !isSafeNavHref(row.href);
          return (
            <div
              key={index}
              className="flex flex-col gap-2 rounded-xl border border-white/10 bg-white/[0.02] p-3 sm:flex-row sm:items-start"
            >
              <span className="shrink-0 rounded-lg bg-white/[0.05] px-2 py-2 text-xs font-bold text-slate-400">
                #{index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <input
                  type="text"
                  value={row.label}
                  maxLength={30}
                  placeholder="子項名稱，如：線上解謎"
                  aria-label={`第 ${index + 1} 個子項名稱`}
                  disabled={disabled}
                  onChange={(event) => update(index, { label: event.target.value })}
                  className="admin-input"
                />
                {labelError && <p className="mt-1 text-xs text-red-300">名稱不能空白</p>}
              </div>
              <div className="min-w-0 flex-[1.4]">
                <input
                  type="text"
                  value={row.href}
                  placeholder="連結，如：/games/escape 或 https://…"
                  aria-label={`第 ${index + 1} 個子項連結`}
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                  disabled={disabled}
                  onChange={(event) => update(index, { href: event.target.value })}
                  className="admin-input"
                />
                {hrefError && (
                  <p className="mt-1 text-xs text-red-300">
                    連結只能填站內路徑（/ 開頭）或 http/https 網址
                  </p>
                )}
              </div>
              <div className="flex shrink-0 gap-1">
                <button
                  type="button"
                  title="往上移"
                  disabled={disabled || index === 0}
                  onClick={() => move(index, -1)}
                  className="rounded-lg bg-white/5 p-2 text-slate-300 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  title="往下移"
                  disabled={disabled || index === rows.length - 1}
                  onClick={() => move(index, 1)}
                  className="rounded-lg bg-white/5 p-2 text-slate-300 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  title="刪除子項"
                  disabled={disabled || rows.length <= 1}
                  onClick={() => remove(index)}
                  className="rounded-lg bg-red-500/10 p-2 text-red-300 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
      <button
        type="button"
        disabled={disabled || rows.length >= 12}
        onClick={() => commit([...rows, { label: "", href: "/" }])}
        className="secondary-button mt-4 gap-2 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Plus className="h-4 w-4" /> 新增子項
      </button>
    </div>
  );
}
