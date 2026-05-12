export interface Question {
  id: number;
  text: string;
  options: string[];
  answer: string;
  explanation?: string; // The "?" means this is optional
}