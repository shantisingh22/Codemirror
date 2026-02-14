'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import LatestVerdict from './LatestVerdict';

function ContestProblems() {
  const [problems, setProblems] = useState([]);
  const [submissions, setSubmissions] = useState({});
  const [darkTheme, setDarkTheme] = useState(false);

  useEffect(() => {
    fetch('https://judge.csbasics.in/api/v4/contests/1/problems?strict=false')
      .then((res) => res.json())
      .then((data) => {
        setProblems(data);

        data.forEach(async (problem) => {
          try {
            const res = await fetch(
              `https://judge.csbasics.in/api/v4/submissions?problem=${problem.id}`
            );
            const submissionData = await res.json();

            setSubmissions((prev) => ({
              ...prev,
              [problem.id]: submissionData.length,
            }));
          } catch (err) {
            // console.error("Error fetching submissions:", err);
          }
        });
      })
      // .catch((err) => console.error(err));
  }, []);

  return (
    <div className={darkTheme ? 'dark' : ''}>
      <div className="problemsubmissionbox">
        <div className="container">
          <h1>Welcome to the Contest Page</h1>

          <table className="problems-table">
            <thead>
              <tr>
                <th>SR No</th>
                <th>Problem Name</th>
                <th>Successful Submissions</th>
              </tr>
            </thead>
            <tbody>
              {problems.map((problem, index) => (
                <tr key={problem.id}>
                  <td>{index + 1}</td>
                  <td>
                    <Link href={`/problem/${problem.id}`}>
                      <span className="problem-link">{problem.name}</span>
                    </Link>
                  </td>
                  <td><LatestVerdict problemId={problem.id} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ContestProblems;

