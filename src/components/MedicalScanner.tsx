import { useState } from "react";
import { UploadCard } from "./UploadCard";
import { HealthLiteracySelector } from "./HealthLiteracySelector";
import { ProcessingState } from "./ProcessingState";
import { ResultsDisplay } from "./ResultsDisplay";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Shield, Users, Zap } from "lucide-react";
import heroImage from "@/assets/medical-scanner-hero.jpg";

type AppState = 'welcome' | 'upload' | 'literacy' | 'processing' | 'results';

export const MedicalScanner = () => {
  const [currentState, setCurrentState] = useState<AppState>('welcome');
  const [uploadedContent, setUploadedContent] = useState('');
  const [selectedLiteracy, setSelectedLiteracy] = useState('basic');
  const [processingStep, setProcessingStep] = useState<'analyzing' | 'processing' | 'complete'>('analyzing');
  const [progress, setProgress] = useState(0);

  // Mock simplified content for demo
  const simplifiedContent = `Taking Your Medicine Safely

What is this medicine?
This medicine helps lower your blood pressure. High blood pressure can hurt your heart and other parts of your body.

How to take it:
• Take 1 pill every morning
• Take it with food or milk
• Take it at the same time each day
• Don't skip days

Important things to know:
• You might feel dizzy when you stand up
• Don't stop taking it without asking your doctor
• Call your doctor if you feel very sick
• Keep taking it even if you feel fine

Side effects to watch for:
• Feeling dizzy or tired
• Upset stomach
• Dry cough that won't go away

When to call your doctor:
• If you have trouble breathing
• If you faint or fall
• If you have bad stomach pain
• If you have questions about your medicine`;

  const handleUpload = (type: string, content: string) => {
    setUploadedContent(content);
    setCurrentState('literacy');
  };

  const handleLiteracySelect = (level: string) => {
    setSelectedLiteracy(level);
  };

  const handleProcess = () => {
    setCurrentState('processing');
    
    // Simulate processing steps
    setTimeout(() => {
      setProgress(33);
      setProcessingStep('processing');
    }, 1000);
    
    setTimeout(() => {
      setProgress(66);
    }, 2000);
    
    setTimeout(() => {
      setProgress(100);
      setProcessingStep('complete');
    }, 3000);
    
    setTimeout(() => {
      setCurrentState('results');
    }, 4000);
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