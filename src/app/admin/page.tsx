import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/security/rbac";
import {
  getAllCoursesForAdmin,
  getAllFlashcards,
  getAllNewsForAdmin,
  getAllThreatsForAdmin,
  getDemoUsersForAdmin,
} from "@/lib/data/repository";
import { AdminClient } from "./admin-client";

export const metadata: Metadata = {
  title: "Administrator Dashboard",
  description:
    "Manage courses, flashcards, threat intelligence verification, news editorial queue, and user roles.",
};

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }
  if (user.role !== "admin" && user.role !== "editor") {
    redirect("/dashboard");
  }

  const [courses, threats, news, flashcards, users] = await Promise.all([
    getAllCoursesForAdmin(),
    getAllThreatsForAdmin(),
    getAllNewsForAdmin(),
    getAllFlashcards(),
    Promise.resolve(getDemoUsersForAdmin()),
  ]);

  return (
    <AdminClient
      user={user}
      courses={courses}
      threats={threats}
      news={news}
      flashcards={flashcards}
      users={users}
    />
  );
}
