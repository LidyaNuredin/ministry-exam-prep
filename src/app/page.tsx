import Link from 'next/link'; // Import this at the top

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold text-blue-600">
        Grade 8 Ministry Exam Prep
      </h1>
      <p className="mt-4 text-xl text-gray-600">
        Welcome!
      </p>
      
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* We use Link instead of <a> for faster page transitions */}
        <Link href="/ministry">
          <div className="p-6 border rounded-xl hover:bg-blue-50 cursor-pointer transition">
            <h3 className="text-2xl font-bold">Ministry Exam &rarr;</h3>
          </div>
        </Link>

        <Link href="/model">
          <div className="p-6 border rounded-xl hover:bg-blue-50 cursor-pointer transition">
            <h3 className="text-2xl font-bold">Model Exam &rarr;</h3>
          </div>
        </Link>
      </div>
    </main>
  );
}