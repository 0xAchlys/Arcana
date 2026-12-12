import React from 'react';
import { renderInlineHtmlToReact } from '@/lib/ast-transform';

export interface CalloutBlockProps {
  text?: string;
  children?: React.ReactNode;
  className?: string;
}

export function CalloutBlock({ text, children, className = '' }: CalloutBlockProps) {
  const raw = children ?? text;
  const content = typeof raw === 'string' ? renderInlineHtmlToReact(raw) : raw;

  return (
    <div
      className={`my-4 p-4 rounded-r border border-border border-l-2 border-l-accent bg-surface-2/60 text-text-secondary text-sm font-sans leading-relaxed whitespace-pre-wrap ${className}`}
    >
      {content}
    </div>
  );
}
