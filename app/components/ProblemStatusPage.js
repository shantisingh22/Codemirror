// import React, { useEffect, useState } from "react";
// import { useParams, useSearchParams } from "next/navigation";
// import Link from "next/link";
// import AllSubmissions from "./AllSubmissions";

// function ProblemStatusPage({ language }) {
//   const { problemId } = useParams();
//   const searchParams = useSearchParams();
//   const contestId = searchParams.get("id") || 1;

//   const [submissions, setSubmissions] = useState([]);

//   useEffect(() => {
//     async function fetchProblemStatuses() {
//       const stored = JSON.parse(localStorage.getItem("submissions")) || [];
//       const filtered = stored.filter(
//         (s) => String(s.problemId) === String(problemId)
//       );
//       const results = [];

//       for (const { id, language } of filtered) {
//         try {
//           const res = await fetch(`/api/judgement?submissionId=${id}`);
//           const data = await res.json();
//           const status = Array.isArray(data) ? data[0] : data;

//           if (status) {
//             results.push({
//               ...status,
//               language,
//               code: status.source_code || status.code || "",
//             });
//           }
//         } catch (err) {
//           console.error("Error fetching status:", err);
//         }
//       }
//       setSubmissions(results);
//     }

//     fetchProblemStatuses();
//     const interval = setInterval(fetchProblemStatuses, 3000);
//     return () => clearInterval(interval);
//   }, [problemId]);

//   const getVerdictClass = (verdict) => {
//     if (!verdict) return "";
//     if (verdict === "AC") return "verdict-correct";
//     if (verdict === "WA") return "verdict-wrong";
//     if (verdict === "RTE") return "verdict-RTE";
//     if (verdict === "TLE") return "verdict-TLE";
//     if (verdict === "CE") return "verdict-CE";
//     if (verdict === "No submissions") return "verdict-no";
//     if (verdict === "Error") return "verdict-error";
//     return "verdict-pending";
//   };

//   const formatDate = (datetime) => {
//     if (!datetime) return "N/A";
//     const dateObj = new Date(datetime);
//     return {
//       date: dateObj.toLocaleDateString(),
//       time: dateObj.toLocaleTimeString(),
//     };
//   };

//   return (
//     <div className="status-container">
//       <div>
//         <AllSubmissions contestId={contestId} />
//       </div>
//       <div className="submissions-box">
//       <h2>My Submissions {problemId}</h2>
  
//         <table className="column-table">
//           <thead>
//             <tr>
//               <th>Sub ID</th>
//               <th>Result</th>
//               <th>Language</th>
//               <th>Date</th>
//               <th>Time</th>
//             </tr>
//           </thead>
//           <tbody>
//             {submissions.map((submission, index) => {
//               const start = formatDate(submission.start_time);
//               return (
//                 <tr key={index}>
//                   <td>
//                     <Link
//                       href={`/statusPage/${
//                         submission.submission_id || submission.id
//                       }?language=${submission.language}`}
//                       className="submission-link"
//                     >
//                       {submission.submission_id || submission.id || "N/A"}
//                     </Link>
//                   </td>
//                   <td>
//                     <span
//                       className={`verdict-text ${getVerdictClass(
//                         submission.judgement_type_id
//                       )}`}
//                     >
//                       {submission.judgement_type_id || "N/A"}
//                     </span>
//                   </td>
//                   <td>{submission.language || "N/A"}</td>
//                   <td>{start.date}</td>
//                   <td>{start.time}</td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
      
//         <Link href={"/submission"}>
//           <button className="status-button">View all submissions</button>
//         </Link>
//       </div>
//     </div>
//   );
// }

// export default ProblemStatusPage; 



"use client";
import React from "react";
import { useParams, useSearchParams } from "next/navigation";
import Link from "next/link"
import LetestCorrectSubmissions from "./LetestCorrectSubmissions";
import MySubmissions from "./My-submissions"; 

function ProblemStatusPage({ language }) {
  const { problemId } = useParams();
  const searchParams = useSearchParams();
  const contestId = searchParams.get("id") || 1;

  return (
    <div className="status-container">
      <div>
        <LetestCorrectSubmissions contestId={contestId} />
      </div>
      <div className="submissions-box">
        <MySubmissions problemId={problemId} /> 
      </div>
       <Link href={"/submission"}>
          <button className="status-button">View all submissions</button>
        </Link>
    </div>
  );
}
export default ProblemStatusPage;

