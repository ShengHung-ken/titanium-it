"use client";

// 輕量 Markdown 渲染：段落、# 標題、- / 1. 清單、**粗體**、[文字](連結)、--- 分隔線、> 引言
// 全部用 React 元素輸出（不使用 dangerouslySetInnerHTML），內文即使含 HTML 也會被當純文字顯示，防 XSS。

import type { ReactNode } from "react";

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  // 依序切出 **粗體** 與 [文字](url)
  const pattern = /(\*\*[^*]+\*\*)|(\[[^\]]+\]\((?:https?:\/\/|\/)[^)\s]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let i = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith("**")) {
      nodes.push(
        <strong key={`${keyPrefix}-${i}`} className="font-bold text-white">
          {token.slice(2, -2)}
        </strong>,
      );
    } else {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
      if (linkMatch) {
        const external = linkMatch[2].startsWith("http");
        nodes.push(
          <a
            key={`${keyPrefix}-${i}`}
            href={linkMatch[2]}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="font-semibold text-blue-300 underline-offset-4 hover:underline"
          >
            {linkMatch[1]}
          </a>,
        );
      } else {
        nodes.push(token);
      }
    }
    lastIndex = match.index + token.length;
    i += 1;
  }
  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

export default function MarkdownContent({ content }: { content: string }) {
  const blocks = content.replace(/\r\n/g, "\n").split(/\n{2,}/);
  return (
    <div className="space-y-5 leading-8 text-slate-200">
      {blocks.map((rawBlock, blockIndex) => {
        const block = rawBlock.trim();
        if (!block) return null;
        const key = `b-${blockIndex}`;

        if (block === "---" || block === "***") {
          return <hr key={key} className="border-white/10" />;
        }

        const heading = block.match(/^(#{1,3})\s+(.+)$/);
        if (heading && !block.includes("\n")) {
          const level = heading[1].length;
          const text = renderInline(heading[2], key);
          if (level === 1)
            return (
              <h2 key={key} className="pt-2 text-3xl font-black text-white">
                {text}
              </h2>
            );
          if (level === 2)
            return (
              <h3 key={key} className="pt-2 text-2xl font-black text-white">
                {text}
              </h3>
            );
          return (
            <h4 key={key} className="pt-1 text-xl font-bold text-white">
              {text}
            </h4>
          );
        }

        const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
        const isUnordered = lines.every((line) => /^[-*]\s+/.test(line));
        const isOrdered = lines.every((line) => /^\d+[.、)]\s*/.test(line));

        if (isUnordered) {
          return (
            <ul key={key} className="list-disc space-y-2 pl-6 marker:text-blue-400">
              {lines.map((line, i) => (
                <li key={i}>{renderInline(line.replace(/^[-*]\s+/, ""), `${key}-${i}`)}</li>
              ))}
            </ul>
          );
        }
        if (isOrdered) {
          return (
            <ol key={key} className="list-decimal space-y-2 pl-6 marker:font-bold marker:text-blue-400">
              {lines.map((line, i) => (
                <li key={i}>{renderInline(line.replace(/^\d+[.、)]\s*/, ""), `${key}-${i}`)}</li>
              ))}
            </ol>
          );
        }
        if (lines.every((line) => line.startsWith(">"))) {
          return (
            <blockquote
              key={key}
              className="border-l-4 border-blue-500/50 bg-blue-500/5 px-4 py-2 text-slate-300"
            >
              {renderInline(lines.map((line) => line.replace(/^>\s?/, "")).join(" "), key)}
            </blockquote>
          );
        }

        return (
          <p key={key}>
            {lines.map((line, i) => (
              <span key={i}>
                {i > 0 && <br />}
                {renderInline(line, `${key}-${i}`)}
              </span>
            ))}
          </p>
        );
      })}
    </div>
  );
}
