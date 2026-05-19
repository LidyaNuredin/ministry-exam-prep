"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { subjectQuestions } from "@/app/lib/questions";

export default function YearSelectionPage() {
  const params = useParams();
  const subjectKey = (params.subject as string).toLowerCase();

  // Look at our data and see which years we have for this subject
  const subjectData = subjectQuestions[subjectKey] || {};
  const availableYears = Object.keys(subjectData);

  return (
    <main className="min-h-screen bg-slate-50 p-6 flex flex-col items-center">
      <div className="w-full max-w-md mt-10">
        <Link href="/ministry" className="text-blue-600 font-bold mb-4 block">← Back to Subjects</Link>
        <h1 className="text-3xl font-extrabold text-gray-800 mb-2 capitalize">{subjectKey}</h1>
        <p className="text-gray-500 mb-8">Select the exam year you want to practice:</p>

        <div className="grid gap-4">
          {availableYears.length > 0 ? (
            availableYears.map((year) => (
              <Link 
                key={year} 
                href={`/ministry/${subjectKey}/${year}`}
                className="group flex justify-between items-center p-6 bg-white rounded-2xl shadow-sm border-2 border-transparent hover:border-blue-500 hover:shadow-md transition-all"
              >
                <span className="text-xl font-bold text-gray-700">Year {year}</span>
                <span className="text-blue-500 font-bold group-hover:translate-x-1 transition-transform">Start →</span>
              </Link>
            ))
          ) : (
            <div className="bg-yellow-50 p-6 rounded-2xl border border-yellow-100 text-center">
              <p className="text-yellow-700">No years added for this subject yet!</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}