'use client';
import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import SubmissionView from '../../components/SubmissionView';

const Page = () => {
  const { submissionId } = useParams();
  const searchParams = useSearchParams();
  const language = searchParams.get('language') || 'javascript';
  const [submission, setSubmission] = useState(null);
  const router = useRouter();

  useEffect(() => {
    async function fetchSubmission() {
      try {
        const res = await fetch(`/api/fetchSubmission?submissionId=${submissionId}`);
        const data = await res.json();
        console.log("data",data)
        const status = Array.isArray(data) ? data[0] : data;

        if (status && status.source) {
          const decodedCode = atob(status.source);
          setSubmission({
            id: submissionId,
            language,
            code: decodedCode,
          });
        } else {
          setSubmission({
            id: submissionId,
            language,
            code: '// Submission code not found',
          });
        }
      } catch (err) {
        console.error("Error fetching submission:", err);
        setSubmission({
          id: submissionId,
          language,
          code: '// Error fetching submission',
        });
      }
    }

    fetchSubmission();
  }, [submissionId, language]);

  return (
    <div className="page-container">
      <button onClick={() => router.back()} className='page-backButton'>
        ← Back to Submissions
      </button>

      {submission ? (
        <SubmissionView submission={submission} initialCode={submission.code} />
      ) : (
        <p>Loading submission...</p>
      )}
    </div>
  );
};

export default Page;

