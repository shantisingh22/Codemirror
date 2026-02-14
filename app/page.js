'use client';
import React, { useState } from 'react';
import ContestProblems from 'app/components/Contestproblems.js';

export default function HomePage() {
  const [darkTheme, setDarkTheme] = useState(false);

  return (
    <div className={darkTheme ? 'dark' : ''}>
      <ContestProblems />
    </div>
  );
}
