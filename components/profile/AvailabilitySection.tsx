// /workspace/components/profile/ReviewsSection.tsx
// /workspace/components/profile/AvailabilitySection.tsx
import { TutorProfile } from "@/lib/tutors";

export function AvailabilitySection({ tutor }: { tutor: TutorProfile }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Weekly availability</h2>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tutor.availability.map((d) => (
          <div key={d.day} className="rounded-lg border border-slate-200 p-4">
            <p className="text-sm font-medium text-slate-900">{d.day}</p>
            {d.slots.length ? (
              <div className="mt-2 flex flex-wrap gap-2">
                {d.slots.map((s) => (
                  <span
                    key={s}
                    className="rounded-md bg-slate-50 px-2 py-1 text-xs text-slate-700 ring-1 ring-inset ring-slate-200"
                  >
                    {s}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-sm text-slate-500">No slots</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
