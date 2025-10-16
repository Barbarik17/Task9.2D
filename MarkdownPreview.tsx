import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useEffect } from 'react';
import Prism from 'prismjs';
import 'prismjs/themes/prism.css';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-typescript';

interface MarkdownPreviewProps {
  content: string;
  codeSnippet?: string;
  codeLanguage?: string;
}

export function MarkdownPreview({ content, codeSnippet, codeLanguage }: MarkdownPreviewProps) {
  useEffect(() => {
    Prism.highlightAll();
  }, [content, codeSnippet]);

  return (
    <div className="prose prose-gray max-w-none">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {content}
      </ReactMarkdown>

      {codeSnippet && (
        <div className="mt-6">
          <pre className={`language-${codeLanguage || 'javascript'}`}>
            <code>{codeSnippet}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
