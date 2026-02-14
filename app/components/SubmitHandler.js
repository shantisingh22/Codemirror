'use client';
import React, { useState } from 'react';

function SubmitHandler({ code, language, problemId }) {
  const [output, setOutput] = useState('');
  const [verdict, setVerdict] = useState('');
  const [submissionId, setSubmissionId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const languageMap = {
    python: "Python3",
    cpp: "C++",
    java: "Java",
    javascript: "JavaScript",
  };

  const handleSubmit = () => {
    setIsLoading(true);
    setOutput('⏳ Submitting...');
    setVerdict('');

    let finalCode = code;
    let fileName = 'main.txt';

    const lang = language.toLowerCase();

    if (lang.includes('c++')) fileName = 'main.cpp';
    else if (lang.includes('python')) fileName = 'main.py';
    else if (lang.includes('javascript')) fileName = 'main.js';   
    else if (lang.includes('java')) {
      const classMatch = code.match(/public\s+class\s+([A-Za-z_][A-Za-z0-9_]*)/);
      const className = classMatch ? classMatch[1] : 'PrintUserInput';
      fileName = `${className}.java`;

      if (!classMatch) {
        finalCode = `public class PrintUserInput {\n  public static void main(String[] args) {\n${code}\n  }\n}`;
        fileName = 'PrintUserInput.java';
      }
    }

    const getLanguageId = (lang) => {
      if (lang.includes('c++')) return 'cpp';
      if (lang.includes('python')) return 'python3';
      if (lang.includes('javascript')) return 'javascript'; 
      if (lang.includes('java')) return 'java';
    };

    const langId = getLanguageId(lang);

    const formData = new FormData();
    formData.append('problem', problemId);
    formData.append('language_id', langId);
    formData.append('code', new Blob([finalCode], { type: 'text/plain' }), fileName);
    formData.append('entry_point', '');

    fetch('/api/submit', { method: 'POST', body: formData })
      .then((res) => res.json())
      .then((data) => {
        const submissionId = data.id;
        if (!submissionId) {
          setOutput('❌ Submission failed!');
          setIsLoading(false);
          return;
        }

        setSubmissionId(submissionId);

        setOutput(`✅ Submitted successfully!\n🆔 Submission ID: ${submissionId}`);
        setIsLoading(false);

        const stored = JSON.parse(localStorage.getItem("submissions")) || [];
        const mappedLang = languageMap[language.toLowerCase()] || language;
        stored.push({ id: submissionId, language: mappedLang, problem: problemId });
        localStorage.setItem("submissions", JSON.stringify(stored));

        const interval = setInterval(() => {
          fetch(`/api/judgement?submissionId=${submissionId}`)
            .then((res) => res.json())
            .then((data) => {
              const judgement = Array.isArray(data) ? data[0] : data;
              if (judgement && judgement.judgement_type_id) {
                const verdictText = judgement.judgement_type_id;
                setVerdict(verdictText);
                setOutput(`🆔 ID: ${submissionId}\n✅ Verdict: ${verdictText}`);
                clearInterval(interval);
              }
            })
            .catch(() => {
              setVerdict("Error");
              clearInterval(interval);
            });
        }, 1000);
      })
      .catch(() => {
        setOutput('❌ Submit failed!');
        setIsLoading(false);
      });
  };

  return (
    <div>
      <button
        className="submitbutton"
        onClick={handleSubmit}
        disabled={isLoading}
      >
        {isLoading ? 'Submitting...' : 'Submit Code'}
      </button>

      <div className="textbox">
        {problemId && <p><strong>📌 Problem ID:</strong> {problemId}</p>}
        {output && <pre>{output}</pre>}
        {verdict && (
          <p
            className={`verdict-text ${
              verdict === 'AC' ? 'verdict-correct' : 'verdict-wrong'
            }`}
          >
            {verdict}
          </p>
        )}
      </div>
    </div>
  );
}

export default SubmitHandler;

