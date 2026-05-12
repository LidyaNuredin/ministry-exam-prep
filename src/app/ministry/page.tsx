import Link from 'next/link';

const subjects = [
  { id: 'maths', name: 'Mathematics', icon: '🔢' },
  { id: 'english', name: 'English', icon: '📖' },
  { id: 'science', name: 'General Science', icon: '🧪' },
  { id: 'social', name: 'Social Studies', icon: '🌍' },
  { id: 'civics', name: 'Citizenship Education', icon: '⚖️' },
  { id: 'amharic', name: 'Amharic', icon: '🇪🇹' },
];

export default function MinistrySubjects() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 bg-gray-50">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Select a Subject</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl">
        {subjects.map((sub) => (
          <Link key={sub.id} href={`/ministry/${sub.id}`}>
            <div className="p-6 bg-white border-2 border-transparent rounded-2xl shadow-sm hover:border-blue-500 hover:shadow-md transition-all cursor-pointer flex items-center space-x-4">
              <span className="text-3xl">{sub.icon}</span>
              <span className="text-xl font-semibold text-gray-700">{sub.name}</span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}