import { Question } from "../types/exam";

// The Record type now says: A Subject string maps to another Record (Year string maps to Question array)
export const subjectQuestions: Record<string, Record<string, Question[]>> = {
  science: {
    "2015": [
      { 
        id: 1, 
        text: "Which of the following is a renewable energy source?", 
        options: ["Coal", "Sunlight", "Natural Gas", "Oil"], 
        answer: "Sunlight",
        explanation: "Renewable energy comes from sources that don't run out, like the sun."
      },
    ],
    "2016": [
      { 
        id: 1, 
        text: "What is the powerhouse of the cell?", 
        options: ["Nucleus", "Ribosome", "Mitochondria", "Cell Wall"], 
        answer: "Mitochondria" 
      },
    ],
  },
  maths: {
    "2015": [
      { 
        id: 1, 
        text: "What is the square root of 144?", 
        options: ["10", "11", "12", "14"], 
        answer: "12" 
      },
    ],
  }
  
};