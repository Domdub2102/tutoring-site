// /workspace/components/profile/AboutSection.tsx
import { TutorProfile } from "@/lib/tutors";

export function AboutSection({ tutor }: { tutor: TutorProfile }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">About</h2>
      <p className="mt-3 leading-7 text-slate-700">{tutor.bio}</p>
      {tutor.qualifications?.length ? (
        <div className="mt-4">
          <h3 className="text-sm font-medium text-slate-900">Qualifications</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700">
            {tutor.qualifications.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}