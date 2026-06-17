import Editor from '@monaco-editor/react';

interface CodeChallengeEditorProps {
  defaultValue: string;
  onChange: (value: string) => void;
}

export function CodeChallengeEditor({
  defaultValue,
  onChange,
}: CodeChallengeEditorProps) {
  return (
    <Editor
      height="220px"
      defaultLanguage="javascript"
      defaultValue={defaultValue}
      theme="vs-dark"
      onChange={(value) => onChange(value ?? '')}
      options={{
        minimap: { enabled: false },
        fontSize: 14,
        scrollBeyondLastLine: false,
        padding: { top: 12, bottom: 12 },
      }}
    />
  );
}
