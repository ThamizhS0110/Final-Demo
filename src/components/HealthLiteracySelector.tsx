import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Users, BookOpen, Heart } from "lucide-react";

interface HealthLiteracySelectorProps {
  selectedLevel: string;
  onLevelSelect: (level: string) => void;
}

export const HealthLiteracySelector = ({ selectedLevel, onLevelSelect }: HealthLiteracySelectorProps) => {
  const literacyLevels = [
    {
      id: 'basic',
      title: 'Basic Level',
      description: 'Simple language, short sentences, common words',
      icon: Heart,
      example: 'Take this medicine twice a day with food.',
      grade: '5th-6th Grade',
      color: 'bg-accent text-accent-foreground'
    },
    {
      id: 'intermediate',
      title: 'Intermediate Level',
      description: 'Some medical terms with explanations',
      icon: Users,
      example: 'Take this medication (medicine) twice daily with meals to prevent stomach upset.',
      grade: '7th-9th Grade',
      color: 'bg-primary text-primary-foreground'
    },
    {
      id: 'advanced',
      title: 'Advanced Level',
      description: 'Medical terminology with detailed explanations',
      icon: BookOpen,
      example: 'Administer this pharmaceutical agent twice daily with food to minimize gastrointestinal irritation.',
      grade: '10th-12th Grade',
      color: 'bg-secondary text-secondary-foreground'
    },
    {
      id: 'professional',
      title: 'Professional Level',
      description: 'Full medical terminology and complex concepts',
      icon: GraduationCap,
      example: 'Administer this therapeutic agent BID with meals to mitigate potential gastric irritation and optimize bioavailability.',
      grade: 'College+',
      color: 'bg-muted text-muted-foreground'
    }
  ];

  return (
    <Card className="w-full max-w-4xl mx-auto shadow-card animate-slide-up">
      <CardHeader className="text-center pb-4">
        <CardTitle className="flex items-center justify-center gap-2 text-2xl">
          <GraduationCap className="w-6 h-6 text-primary" />
          Choose Your Reading Level
        </CardTitle>
        <p className="text-muted-foreground">
          Select the complexity level that works best for you or your intended audience
        </p>
      </CardHeader>
      <CardContent className="p-6">
        <div className="grid md:grid-cols-2 gap-4">
          {literacyLevels.map((level) => (
            <div
              key={level.id}
              onClick={() => onLevelSelect(level.id)}
              className={`cursor-pointer rounded-xl border-2 p-4 transition-all duration-200 hover:shadow-hover ${
                selectedLevel === level.id
                  ? 'border-primary shadow-hover bg-primary-light'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${selectedLevel === level.id ? 'bg-primary' : 'bg-muted'}`}>
                  <level.icon className={`w-5 h-5 ${selectedLevel === level.id ? 'text-primary-foreground' : 'text-primary'}`} />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-foreground">{level.title}</h3>
                    <Badge variant="outline" className="text-xs">
                      {level.grade}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {level.description}
                  </p>
                  <div className="bg-muted p-3 rounded-lg mt-3">
                    <p className="text-xs text-muted-foreground mb-1">Example:</p>
                    <p className="text-sm text-foreground italic">"{level.example}"</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 p-4 bg-accent-light rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Heart className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">Accessibility Tip</span>
          </div>
          <p className="text-xs text-accent/80">
            Lower reading levels make medical information accessible to more people. 
            Choose "Basic Level" for the widest audience reach.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};