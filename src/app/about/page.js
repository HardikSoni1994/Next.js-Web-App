import Link from "next/link";

export default function About() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white">
      <h1 className="text-3xl font-bold">About Page</h1>
      <Link
        href="/"
        className="mt-6 px-6 py-2 bg-purple-500 text-white font-semibold rounded-lg hover:bg-purple-600 transition-all shadow-lg"
      >
        {" "}
        Back to Home{" "}
      </Link>
    </div>
  );
}
