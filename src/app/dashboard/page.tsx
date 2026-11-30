import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/security/rbac";
import {
  getAchievements,
  getLearnerProgress,
  getPublishedCourses,
} from "@/lib/data/repository";
import { DashboardClient } from "./dashboard-client";

export const metadata: Metadata = {
  title: "Learning Dashboard",
  description:
    "Track your cybersecurity courses, flashcard mastery, quiz scores, and achievement badges.",
};

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const [progress, courses, achievements] = await Promise.all([
    getLearnerProgress(user.id),
    getPublishedCourses(),
    Promise.resolve(getAchievements()),
  ]);

  return (
    <DashboardClient
      user={user}
      progress={progress}
      courses={courses}
      achievements={achievements}
    />
  );
}
