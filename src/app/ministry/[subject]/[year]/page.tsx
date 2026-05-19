"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
// Ensure this path matches where your questions.ts actually lives
import { subjectQuestions } from "@/app/lib/questions"; 

export default function DynamicQuizPage() {
  const params = useParams();
  
  // We now extract both subject and year from the URL
  const subjectKey = (params.subject as string).toLowerCase(); 
  const yearKey = params.year as string; 
  
  // Navigate the nested data: subjectQuestions -> science -> 2015
  const questions = subjectQuestions[subjectKey]?.[yearKey] || [];

  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  // Error handling if data is missing
  if (questions.length === 0) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50">
        <div className="bg-white p-8 rounded-2xl shadow-md text-center max-w-sm">
          <h1 className="text-xl font-bold text-gray-800 mb-2">Questions Not Found</h1>
          <p className="text-gray-500 mb-6">
            We don't have the <strong>{subjectKey}</strong> questions for <strong>{yearKey}</strong> yet.
          </p>
          <Link href="/ministry" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Go Back
          </Link>
        </div>
      </main>
    );
  }

  const currentQuestion = questions[currentStep];

  const handleSelect = (opt: string) => {
    if (showFeedback) return;
    setSelectedOption(opt);
    setShowFeedback(true);
    if (opt === currentQuestion.answer) setScore(score + 1);
  };

  const handleNext = () => {
    setShowFeedback(false);
    setSelectedOption(null);
    if (currentStep + 1 < questions.length) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsFinished(true);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 p-6 flex flex-col items-center">
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-xl p-8 mt-10 border border-gray-100">
        
        {/* Header - Shows both Subject and Year */}
        <div className="flex justify-between items-center mb-8">
          <Link href={`/ministry/${subjectKey}`} className="text-blue-600 font-bold hover:underline text-sm">
            ← Change Year
          </Link>
          <div className="flex gap-2">
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-bold text-[10px] uppercase tracking-widest">
              {subjectKey}
            </span>
            <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full font-bold text-[10px] uppercase tracking-widest">
              {yearKey}
            </span>
          </div>
        </div>

        {isFinished ? (
          <div className="text-center py-10">
            <h2 className="text-3xl font-bold text-gray-800">Exam Finished! 🎉</h2>
            <p className="text-xl mt-4">Your score for {yearKey}: <span className="text-blue-600 font-bold">{score}/{questions.length}</span></p>
            <div className="flex flex-col gap-3 mt-8">
              <Link href="/ministry" className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition">
                Main Menu
              </Link>
              <button onClick={() => window.location.reload()} className="text-gray-500 text-sm hover:underline">
                Retake Exam
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-4 text-gray-400 text-xs font-semibold uppercase tracking-wider">
              Question {currentStep + 1} of {questions.length}
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 leading-tight">
              {currentQuestion.text}
            </h2>
            
            <div className="space-y-3">
              {currentQuestion.options.map((opt) => {
                let styles = "border-gray-200 text-gray-700 hover:border-blue-300";
                if (showFeedback) {
                  if (opt === currentQuestion.answer) styles = "bg-green-100 border-green-500 text-green-700 font-bold scale-[1.02]";
                  else if (opt === selectedOption) styles = "bg-red-100 border-red-500 text-red-700 opacity-70";
                }

                return (
                  <button 
                    key={opt}
                    disabled={showFeedback}
                    onClick={() => handleSelect(opt)}
                    className={`w-full p-4 text-left border-2 rounded-2xl transition-all duration-200 ${styles}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {showFeedback && (
              <div className="mt-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                {currentQuestion.explanation && (
                  <div className="mb-4 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-xl">
                    <p className="text-sm text-yellow-800 font-medium">Tip: {currentQuestion.explanation}</p>
                  </div>
                )}
                <button 
                  onClick={handleNext}
                  className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-black transition-colors shadow-lg"
                >
                  {currentStep + 1 === questions.length ? "See Final Score" : "Next Question →"}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}