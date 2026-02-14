'use client';
import React, { useEffect, useRef } from 'react';
import { EditorView, basicSetup } from 'codemirror';
import { EditorState } from '@codemirror/state';
import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import { cpp } from '@codemirror/lang-cpp';
import { oneDark } from '@codemirror/theme-one-dark';

const getLangExtension = (lang) => {
  if (!lang) return javascript();
  const l = String(lang).toLowerCase();
  if (l.includes('python')) return python();
  if (l.includes('c++') || l.includes('cpp')) return cpp();
  if (l.includes('js')) return javascript();
  return javascript(); 
};

function CodeEditor({ selectedLanguage, initialCode = '', readOnly = false, onCodeChange }) {
  const editorRef = useRef(null);
  const viewRef = useRef(null);

  useEffect(() => {
    if (!editorRef.current) return;

    if (viewRef.current) {
      viewRef.current.destroy();
      viewRef.current = null;
    }

    const langExt = getLangExtension(selectedLanguage);

    const state = EditorState.create({
      doc: initialCode ?? '',
      extensions: [
        basicSetup,
        langExt,
        oneDark,
        EditorView.editable.of(!readOnly),
        EditorView.updateListener.of((update) => {
          if (update.docChanged && typeof onCodeChange === 'function' && !readOnly) {
            onCodeChange(update.state.doc.toString());
          }
        }),
      ],
    });

    viewRef.current = new EditorView({
      state,
      parent: editorRef.current,
    });

    return () => {
      viewRef.current?.destroy();
      viewRef.current = null;
    };
  }, [selectedLanguage, initialCode, readOnly, onCodeChange]);

  return <div ref={editorRef} className="code-editor" style={{ height: '400px' }} />;
}

export default CodeEditor;
