import { Question } from "../types/exam";

// We create an object where each key is a subject ID
export const subjectQuestions: Record<string, Question[]> = {
  maths: [
    { id: 1, text: "What is 15% of 200?", options: ["20", "30", "40", "15"], answer: "30" },
    { id: 2, text: "Solve for x: 2x + 5 = 15", options: ["5", "10", "7.5", "2"], answer: "5" },
  ],
  english: [
    { id: 1, text: "Choose the correct spelling:", options: ["Recieve", "Receive", "Recieve", "Receve"], answer: "Receive" },
  ],
  // Add other subjects here...
};