'use client';

import { useState } from 'react';
import Hero from '@/components/Hero';
import CVUpload from '@/components/CVUpload';
import RoleSelector from '@/components/RoleSelector';
import AnalysisFlow from '@/components/AnalysisFlow';
import ResultsDashboard from '@/components/ResultsDashboard';
import TrustSection from '@/components/TrustSection';
import FinalCTA from '@/components/FinalCTA';

export type Role = 'backend' | 'web' | 'ml-ai' | null;

export default function Home() {
  const [step, setStep] = useState<'hero' | 'upload' | 'role' | 'analysis' | 'results'>('hero');
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [selectedRole, setSelectedRole] = useState<Role>(null);
  const [analysisData, setAnalysisData] = useState<any>(null);

  const handleStartAnalysis = () => {
    setStep('upload');
  };

  const handleCVUpload = (file: File) => {
    setCvFile(file);
    setStep('role');
  };

  const handleRoleSelect = (role: Role) => {
    setSelectedRole(role);
    setStep('analysis');
  };

  const handleAnalysisComplete = (data: any) => {
    setAnalysisData(data);
    setStep('results');
  };

  const handleRestart = () => {
    setStep('hero');
    setCvFile(null);
    setSelectedRole(null);
    setAnalysisData(null);
  };

  return (
    <main className="min-h-screen">
      {step === 'hero' && (
        <>
          <Hero onStartAnalysis={handleStartAnalysis} />
          <TrustSection />
          <FinalCTA onStartAnalysis={handleStartAnalysis} />
        </>
      )}

      {step === 'upload' && (
        <CVUpload onUpload={handleCVUpload} />
      )}

      {step === 'role' && (
        <RoleSelector onSelectRole={handleRoleSelect} />
      )}

      {step === 'analysis' && (
        <AnalysisFlow
          cvFile={cvFile!}
          role={selectedRole!}
          onComplete={handleAnalysisComplete}
        />
      )}

      {step === 'results' && (
        <ResultsDashboard
          data={analysisData}
          role={selectedRole!}
          onRestart={handleRestart}
        />
      )}
    </main>
  );
}
