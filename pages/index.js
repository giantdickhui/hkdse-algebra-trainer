import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-emerald-50 to-white p-8">
      <h1 className="text-4xl font-bold mb-4">HKDSE Algebra Trainer</h1>
      <p className="text-lg text-gray-600 mb-6">Learn • Practice • Master (EN/繁)</p>
      <Link href="/app" className="px-6 py-3 bg-emerald-600 text-white rounded-xl shadow hover:bg-emerald-700">
        Start Practicing
      </Link>
    </main>
  );
}
