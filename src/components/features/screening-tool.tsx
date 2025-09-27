"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const gad7Questions = [
  { id: 'q1', text: 'Feeling nervous, anxious, or on edge' },
  { id: 'q2', text: 'Not being able to stop or control worrying' },
  { id: 'q3', text: 'Worrying too much about different things' },
  { id: 'q4', text: 'Trouble relaxing' },
  { id: 'q5', text: 'Being so restless that it is hard to sit still' },
  { id: 'q6', text: 'Becoming easily annoyed or irritable' },
  { id: 'q7', text: 'Feeling afraid as if something awful might happen' },
];

const phq9Questions = [
    { id: 'q1', text: 'Little interest or pleasure in doing things' },
    { id: 'q2', text: 'Feeling down, depressed, or hopeless' },
    { id: 'q3', text: 'Trouble falling or staying asleep, or sleeping too much' },
    { id: 'q4', text: 'Feeling tired or having little energy' },
    { id: 'q5', text: 'Poor appetite or overeating' },
    { id: 'q6', text: 'Feeling bad about yourself — or that you are a failure or have let yourself or your family down' },
    { id: 'q7', text: 'Trouble concentrating on things, such as reading the newspaper or watching television' },
    { id: 'q8', text: 'Moving or speaking so slowly that other people could have noticed? Or the opposite — being so fidgety or restless that you have been moving around a lot more than usual' },
    { id: 'q9', text: 'Thoughts that you would be better off dead or of hurting yourself in some way' },
];


const answerOptions = [
  { value: '0', label: 'Not at all' },
  { value: '1', label: 'Several days' },
  { value: '2', label: 'More than half the days' },
  { value: '3', label: 'Nearly every day' },
];

const Questionnaire = ({ questions, title, onScoreCalculated }: { questions: {id: string, text: string}[], title: string, onScoreCalculated: (score: number, interpretation: string) => void }) => {
    const [answers, setAnswers] = useState<Record<string, string>>({});

    const handleAnswerChange = (questionId: string, value: string) => {
        setAnswers(prev => ({ ...prev, [questionId]: value }));
    };
    
    const allAnswered = Object.keys(answers).length === questions.length;

    const calculateScore = () => {
        const score = Object.values(answers).reduce((total, value) => total + parseInt(value, 10), 0);
        let interpretation = '';
        if (title === 'GAD-7') {
            if (score <= 4) interpretation = 'Minimal anxiety';
            else if (score <= 9) interpretation = 'Mild anxiety';
            else if (score <= 14) interpretation = 'Moderate anxiety';
            else interpretation = 'Severe anxiety';
        } else if (title === 'PHQ-9') {
            if (score <= 4) interpretation = 'Minimal or no depression';
            else if (score <= 9) interpretation = 'Mild depression';
            else if (score <= 14) interpretation = 'Moderate depression';
            else if (score <= 19) interpretation = 'Moderately severe depression';
            else interpretation = 'Severe depression';
        }
        onScoreCalculated(score, interpretation);
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
                <CardDescription>Over the last 2 weeks, how often have you been bothered by the following problems?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {questions.map((q, index) => (
                    <div key={q.id}>
                        <p className="font-medium mb-2">{index + 1}. {q.text}</p>
                        <RadioGroup onValueChange={(value) => handleAnswerChange(q.id, value)} className="flex flex-col md:flex-row md:items-center gap-4">
                            {answerOptions.map(opt => (
                                <div key={opt.value} className="flex items-center space-x-2">
                                    <RadioGroupItem value={opt.value} id={`${q.id}-${opt.value}`} />
                                    <Label htmlFor={`${q.id}-${opt.value}`}>{opt.label}</Label>
                                </div>
                            ))}
                        </RadioGroup>
                    </div>
                ))}
            </CardContent>
            <CardFooter>
                {allAnswered && <Button onClick={calculateScore}>Calculate Score</Button>}
            </CardFooter>
        </Card>
    );
};

export function ScreeningTool() {
    const [gad7Result, setGad7Result] = useState<{ score: number; interpretation: string } | null>(null);
    const [phq9Result, setPhq9Result] = useState<{ score: number; interpretation: string } | null>(null);

    const handleReset = (test: 'gad7' | 'phq9') => {
        if (test === 'gad7') setGad7Result(null);
        if (test === 'phq9') setPhq9Result(null);
    }
  
  return (
    <div className="max-w-4xl mx-auto">
        <Tabs defaultValue="gad7">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="gad7" onClick={() => handleReset('gad7')}>GAD-7 (Anxiety)</TabsTrigger>
                <TabsTrigger value="phq9" onClick={() => handleReset('phq9')}>PHQ-9 (Depression)</TabsTrigger>
            </TabsList>
            <TabsContent value="gad7">
                {gad7Result ? (
                    <Card>
                        <CardHeader>
                            <CardTitle>GAD-7 Score</CardTitle>
                        </CardHeader>
                        <CardContent className="text-center">
                            <p className="text-5xl font-bold">{gad7Result.score}</p>
                            <p className="text-xl text-muted-foreground mt-2">{gad7Result.interpretation}</p>
                        </CardContent>
                        <CardFooter className='justify-center'>
                            <Button onClick={() => setGad7Result(null)}>Take Again</Button>
                        </CardFooter>
                    </Card>
                ) : (
                    <Questionnaire questions={gad7Questions} title="GAD-7" onScoreCalculated={(score, interpretation) => setGad7Result({ score, interpretation })} />
                )}
            </TabsContent>
            <TabsContent value="phq9">
                {phq9Result ? (
                     <Card>
                        <CardHeader>
                            <CardTitle>PHQ-9 Score</CardTitle>
                        </CardHeader>
                        <CardContent className="text-center">
                            <p className="text-5xl font-bold">{phq9Result.score}</p>
                            <p className="text-xl text-muted-foreground mt-2">{phq9Result.interpretation}</p>
                        </CardContent>
                         <CardFooter className='justify-center'>
                            <Button onClick={() => setPhq9Result(null)}>Take Again</Button>
                        </CardFooter>
                    </Card>
                ) : (
                    <Questionnaire questions={phq9Questions} title="PHQ-9" onScoreCalculated={(score, interpretation) => setPhq9Result({ score, interpretation })} />
                )}
            </TabsContent>
        </Tabs>
        <p className="text-xs text-muted-foreground text-center mt-4 p-4 border rounded-md">
            <strong>Disclaimer:</strong> This screening is not a diagnostic tool. Please consult with a healthcare professional for a formal diagnosis and treatment.
        </p>
    </div>
  );
}
