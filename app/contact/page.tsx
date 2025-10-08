export default function Contact() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800 py-16 px-6">
      <section className="max-w-4xl mx-auto bg-white rounded-2xl shadow p-10">
        <h1 className="text-3xl font-bold mb-6 text-center">Contact</h1>
        <p className="text-gray-700 mb-8 text-center">
          Have a question or want to book a lesson? Fill out the form below or reach me directly at <span className="font-semibold">your.email@example.com</span>.
        </p>

        <form className="space-y-6">
          <div>
            <label className="block mb-2 font-medium">Name</label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Email</label>
            <input
              type="email"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Message</label>
            <textarea
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              rows={5}
              placeholder="Write your message here..."
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg shadow hover:bg-indigo-700 transition"
          >
            Send Message
          </button>
        </form>

        <div className="mt-10 text-center text-gray-600">
          <p>You can also reach me on WhatsApp or by phone: <span className="font-semibold">+44 1234 567890</span></p>
        </div>
      </section>
    </main>
  );
}