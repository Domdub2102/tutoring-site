// /workspace/components/profile/ProfileHeader.tsx
import { TutorProfile } from "@/lib/tutors";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StarRating } from "@/components/ui/StarRating";
import { formatNumber } from "@/lib/utils";

export function ProfileHeader({ tutor }: { tutor: TutorProfile }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-8">
        <Avatar src={tutor.avatarUrl} size={112} alt={tutor.name} />
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-semibold text-slate-900">{tutor.name}</h1>
            {tutor.verified && <Badge color="success">Verified</Badge>}
            <Badge>{tutor.locationCity}</Badge>
          </div>
          <p className="mt-2 text-slate-700">{tutor.headline}</p>
          <div className="mt-3 flex flex-wrap items-center gap-4">
            <StarRating rating={tutor.rating} countLabel={`${tutor.reviewCount} reviews`} />
            <span className="text-sm text-slate-600">
              {formatNumber(tutor.lessonsTaught)} lessons taught
            </span>
            <span className="text-sm text-slate-600">Response {tutor.responseTime}</span>
            <span className="text-sm text-slate-600">{tutor.experienceYears}+ yrs experience</span>
          </div>
        </div>
        <div className="flex gap-3">
          <Button className="min-w-28">Message</Button>
          <Button variant="secondary" className="min-w-28">Book trial</Button>
        </div>
      </div>
    </section>
  );
}