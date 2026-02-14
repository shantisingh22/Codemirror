// 'use client';
// import React, { useEffect, useState } from 'react';

// function ProblemSubmissions({ problemId }) {
//   const [submissions, setSubmissions] = useState([]);

//   useEffect(() => {
//     const stored = JSON.parse(localStorage.getItem('submissions')) || [];
    
//     const filtered = stored.filter(sub => sub.problem_id === problemId);
//     setSubmissions(filtered);
//   }, [problemId]);

//   if (submissions.length === 0) return <p>No submissions for this problem yet.</p>;

//   return (
//     <div className="submission-history">
//       <h3>All Submissions for Problem {problemId}</h3>
//       <table className="column-table">
//         <thead>
//           <tr>
//             <th>Submission ID</th>
//             <th>Language</th>
//             <th>Verdict</th>
//             <th>Time Submitted</th>
//           </tr>
//         </thead>
//         <tbody>
//           {submissions.map((sub, index) => (
//             <tr key={index}>
//               <td>{sub.id || "N/A"}</td>
//               <td>{sub.language || "N/A"}</td>
//               <td>{sub.verdict || "Pending"}</td>
//               <td>
//                 {sub.time
//                   ? new Date(sub.time).toLocaleString()
//                   : "N/A"}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default ProblemSubmissions;
