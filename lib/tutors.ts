// /workspace/lib/tutors.ts
export interface SubjectOffering {
  name: string;
  level: string;
  pricePerHourGBP: number;
}

export interface Review {
  id: string;
  reviewerName: string;
  rating: number; // 1-5
  dateISO: string;
  comment: string;
}

export interface TutorAvailabilityDay {
  day: string; // Mon, Tue, ...
  slots: string[]; // e.g., ["09:00-11:00", "14:00-16:00"]
}

export interface TutorProfile {
  slug: string;
  name: string;
  headline: string;
  bio: string;
  locationCity: string;
  distanceMiles?: number;
  avatarUrl?: string;
  rating: number;
  reviewCount: number;
  lessonsTaught: number;
  responseTime: string; // e.g., "within a day"
  experienceYears: number;
  verified: boolean;
  subjects: SubjectOffering[];
  reviews: Review[];
  availability: TutorAvailabilityDay[];
  qualifications: string[];
}

export const SAMPLE_TUTORS: TutorProfile[] = [
  {
    slug: "alex-smith-maths-physics",
    name: "Alex Smith",
    headline: "Oxbridge graduate specialising in A-Level Maths & Physics",
    bio:
      "I help students build confidence and master exam technique. My lessons are tailored, interactive, and focused on understanding the 'why' behind each concept.",
    locationCity: "London",
    distanceMiles: 2.3,
    avatarUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
    rating: 4.9,
    reviewCount: 58,
    lessonsTaught: 620,
    responseTime: "within a few hours",
    experienceYears: 6,
    verified: true,
    subjects: [
      { name: "Maths", level: "GCSE", pricePerHourGBP: 32 },
      { name: "Maths", level: "A-Level", pricePerHourGBP: 40 },
      { name: "Physics", level: "A-Level", pricePerHourGBP: 42 },
    ],
    reviews: [
      {
        id: "r1",
        reviewerName: "Sophie",
        rating: 5,
        dateISO: "2024-11-12",
        comment:
          "Alex explained complex topics so clearly. My predicted grade jumped from B to A*.",
      },
      {
        id: "r2",
        reviewerName: "Daniel",
        rating: 5,
        dateISO: "2025-01-08",
        comment:
          "Engaging lessons and great exam tips. Very organised and responsive.",
      },
    ],
    availability: [
      { day: "Mon", slots: ["17:00-19:00"] },
      { day: "Tue", slots: ["18:00-20:00"] },
      { day: "Wed", slots: ["16:00-18:00"] },
      { day: "Thu", slots: ["18:30-20:30"] },
      { day: "Fri", slots: [] },
      { day: "Sat", slots: ["10:00-12:00", "14:00-16:00"] },
      { day: "Sun", slots: ["10:00-12:00"] },
    ],
    qualifications: [
      "MEng Engineering Science, University of Oxford",
      "DBS checked",
      "AQA & Edexcel exam experience",
    ],
  },
  {
    slug: "emma-jones-english",
    name: "Emma Jones",
    headline: "Experienced English tutor for GCSE and A-Level (All exam boards)",
    bio:
      "I specialise in helping students structure essays, annotate texts effectively, and write with precision. I provide detailed feedback and model answers.",
    locationCity: "Manchester",
    avatarUrl:
      "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=400&auto=format&fit=crop",
    rating: 5,
    reviewCount: 101,
    lessonsTaught: 1200,
    responseTime: "within a day",
    experienceYears: 8,
    verified: true,
    subjects: [
      { name: "English Language", level: "GCSE", pricePerHourGBP: 35 },
      { name: "English Literature", level: "GCSE", pricePerHourGBP: 35 },
      { name: "English Literature", level: "A-Level", pricePerHourGBP: 45 },
    ],
    reviews: [
      {
        id: "r3",
        reviewerName: "Priya",
        rating: 5,
        dateISO: "2024-09-20",
        comment:
          "Emma boosted my daughter's confidence immensely. Clear targets and brilliant resources.",
      },
    ],
    availability: [
      { day: "Mon", slots: ["18:00-20:00"] },
      { day: "Tue", slots: [] },
      { day: "Wed", slots: ["17:30-19:30"] },
      { day: "Thu", slots: ["18:00-20:00"] },
      { day: "Fri", slots: ["16:00-18:00"] },
      { day: "Sat", slots: ["09:00-11:00"] },
      { day: "Sun", slots: [] },
    ],
    qualifications: [
      "BA English Literature, University of Leeds",
      "MA Education, University of Manchester",
      "DBS checked",
    ],
  },
];

export function getTutorBySlug(slug: string): TutorProfile | undefined {
  return SAMPLE_TUTORS.find((tutor) => tutor.slug === slug);
}