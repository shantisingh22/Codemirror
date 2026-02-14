"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";

const MySubmissions = ({ problemId }) => {
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    async function fetchMySubmissions() {
      const stored = JSON.parse(localStorage.getItem("submissions")) || [];
      const filtered = problemId
        ? stored.filter((s) => String(s.problemId) === String(problemId))
        : stored;

      const results = [];
      for (const sub of filtered) {
        try {
          const res = await fetch(`/api/judgement?submissionId=${sub.id}`);
          const data = await res.json();
          const status = Array.isArray(data) ? data[0] : data;

          if (status) {
            results.push({
              id: sub.id,
              problem: sub.problem,
              language: sub.language,
              verdict: status.judgement_type_id || "Pending",
              userName: status.user_name || "Shanti",
              userId: status.user_id || "64",
              time:
                status.time ||
                status.start_time ||
                status.submitted_at ||
                status.created_at ||
                null,
            });
          }
        } catch (err) {
          console.error("Error fetching my submissions:", err);
        }
      }

      results.sort((a, b) => new Date(b.time) - new Date(a.time));

      setSubmissions(results);
    }

    fetchMySubmissions();
  }, [problemId]);

  const getVerdictClass = (verdict) =>
    verdict === "AC" ? "verdict-correct" : "verdict-pending";

  const formatDateTime = (timestamp) => {
    if (!timestamp) return { date: "-", time: "-" };
    const dateObj = new Date(timestamp);
    return {
      date: dateObj.toLocaleDateString(),
      time: dateObj.toLocaleTimeString([], { hour12: false }), 
    };
  };

  return (
   <> 
   <h2>My Submissions</h2>
    <table className="column-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>User Name</th>
          <th>User ID</th>
          <th>Problem</th>
          <th>Lang</th>
          <th>Result</th>
          <th>Date</th>
          <th>Time</th>
        </tr>
      </thead>
      <tbody>
        {submissions.length === 0 ? (
          <tr>
            <td colSpan={8}>Loading submissions...</td>
          </tr>
        ) : (
          submissions.map((submission) => {
            const { date, time } = formatDateTime(submission.time);
            return (
              <tr key={submission.id}>
                <td>
                  <Link
                    href={`/statusPage/${submission.id}?language=${submission.language}`}
                    className="submission-link"
                  >
                    {submission.id}
                  </Link>
                </td>
                <td>{submission.userName}</td>
                <td>{submission.userId}</td>
                <td>{submission.problem}</td>
                <td>{submission.language}</td>
                <td
                  className={`verdict-text ${getVerdictClass(
                    submission.verdict
                  )}`}
                >
                  {submission.verdict}
                </td>
                <td>{date}</td>
                <td>{time}</td>
              </tr>
            );
          })
        )}
      </tbody>
    </table>
    </>
  );
};

export default MySubmissions;

