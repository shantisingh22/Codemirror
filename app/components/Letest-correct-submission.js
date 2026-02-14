"use client";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

const SubmissionsPage = () => {
  const searchParams = useSearchParams();
  const contestId = searchParams.get("contestId") || 1;

  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      const res = await fetch(`/api/submissions/${contestId}`);
      if (!res.ok) throw new Error("Failed to fetch submissions");
      const data = await res.json();

      // Pehle sirf AC aur unique user filter ho raha tha
      // Ab sabhi submissions le lenge:
      const allSubmissions = data.submissions || data || [];

      // Agar latest-first order chahiye:
      allSubmissions.sort((a, b) => new Date(b.time) - new Date(a.time));

      setSubmissions(allSubmissions);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [contestId]);

  const getVerdictClass = (verdict) =>
    verdict === "AC" ? "verdict-correct" : "verdict-pending";

  const formatDateTime = (timestamp) => {
    if (!timestamp) return { date: "-", time: "-" };
    const dateObj = new Date(timestamp);
    return {
      date: dateObj.toLocaleDateString(),
      time: dateObj.toLocaleTimeString(),
    };
  };

  return (
    <div className="all-submissions-container">
      <h2 className="text-lg font-bold mb-4">
       Latest AC Submissions (Contest {contestId})
      </h2>
      {loading ? (
        <p>Loading submissions...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : (
        <div className="table-wrap">
          <table className="all-submissions-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>User Name</th>
                <th>User ID</th>
                <th>Problem</th>
                <th>Lang</th>
                <th>Verdict</th>
                <th>Date</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {submissions.length === 0 ? (
                <tr>
                  <td colSpan={8}>No submissions found.</td>
                </tr>
              ) : (
                submissions.map((s) => {
                  const { date, time } = formatDateTime(s.time);
                  const userName = s.team_name || s.user_name || "Unknown";
                  const userId = s.team_id || s.user_id || "N/A";
                  return (
                    <tr key={s.id}>
                      <td>
                        <Link
                          href={`/statusPage/${s.submission_id || s.id}?language=${s.language_id || s.language}`}
                          className="submission-link"
                        >
                          {s.submission_id || s.id || "N/A"}
                        </Link>
                      </td>
                      <td>{userName}</td>
                      <td>{userId}</td>
                      <td>{s.problem_id}</td>
                      <td>{s.language_id || s.language}</td>
                      <td className={getVerdictClass(s.verdict)}>{s.verdict}</td>
                      <td>{date}</td>
                      <td>{time}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
export default SubmissionsPage;
