export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-8 text-center text-sm text-gray-600">
        <p>
          © {new Date().getFullYear()} <span className="font-medium text-indigo-600">Specialist Maths & Physics Tutoring</span>. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
