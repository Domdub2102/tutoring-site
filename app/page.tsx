// app/page.tsx (Home Page)
import Link from "next/link";

export const metadata = {
  title: "Specialist Maths & Physics Tutoring | [Your Name]",
  description:
    "Private 1-to-1 tutoring in IB, A-Level, and GCSE Maths and Physics. Build confidence, master exam techniques, and achieve your academic goals.",
};

export default function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Specialist Maths & Physics Tutoring
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
            Personalized 1-to-1 support for IB, A-Level, and GCSE students. Build
            confidence, master exam techniques, and achieve your academic goals.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-indigo-600 font-semibold py-3 px-6 rounded-lg shadow hover:bg-gray-100 transition"
          >
            Book a Lesson
          </Link>
        </div>
      </section>

      {/* Subjects & Services */}
      <section className="py-20 px-6 bg-gray-50 text-black">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Subjects & Services</h2>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="bg-white rounded-2xl shadow p-8 hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-4">Mathematics</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700 text-sm">
                <li>IB Mathematics (SL & HL)</li>
                <li>A-Level Mathematics & Further Mathematics</li>
                <li>GCSE & IGCSE Maths</li>
                <li>Exam preparation and problem-solving skills</li>
              </ul>
            </div>
            <div className="bg-white rounded-2xl shadow p-8 hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-4">Physics</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700 text-sm">
                <li>IB Physics (SL & HL)</li>
                <li>A-Level Physics</li>
                <li>GCSE & IGCSE Physics</li>
                <li>Concept mastery and exam strategy</li>
              </ul>
            </div>
          </div>

          <div className="mt-16">
            <h3 className="text-xl font-semibold mb-4">How I Can Help</h3>
            <p className="max-w-3xl mx-auto text-gray-700">
              Whether you need ongoing tutoring, last-minute revision sessions, or
              targeted exam prep, I provide flexible support tailored to your
              needs. Lessons are delivered online through interactive tools to
              make learning engaging and effective.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 px-6 text-black bg-gray-100">
        <div className="max-w-7xl mx-auto grid gap-6 md:grid-cols-3 text-center">
          <Link
            href="/about-me"
            className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
          >
            <h4 className="text-lg font-semibold mb-2">About Me</h4>
            <p className="text-gray-600 text-sm">
              Learn more about my teaching background and approach.
            </p>
          </Link>

          <Link
            href="/testimonials"
            className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
          >
            <h4 className="text-lg font-semibold mb-2">Testimonials</h4>
            <p className="text-gray-600 text-sm">
              See what students and parents have said about my tutoring.
            </p>
          </Link>

          <Link
            href="/contact"
            className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
          >
            <h4 className="text-lg font-semibold mb-2">Contact</h4>
            <p className="text-gray-600 text-sm">
              Get in touch to book a free consultation or ask a question.
            </p>
          </Link>
        </div>
      </section>
    </main>
  );
}
