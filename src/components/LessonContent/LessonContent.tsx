import type { ReactNode } from 'react';

function parseInline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith('**')) {
      parts.push(<strong key={match.index}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith('`')) {
      parts.push(<code key={match.index}>{token.slice(1, -1)}</code>);
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts.length > 0 ? parts : [text];
}

interface LessonContentProps {
  content: string;
}

export function LessonContent({ content }: LessonContentProps) {
  const lines = content.split('\n');
  const nodes: ReactNode[] = [];
  let listItems: string[] = [];
  let codeLines: string[] = [];
  let inCodeBlock = false;
  let key = 0;

  function flushList() {
    if (listItems.length === 0) return;
    nodes.push(
      <ul key={key++}>
        {listItems.map((item) => (
          <li key={item}>{parseInline(item)}</li>
        ))}
      </ul>,
    );
    listItems = [];
  }

  function flushCodeBlock() {
    if (codeLines.length === 0) return;
    nodes.push(
      <pre key={key++}>
        <code>{codeLines.join('\n')}</code>
      </pre>,
    );
    codeLines = [];
  }

  for (const line of lines) {
    if (line.startsWith('```')) {
      if (inCodeBlock) {
        flushCodeBlock();
        inCodeBlock = false;
      } else {
        flushList();
        inCodeBlock = true;
      }
      continue;
    }

    if (inCodeBlock) {
      codeLines.push(line);
      continue;
    }

    if (line.startsWith('## ')) {
      flushList();
      nodes.push(<h2 key={key++}>{line.slice(3)}</h2>);
      continue;
    }

    if (line.startsWith('# ')) {
      flushList();
      continue;
    }

    if (line.startsWith('> ')) {
      flushList();
      nodes.push(
        <blockquote key={key++}>{parseInline(line.slice(2))}</blockquote>,
      );
      continue;
    }

    if (line.startsWith('- ')) {
      listItems.push(line.slice(2));
      continue;
    }

    if (line.trim() === '') {
      flushList();
      continue;
    }

    flushList();
    nodes.push(<p key={key++}>{parseInline(line)}</p>);
  }

  flushList();
  flushCodeBlock();

  return <div className="lesson-prose">{nodes}</div>;
}
