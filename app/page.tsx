export const metadata = {
  title: "Privacy Policy — Course Calculator",
  description: "Official privacy policy for the Course Calculator mobile app.",
};

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6">
      <div className="bg-white shadow-md rounded-lg p-8 max-w-lg text-center">
        <h1 className="text-3xl font-bold mb-4">Course Calculator</h1>
        <p className="text-gray-600 mb-6">
          This website hosts the official legal policies for the Course
          Calculator mobile app.
        </p>

        <a
          href="/privacy-policy"
          className="px-5 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        >
          View Privacy Policy
        </a>
      </div>
    </main>
  );
}
