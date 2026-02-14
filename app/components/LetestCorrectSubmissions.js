"use client";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

const LetestCorrectSubmissions= () => {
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

      const allSubmissions = data.submissions || data || [];
      const acSubmissions = allSubmissions.filter((s) => s.verdict === "AC");
      acSubmissions.sort((a, b) => new Date(b.time) - new Date(a.time));
      const latestByUser = [];
      const seenUsers = new Set();

      acSubmissions.forEach((sub) => {
        const userKey =
          sub.team_id ||
          sub.user_id ||
          sub.team_name ||
          sub.user_name ||
          "Unknown";

        if (!seenUsers.has(userKey)) {
          latestByUser.push(sub);
          seenUsers.add(userKey);
        }
      });

      setSubmissions(latestByUser);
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
        Latest Correct Submissions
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
                submissions.map((s) => {
                  const { date, time } = formatDateTime(s.time);
                  const userName = s.team_name || s.user_name || "Unknown";
                  const userId = s.team_id || s.user_id || "N/A";
                  return (
                    <tr key={s.id}>
                      <td>
                        <Link
                          href={`/statusPage/${s.submission_id || s.id}?language=${
                            s.language_id || s.language
                          }`}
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
export default LetestCorrectSubmissions;
