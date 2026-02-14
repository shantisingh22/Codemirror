'use client';
import React, { useState } from 'react';
import ProblemStatusPage from './ProblemStatusPage';
import Question from './Question';

function ProblemTabs({ problemId}) {
  const [activeTab, setActiveTab] = useState("statement");

  return (
    <div className='ProblemTab-Container'>
      <div className='tabs-headerContainer'>
            <div className="tabs-header">
            <button 
                onClick={() => setActiveTab("statement")}
                className={activeTab === "statement" ? "active" : ""}
            >
                Statement
            </button>
            <button 
                onClick={() => setActiveTab("submissions")}
                className={activeTab === "submissions" ? "active" : ""}
            >
                Submissions
            </button>
            </div>
        
        </div>
        <div className="tabs-content">
          {activeTab === "statement" && <Question problemId={problemId} />}
          {activeTab === "submissions" && <ProblemStatusPage />}
        </div>
      
    </div>
  
  );
}

export default ProblemTabs;