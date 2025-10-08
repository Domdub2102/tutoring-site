// /workspace/components/profile/SubjectsSection.tsx
import { TutorProfile } from "@/lib/tutors";
import { formatPriceGBP } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export function SubjectsSection({ tutor }: { tutor: TutorProfile }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Subjects & pricing</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tutor.subjects.map((s, idx) => (
          <div
            key={`${s.name}-${s.level}-${idx}`}
            className="rounded-xl border border-slate-200 p-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-slate-900">{s.name}</p>
                <p className="text-sm text-slate-600">{s.level}</p>
              </div>
              <div className="text-right">
                <p className="text-base font-semibold text-slate-900">
                  {formatPriceGBP(s.pricePerHourGBP)}/hr
                </p>
              </div>
            </div>
            <Button variant="ghost" className="mt-3 w-full">Book</Button>
          </div>
        ))}
      </div>
    </section>
  );
}