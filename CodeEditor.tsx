import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import { githubLight } from '@uiw/codemirror-theme-github';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language: string;
}

export function CodeEditor({ value, onChange, language }: CodeEditorProps) {
  const getLanguageExtension = () => {
    switch (language) {
      case 'python':
        return [python()];
      case 'javascript':
      case 'typescript':
      default:
        return [javascript()];
    }
  };

  return (
    <CodeMirror
      value={value}
      height="300px"
      theme={githubLight}
      extensions={getLanguageExtension()}
      onChange={onChange}
      className="border border-gray-300 rounded-lg overflow-hidden"
    />
  );
}
