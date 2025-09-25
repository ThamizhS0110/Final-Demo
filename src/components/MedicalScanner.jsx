import { useState } from "react";
import { UploadCard } from "./UploadCard.jsx";
import { HealthLiteracySelector } from "./HealthLiteracySelector.jsx";
import { ProcessingState } from "./ProcessingState.jsx";
import { ResultsDisplay } from "./ResultsDisplay.jsx";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Shield, Users, Zap } from "lucide-react";
import heroImage from "@/assets/medical-scanner-hero.jpg";

export const MedicalScanner = () => {
  const [currentState, setCurrentState] = useState('welcome');
  const [uploadedContent, setUploadedContent] = useState('');
  const [selectedLiteracy, setSelectedLiteracy] = useState('basic');
  const [processingStep, setProcessingStep] = useState('analyzing');
  const [progress, setProgress] = useState(0);

  const [simplifiedContent, setSimplifiedContent] = useState("");

  const handleUpload = async (type, content) => {
    if (type === 'file') {
      // Send file to backend
      const formData = new FormData();
      formData.append('file', content);
      try {
        const response = await fetch('http://localhost:5000/api/upload', {
          method: 'POST',
          body: formData,
        });
        if (!response.ok) throw new Error('Upload failed');
        const data = await response.json();
        setUploadedContent(data.text || 'File uploaded successfully.');
        setCurrentState('literacy');
      } catch (err) {
        alert('File upload failed: ' + err.message);
      }
    } else {
      setUploadedContent(content);
      setCurrentState('literacy');
    }
  };

  const handleLiteracySelect = (level) => {
    setSelectedLiteracy(level);
  };

  const handleProcess = async () => {
    setCurrentState('processing');
    setProgress(33);
    setProcessingStep('processing');
    try {
      // Call backend to rewrite content
      const response = await fetch('http://localhost:5000/api/rewrite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: uploadedContent, targetLevel: selectedLiteracy })
      });
      if (!response.ok) throw new Error('Rewrite failed');
      const data = await response.json();
      setProgress(100);
      setProcessingStep('complete');
      setSimplifiedContent(data.rewritten || 'No rewritten content returned.');
      setTimeout(() => setCurrentState('results'), 1000);
    } catch (err) {
      alert('Rewriting failed: ' + err.message);
      setCurrentState('literacy');
      setProgress(0);
      setProcessingStep('analyzing');
    }
  };

  const handleStartOver = () => {
    setCurrentState('welcome');
    setUploadedContent('');
    setSelectedLiteracy('basic');
    setProgress(0);
    setProcessingStep('analyzing');
  };

  const handleBack = () => {
    switch (currentState) {
      case 'upload':
        setCurrentState('welcome');
        break;
      case 'literacy':
        setCurrentState('upload');
        break;
      case 'results':
        setCurrentState('literacy');
        break;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-bg">
      {/* Header with back button */}
      {currentState !== 'welcome' && currentState !== 'processing' && (
        <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
          <div className="container max-w-4xl mx-auto px-4 py-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBack}
              className="hover:bg-secondary"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
        </div>
      )}

      <div className="container max-w-4xl mx-auto px-4 py-8">
        {/* Welcome Screen */}
        {currentState === 'welcome' && (
          <div className="text-center space-y-8 animate-slide-up">
            <div className="space-y-6">
              <img 
                src={heroImage}
                alt="Medical content scanner interface"
                className="w-full max-w-md mx-auto rounded-xl shadow-hover"
              />
              
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground">
                  Medical Content Simplifier
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  Transform complex medical information into clear, easy-to-understand content
                  tailored to your reading level
                </p>
              </div>
            </div>

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="text-center space-y-3">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mx-auto">
                  <Shield className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold">Secure & Private</h3>
                <p className="text-sm text-muted-foreground">Your medical information stays private and secure</p>
              </div>
              
              <div className="text-center space-y-3">
                <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center mx-auto">
                  <Users className="w-6 h-6 text-accent-foreground" />
                </div>
                <h3 className="font-semibold">Accessible to All</h3>
                <p className="text-sm text-muted-foreground">Multiple reading levels for different audiences</p>
              </div>
              
              <div className="text-center space-y-3">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto">
                  <Zap className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold">Fast Processing</h3>
                <p className="text-sm text-muted-foreground">Get simplified content in seconds</p>
              </div>
            </div>

            <Button 
              onClick={() => setCurrentState('upload')}
              size="lg"
              className="bg-gradient-primary hover:shadow-hover transition-all duration-200 text-lg px-8 py-6"
            >
              Get Started
            </Button>
          </div>
        )}

        {/* Upload Screen */}
        {currentState === 'upload' && (
          <UploadCard onUpload={handleUpload} />
        )}

        {/* Literacy Level Selection */}
        {currentState === 'literacy' && (
          <div className="space-y-6">
            <HealthLiteracySelector 
              selectedLevel={selectedLiteracy}
              onLevelSelect={setSelectedLiteracy}
            />
            
            <div className="flex justify-center">
              <Button 
                onClick={handleProcess}
                size="lg"
                className="bg-gradient-primary hover:shadow-hover transition-all duration-200 px-8"
              >
                Simplify Content
              </Button>
            </div>
          </div>
        )}

        {/* Processing Screen */}
        {currentState === 'processing' && (
          <ProcessingState step={processingStep} progress={progress} />
        )}

        {/* Results Screen */}
        {currentState === 'results' && (
          <ResultsDisplay
            originalContent={uploadedContent}
            simplifiedContent={simplifiedContent}
            literacyLevel={selectedLiteracy}
            onStartOver={handleStartOver}
          />
        )}
      </div>
    </div>
  );
};
