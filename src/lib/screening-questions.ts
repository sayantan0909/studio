export type Question = {
  id: string;
  text: string;
};

export type Questionnaire = {
  id: 'gad-7' | 'phq-9';
  title: string;
  questions: Question[];
};

export const screeningQuestionnaires: Questionnaire[] = [
  {
    id: 'gad-7',
    title: 'GAD-7 (Anxiety)',
    questions: [
      { id: 'gad7-q1', text: 'Feeling nervous, anxious, or on edge' },
      { id: 'gad7-q2', text: 'Not being able to stop or control worrying' },
      { id: 'gad7-q3', text: 'Worrying too much about different things' },
      { id: 'gad7-q4', text: 'Trouble relaxing' },
      { id: 'gad7-q5', text: 'Being so restless that it is hard to sit still' },
      { id: 'gad7-q6', text: 'Becoming easily annoyed or irritable' },
      { id: 'gad7-q7', text: 'Feeling afraid as if something awful might happen' },
    ]
  },
  {
    id: 'phq-9',
    title: 'PHQ-9 (Depression)',
    questions: [
      { id: 'phq9-q1', text: 'Little interest or pleasure in doing things' },
      { id: 'phq9-q2', text: 'Feeling down, depressed, or hopeless' },
      { id: 'phq9-q3', text: 'Trouble falling or staying asleep, or sleeping too much' },
      { id: 'phq9-q4', text: 'Feeling tired or having little energy' },
      { id: 'phq9-q5', text: 'Poor appetite or overeating' },
      { id: 'phq9-q6', 'text': 'Feeling bad about yourself — or that you are a failure or have let yourself or your family down' },
      { id: 'phq9-q7', text: 'Trouble concentrating on things, such as reading the newspaper or watching television' },
      { id: 'phq9-q8', text: 'Moving or speaking so slowly that other people could have noticed? Or the opposite — being so fidgety or restless that you have been moving around a lot more than usual' },
      { id: 'phq9-q9', text: 'Thoughts that you would be better off dead or of hurting yourself in some way' },
    ]
  }
];

export const answerOptions = [
  { value: 0, label: 'Not at all' },
  { value: 1, label: 'Several days' },
  { value: 2, label: 'More than half the days' },
  { value: 3, label: 'Nearly every day' },
];

export const getRecommendations = (category: 'Low Risk' | 'Moderate Risk' | 'High Risk') => {
  switch (category) {
    case 'Low Risk':
      return "Your score suggests you are at low risk. Continue to monitor your feelings and practice self-care. Consider journaling or mindfulness exercises.";
    case 'Moderate Risk':
      return "Your score indicates moderate risk. It might be helpful to talk to a trusted friend, family member, or a professional about how you're feeling. Consider exploring online resources for mental wellness.";
    case 'High Risk':
      return "Your score suggests a high risk. It is strongly recommended that you seek help from a mental health professional. Please reach out to a doctor, therapist, or a crisis hotline.";
    default:
      return "";
  }
}
