import { TutorProfile } from "@/lib/tutors";
import { StarRating } from "@/components/ui/StarRating";
import { formatDateShort } from "@/lib/utils";

export function ReviewsSection({ tutor }: { tutor: TutorProfile }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Reviews</h2>
        <StarRating rating={tutor.rating} countLabel={`${tutor.reviewCount} total`} />
      </div>
      <ul className="mt-4 space-y-4">
        {tutor.reviews.map((r) => (
          <li key={r.id} className="rounded-xl border border-slate-200 p-4">
            <div className="flex items-center justify-between">
              <div className="font-medium text-slate-900">{r.reviewerName}</div>
              <div className="text-sm text-slate-600">{formatDateShort(r.dateISO)}</div>
            </div>
            <StarRating rating={r.rating} size="sm" className="mt-1" />
            <p className="mt-2 text-slate-700">{r.comment}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}