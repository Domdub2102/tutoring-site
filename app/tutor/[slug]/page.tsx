// /workspace/app/tutor/[slug]/page.tsx
import { getTutorBySlug, SAMPLE_TUTORS } from "@/lib/tutors";
import { notFound } from "next/navigation";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { AboutSection } from "@/components/profile/AboutSection";
import { SubjectsSection } from "../../../components/profile/SubjectsSection";
import { ReviewsSection } from "@/components/profile/ReviewsSection";
import { AvailabilitySection } from "@/components/profile/AvailabilitySection";

export async function generateStaticParams() {
  return SAMPLE_TUTORS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const tutor = getTutorBySlug(params.slug);
  if (!tutor) return { title: "Tutor not found" };
  return {
    title: `${tutor.name} — ${tutor.headline}`,
    description: tutor.bio.slice(0, 150),
  };
}

export default async function TutorProfilePage({
  params,
}: {
  params: { slug: string };
}) {
  const tutor = getTutorBySlug(params.slug);
  if (!tutor) return notFound();

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6 lg:p-8">
      <ProfileHeader tutor={tutor} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <AboutSection tutor={tutor} />
          <SubjectsSection tutor={tutor} />
          <ReviewsSection tutor={tutor} />
        </div>
        <div className="space-y-6">
          <AvailabilitySection tutor={tutor} />
        </div>
      </div>
    </div>
  );
}