'use client';
import React from 'react';
import HomePage from 'app/components/HomePage.js';
import { useParams } from 'next/navigation';

export default function Problem() {
  const params = useParams(); 
  
  return <HomePage id={params.id} />;
}
