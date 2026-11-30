import { cookies } from "next/headers";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { UserProfile, UserRole } from "@/types/domain";

export const DEMO_SESSION_COOKIE = "di_demo_session";

const DEMO_USERS: Record<string, UserProfile> = {
  learner: {
    id: "demo-learner-001",
    email: "learner@digitalintelligence.edu",
    fullName: "Alex Morgan",
    role: "learner",
    xp: 480,
    level: 3,
    streakDays: 5,
    createdAt: "2026-10-15T09:00:00Z",
  },
  editor: {
    id: "demo-editor-001",
    email: "editor@digitalintelligence.edu",
    fullName: "Dr. Elena Vance",
    role: "editor",
    xp: 1240,
    level: 6,
    streakDays: 12,
    createdAt: "2026-09-01T09:00:00Z",
  },
  admin: {
    id: "demo-admin-001",
    email: "admin@digitalintelligence.edu",
    fullName: "Marcus Sterling",
    role: "admin",
    xp: 2100,
    level: 9,
    streakDays: 21,
    createdAt: "2026-08-01T09:00:00Z",
  },
};

export async function getCurrentUser(): Promise<UserProfile | null> {
  try {
    const supabase = await createServerSupabaseClient();

    if (supabase) {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error || !user) {
        return null;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("id, email, full_name, xp, level, streak_days, avatar_url, is_suspended, created_at")
        .eq("id", user.id)
        .single();

      if (profile?.is_suspended) {
        return null;
      }

      const { data: roles } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id);

      const roleList = (roles ?? []).map((r: { role: string }) => r.role);
      let resolvedRole: UserRole = "learner";
      if (roleList.includes("admin")) resolvedRole = "admin";
      else if (roleList.includes("editor")) resolvedRole = "editor";

      return {
        id: user.id,
        email: profile?.email ?? user.email ?? "",
        fullName:
          profile?.full_name ||
          (user.user_metadata?.full_name as string | undefined) ||
          "Learner",
        role: resolvedRole,
        xp: profile?.xp ?? 0,
        level: profile?.level ?? 1,
        streakDays: profile?.streak_days ?? 0,
        avatarUrl: profile?.avatar_url ?? undefined,
        isSuspended: profile?.is_suspended ?? false,
        createdAt: profile?.created_at ?? user.created_at,
      };
    }
  } catch {
    return null;
  }

  // Development fallback when Supabase env vars are not configured
  try {
    const cookieStore = await cookies();
    const demoCookie = cookieStore.get(DEMO_SESSION_COOKIE)?.value;
    if (!demoCookie) {
      return null;
    }

    try {
      const parsed = JSON.parse(demoCookie) as {
        role?: UserRole;
        email?: string;
        fullName?: string;
      };
      if (parsed.role && DEMO_USERS[parsed.role]) {
        return {
          ...DEMO_USERS[parsed.role],
          email: parsed.email || DEMO_USERS[parsed.role].email,
          fullName: parsed.fullName || DEMO_USERS[parsed.role].fullName,
        };
      }
    } catch {
      if (DEMO_USERS[demoCookie]) {
        return DEMO_USERS[demoCookie];
      }
    }
  } catch {
    return null;
  }

  return null;
}

export async function requireAuthenticatedUser(): Promise<UserProfile> {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("UNAUTHORIZED");
  }
  return user;
}

export async function requireStaffUser(): Promise<UserProfile> {
  const user = await requireAuthenticatedUser();
  if (user.role !== "admin" && user.role !== "editor") {
    throw new Error("FORBIDDEN");
  }
  return user;
}

export async function requireAdminUser(): Promise<UserProfile> {
  const user = await requireAuthenticatedUser();
  if (user.role !== "admin") {
    throw new Error("FORBIDDEN");
  }
  return user;
}
