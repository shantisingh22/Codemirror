'use client';
import React, { useState } from 'react';
import CodeEditor from './CodeEditor';

function SubmissionView({ submission, initialCode }) {
  if (!submission) return <p>No submission found</p>;

  const langKey = submission.language?.toLowerCase() || 'javascript';
  const [editedCode, setEditedCode] = useState(initialCode);

  return (
    <div className="page-containerBox">
      <h2>Submission ID: {submission.id}</h2>
      <h3>Language: {submission.language}</h3>

      <CodeEditor
        selectedLanguage={langKey}
        initialCode={initialCode}
        readOnly={true}
      />
    </div>
  );
}

export default SubmissionView;

