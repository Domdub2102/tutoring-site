export default function AboutMe() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800 py-16 px-6">
      <section className="max-w-4xl mx-auto bg-white rounded-2xl shadow p-10">
        <h1 className="text-3xl font-bold mb-6 text-center">About Me</h1>
        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p>
            Hi, I’m <span className="font-semibold">[Your Name]</span>, a passionate tutor specializing in
            Mathematics and Physics. With years of experience teaching students from GCSE to A-Level and IB, I’ve helped learners build confidence, master challenging concepts, and achieve their academic goals.
          </p>

          <p>
            I hold a strong academic background in Physics and Mathematics and bring that expertise into my lessons. My teaching style is highly interactive and tailored to the needs of each student. Whether you’re preparing for an upcoming exam, struggling with problem-solving, or simply want to deepen your understanding, I provide clear explanations and plenty of practice.
          </p>

          <p>
            I believe that learning should be enjoyable and engaging. My sessions often include worked examples, step-by-step problem-solving strategies, and real-world applications to show why these subjects matter beyond the classroom.
          </p>

          <p>
            Outside of tutoring, I’m passionate about [add personal detail: e.g., scientific research, coding, music, or sports]. This helps me bring a well-rounded perspective and connect with students in meaningful ways.
          </p>
        </div>

        <div className="mt-10 text-center">
          <a
            href="/contact"
            className="bg-indigo-600 text-white font-semibold py-3 px-6 rounded-xl shadow hover:bg-indigo-700 transition"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </main>
  );
}