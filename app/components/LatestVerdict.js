'use client';
import React, { useEffect, useState } from 'react';

function LatestVerdict({ problemId }) {
  const [verdict, setVerdict] = useState('Pending');

  useEffect(() => {
    async function fetchVerdict() {
      const stored = JSON.parse(localStorage.getItem("submissions")) || [];
      const filtered = stored.filter((s) => String(s.problem) === String(problemId));

      if (filtered.length === 0) {
        setVerdict('No submission');
        return;
      }
      const latest = filtered.reduce((prev, curr) => (curr.id > prev.id ? curr : prev));
      if (latest.verdict) {
        setVerdict(latest.verdict);
        return;
      }

      try {
        const res = await fetch(`/api/judgement?submissionId=${latest.id}`);
        const data = await res.json();
        const status = Array.isArray(data) ? data[0] : data;

        const verdictText = status && status.judgement_type_id ? status.judgement_type_id : 'Pending';
        setVerdict(verdictText);

        const updatedStored = stored.map((s) =>
          s.id === latest.id ? { ...s, verdict: verdictText } : s
        );
        localStorage.setItem("submissions", JSON.stringify(updatedStored));
      } catch (err) {
        console.error("Error fetching verdict:", err);
        setVerdict('Error');
      }
    }

    fetchVerdict(); 
  }, [problemId]);

  const getVerdictClass = (verdict) => {
    if (!verdict) return '';
    if (verdict === 'AC') return 'verdict-correct';
    if (verdict === 'WA') return 'verdict-wrong';
    if (verdict === 'RTE') return 'verdict-RTE';
    if (verdict === 'TLE') return 'verdict-TLE';
    if (verdict === 'CE') return 'verdict-CE';
    if (verdict === "No submissions") return "verdict-no";
    if (verdict === "Error") return "verdict-error";
    return 'verdict-pending';
  };

  return (
    <span className={`verdict-text ${getVerdictClass(verdict)}`}>
      {verdict}
    </span>
  );
}

export default LatestVerdict;

