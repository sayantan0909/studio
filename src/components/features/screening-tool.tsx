
"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '@/components/ui/carousel';
import { Progress } from '@/components/ui/progress';
import { screeningQuestionnaires, answerOptions, Questionnaire, getRecommendations } from '@/lib/screening-questions';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Calendar, BookOpen, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const QuestionnaireCarousel = ({ questionnaire, onComplete }: { questionnaire: Questionnaire; onComplete: (score: number, answers: { questionId: string; value: number }[]) => void }) => {
    const [api, setApi] = useState<CarouselApi>();
    const [current, setCurrent] = useState(0);
    const [answers, setAnswers] = useState<Record<string, number>>({});
    const totalQuestions = questionnaire.questions.length;
    const { toast } = useToast();

    useEffect(() => {
        if (!api) return;
        setCurrent(api.selectedScrollSnap() + 1);
        api.on("select", () => {
            setCurrent(api.selectedScrollSnap() + 1);
        });
    }, [api]);

    const handleAnswer = (questionId: string, value: number) => {
        const newAnswers = { ...answers, [questionId]: value };
        setAnswers(newAnswers);

        setTimeout(() => {
            if (current < totalQuestions) {
                api?.scrollNext();
            } else if (Object.keys(newAnswers).length === totalQuestions) {
                const score = Object.values(newAnswers).reduce((sum, val) => sum + val, 0);
                const answerArray = Object.entries(newAnswers).map(([questionId, value]) => ({ questionId, value }));
                onComplete(score, answerArray);
            }
        }, 300);
    };
    
    const progress = (current / totalQuestions) * 100;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            <Progress value={progress} className="w-full mb-4" />
            <Carousel setApi={setApi} opts={{ watchDrag: false, duration: 20 }}>
                <CarouselContent>
                    {questionnaire.questions.map((q, index) => (
                        <CarouselItem key={q.id}>
                            <Card className="border-0 shadow-none">
                                <CardHeader>
                                    <CardTitle className="text-xl md:text-2xl text-center">Question {index + 1} of {totalQuestions}</CardTitle>
                                </CardHeader>
                                <CardContent className="text-center space-y-6 min-h-[200px] flex flex-col justify-center">
                                    <p className="font-medium text-lg">{q.text}</p>
                                    <RadioGroup onValueChange={(value) => handleAnswer(q.id, parseInt(value))} className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-8">
                                        {answerOptions.map(opt => (
                                            <div key={opt.value} className="flex items-center space-x-2">
                                                <RadioGroupItem value={opt.value.toString()} id={`${q.id}-${opt.value}`} />
                                                <Label htmlFor={`${q.id}-${opt.value}`}>{opt.label}</Label>
                                            </div>
                                        ))}
                                    </RadioGroup>
                                </CardContent>
                            </Card>
                        </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>
             <p className="text-xs text-muted-foreground text-center mt-4">
                Over the last 2 weeks, how often have you been bothered by these problems?
            </p>
        </motion.div>
    );
};

const ResultScreen = ({ score, questionnaireId, onRetake }: { score: number; questionnaireId: 'gad-7' | 'phq-9'; onRetake: () => void; }) => {
    const getRiskCategory = () => {
        if (score <= 5) return 'Low Risk';
        if (score <= 10) return 'Moderate Risk';
        return 'High Risk';
    };

    const riskCategory = getRiskCategory();
    const recommendations = getRecommendations(riskCategory);

    // This would be a call to a Firestore saving function
    const handleSaveResult = async () => {
        console.log("Saving result:", {
            // userId: "current_user_id", // Replace with actual user ID from Firebase Auth
            questionnaireId: questionnaireId,
            score: score,
            category: riskCategory,
            timestamp: new Date().toISOString(),
        });
        // Here you would add the logic to write to Firestore
    };

    useEffect(() => {
        handleSaveResult();
    }, []);

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card>
                <CardHeader className="text-center">
                    <CardTitle>Your Result</CardTitle>
                    <CardDescription>Based on your answers for the {questionnaireId.toUpperCase()} questionnaire.</CardDescription>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                    <p className="text-6xl font-bold">{score}</p>
                    <p className={`text-2xl font-semibold ${riskCategory === 'High Risk' ? 'text-destructive' : riskCategory === 'Moderate Risk' ? 'text-yellow-600' : 'text-green-600'}`}>
                        {riskCategory}
                    </p>
                    <div className="p-4 bg-muted rounded-md border text-left">
                        <h4 className="font-semibold mb-2">Recommendations:</h4>
                        <p className="text-muted-foreground">{recommendations}</p>
                    </div>
                </CardContent>
                <CardFooter className='flex-col sm:flex-row justify-center gap-4'>
                    <Button asChild variant="outline">
                        <Link href="/counselor-booking">
                            <Calendar className="mr-2 h-4 w-4" /> Book Counselor
                        </Link>
                    </Button>
                    <Button asChild>
                        <Link href="/resources">
                           <BookOpen className="mr-2 h-4 w-4" /> View Resources
                        </Link>
                    </Button>
                    <Button variant="secondary" onClick={onRetake}>
                        <RefreshCw className="mr-2 h-4 w-4" /> Take Another Test
                    </Button>
                </CardFooter>
            </Card>
        </motion.div>
    );
}


export function ScreeningTool() {
    const [activeTest, setActiveTest] = useState<'gad-7' | 'phq-9'>('gad-7');
    const [testState, setTestState] = useState<'selecting' | 'active' | 'completed'>('selecting');
    const [result, setResult] = useState<{ score: number; answers: { questionId: string; value: number }[] } | null>(null);
    const { toast } = useToast();

    // Placeholder for Firebase Auth user state
    const [user, setUser] = useState({ loggedIn: true }); 

    const handleStart = (testId: 'gad-7' | 'phq-9') => {
        if (!user.loggedIn) {
            toast({
                title: "Authentication Required",
                description: "Please log in to start the screening test.",
                variant: "destructive"
            });
            // You can also redirect to login page here: router.push('/login');
            return;
        }
        setActiveTest(testId);
        setTestState('active');
        setResult(null);
    };
    
    const handleCompletion = (score: number, answers: { questionId: string; value: number }[]) => {
        setResult({ score, answers });
        setTestState('completed');
    };

    const handleReset = () => {
        setTestState('selecting');
        setResult(null);
    };
    
    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

    if (!user.loggedIn) {
        return (
            <motion.div
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                className="max-w-2xl mx-auto"
            >
                <Card className="text-center">
                    <CardHeader>
                        <CardTitle>Login Required</CardTitle>
                        <CardDescription>You need to be logged in to access the screening tool.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button asChild>
                            <Link href="/login">Login to Continue</Link>
                        </Button>
                    </CardContent>
                </Card>
            </motion.div>
        )
    }

  return (
    <div className="max-w-2xl mx-auto">
        {testState === 'selecting' && (
            <motion.div
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                whileHover={{ y: -5, scale: 1.02 }}
            >
                <Card>
                    <CardHeader>
                        <CardTitle>Select a Screening Test</CardTitle>
                        <CardDescription>Choose one of the following confidential questionnaires to begin.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-4 md:grid-cols-2">
                        {screeningQuestionnaires.map(q => (
                            <Button key={q.id} variant="outline" size="lg" className="h-24 flex-col gap-2" onClick={() => handleStart(q.id)}>
                                <span className="text-lg font-semibold">{q.title}</span>
                                <span className="text-sm text-muted-foreground">{q.questions.length} questions</span>
                            </Button>
                        ))}
                    </CardContent>
                </Card>
            </motion.div>
        )}

        {testState === 'active' && (
            <QuestionnaireCarousel
                questionnaire={screeningQuestionnaires.find(q => q.id === activeTest)!}
                onComplete={handleCompletion}
            />
        )}
        
        {testState === 'completed' && result && (
            <ResultScreen 
                score={result.score} 
                questionnaireId={activeTest}
                onRetake={handleReset}
            />
        )}

        <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xs text-muted-foreground text-center mt-8 p-4 border rounded-md"
        >
            <strong>Disclaimer:</strong> This screening is not a diagnostic tool. Please consult with a healthcare professional for a formal diagnosis and treatment. OpenMindHub does not provide medical advice.
        </motion.p>
    </div>
  );
}
