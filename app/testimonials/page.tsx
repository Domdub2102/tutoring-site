export default function Testimonials() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800 py-16 px-6">
      <section className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-12 text-center">Testimonials</h1>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="bg-white rounded-2xl shadow p-8 hover:shadow-lg transition">
            <p className="italic text-gray-700 mb-4">
              “Thanks to these tutoring sessions, my confidence in Physics has skyrocketed. I went from a predicted 4 to achieving a 6 in my IB exams.”
            </p>
            <p className="font-semibold text-gray-900">— IB Physics Student</p>
          </div>

          <div className="bg-white rounded-2xl shadow p-8 hover:shadow-lg transition">
            <p className="italic text-gray-700 mb-4">
              “The explanations were so clear and tailored to my needs. I finally understood calculus concepts I had been struggling with all year.”
            </p>
            <p className="font-semibold text-gray-900">— A-Level Maths Student</p>
          </div>

          <div className="bg-white rounded-2xl shadow p-8 hover:shadow-lg transition">
            <p className="italic text-gray-700 mb-4">
              “Flexible, patient, and very knowledgeable. The lessons were engaging, and my exam technique improved massively.”
            </p>
            <p className="font-semibold text-gray-900">— GCSE Physics Parent</p>
          </div>

          <div className="bg-white rounded-2xl shadow p-8 hover:shadow-lg transition">
            <p className="italic text-gray-700 mb-4">
              “I really appreciated the structured revision plan and resources provided. It made preparing for my exams so much less stressful.”
            </p>
            <p className="font-semibold text-gray-900">— IB Maths Student</p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <a
            href="/contact"
            className="bg-indigo-600 text-white font-semibold py-3 px-6 rounded-xl shadow hover:bg-indigo-700 transition"
          >
            Book a Lesson
          </a>
        </div>
      </section>
    </main>
  );
}
