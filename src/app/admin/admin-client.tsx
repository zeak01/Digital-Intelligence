"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  CheckCircle2,
  Layers,
  Newspaper,
  Plus,
  Settings,
  ShieldAlert,
  Trash2,
  Users,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input, Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SeverityBadge } from "@/components/threats/severity-badge";
import type {
  Course,
  Flashcard,
  NewsArticle,
  ThreatReport,
  UserProfile,
} from "@/types/domain";

export function AdminClient({
  user,
  courses,
  threats,
  news,
  flashcards,
  users,
}: {
  user: UserProfile;
  courses: Course[];
  threats: ThreatReport[];
  news: NewsArticle[];
  flashcards: Flashcard[];
  users: UserProfile[];
}) {
  const router = useRouter();
  const [statusMsg, setStatusMsg] = React.useState<string | null>(null);
  const [courseTitle, setCourseTitle] = React.useState("");
  const [courseDesc, setCourseDesc] = React.useState("");
  const [courseDiff, setCourseDiff] = React.useState<
    "Beginner" | "Intermediate" | "Advanced"
  >("Beginner");

  const [threatTitle, setThreatTitle] = React.useState("");
  const [threatCategory, setThreatCategory] = React.useState("Phishing");
  const [threatSeverity, setThreatSeverity] = React.useState<
    "Critical" | "High" | "Medium" | "Low" | "Informational"
  >("High");
  const [threatSummary, setThreatSummary] = React.useState("");

  const [fcCourseId, setFcCourseId] = React.useState(
    courses[0]?.id ?? "course-01"
  );
  const [fcQuestion, setFcQuestion] = React.useState("");
  const [fcAnswer, setFcAnswer] = React.useState("");
  const [fcExample, setFcExample] = React.useState("");
  const [fcRec, setFcRec] = React.useState("");

  const notify = (msg: string) => {
    setStatusMsg(msg);
    router.refresh();
  };

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/courses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "create",
        title: courseTitle,
        description: courseDesc,
        categoryName: "Security Foundations",
        difficulty: courseDiff,
        estimatedMinutes: 45,
        status: "published",
      }),
    });
    if (res.ok) {
      setCourseTitle("");
      setCourseDesc("");
      notify("Course created and published.");
    }
  };

  const handleCourseStatus = async (
    courseId: string,
    status: "draft" | "published" | "archived"
  ) => {
    const res = await fetch("/api/admin/courses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "update-status", courseId, status }),
    });
    if (res.ok) notify(`Course status updated to ${status}.`);
  };

  const handleCreateFlashcard = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/flashcards", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "create",
        courseId: fcCourseId,
        question: fcQuestion,
        answer: fcAnswer,
        practicalExample: fcExample || "Everyday workplace or home scenario.",
        protectiveRecommendation:
          fcRec || "Apply least privilege and multi-factor authentication.",
      }),
    });
    if (res.ok) {
      setFcQuestion("");
      setFcAnswer("");
      setFcExample("");
      setFcRec("");
      notify("Flashcard added to course deck.");
    }
  };

  const handleDeleteFlashcard = async (flashcardId: string) => {
    const res = await fetch("/api/admin/flashcards", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "delete", flashcardId }),
    });
    if (res.ok) notify("Flashcard deleted.");
  };

  const handleCreateThreat = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/threats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "create",
        title: threatTitle,
        category: threatCategory,
        severity: threatSeverity,
        verificationStatus: "verified",
        summary: threatSummary,
        description: threatSummary,
        affectedTarget: "General digital environments",
        potentialImpact: "Unauthorized access or data exposure",
        isPublished: true,
      }),
    });
    if (res.ok) {
      setThreatTitle("");
      setThreatSummary("");
      notify("Threat intelligence brief created.");
    }
  };

  const handleThreatToggle = async (
    threatId: string,
    patch: {
      isPublished?: boolean;
      verificationStatus?: "verified" | "developing" | "unverified";
    }
  ) => {
    const res = await fetch("/api/admin/threats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "update", threatId, ...patch }),
    });
    if (res.ok) notify("Threat report updated.");
  };

  const handleNewsStatus = async (
    newsId: string,
    status: "approved" | "rejected" | "pending"
  ) => {
    const res = await fetch("/api/admin/news", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "update-status", newsId, status }),
    });
    if (res.ok) notify(`News item marked as ${status}.`);
  };

  const handleUserToggleSuspend = async (
    userId: string,
    isSuspended: boolean
  ) => {
    const res = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, isSuspended }),
    });
    if (res.ok) notify("User account status updated.");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#19D3E5] mb-1">
            <Settings className="h-4 w-4" />
            Editorial &amp; Administrative CMS
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">
            Platform Administration
          </h1>
          <p className="text-sm text-muted-foreground">
            Signed in as <strong>{user.fullName}</strong> ({user.role.toUpperCase()})
          </p>
        </div>

        {statusMsg && (
          <Badge variant="low" className="px-3 py-1.5 text-xs">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {statusMsg}
          </Badge>
        )}
      </div>

      {/* Overview Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Courses</CardDescription>
            <CardTitle className="text-2xl font-bold">{courses.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Flashcards</CardDescription>
            <CardTitle className="text-2xl font-bold">{flashcards.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Threat Reports</CardDescription>
            <CardTitle className="text-2xl font-bold">{threats.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>News Queue</CardDescription>
            <CardTitle className="text-2xl font-bold">{news.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Registered Accounts</CardDescription>
            <CardTitle className="text-2xl font-bold">{users.length}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <Tabs defaultValue="courses" className="space-y-6">
        <TabsList>
          <TabsTrigger value="courses" className="gap-1.5">
            <BookOpen className="h-4 w-4" />
            Courses
          </TabsTrigger>
          <TabsTrigger value="flashcards" className="gap-1.5">
            <Layers className="h-4 w-4" />
            Flashcards
          </TabsTrigger>
          <TabsTrigger value="threats" className="gap-1.5">
            <ShieldAlert className="h-4 w-4" />
            Threats
          </TabsTrigger>
          <TabsTrigger value="news" className="gap-1.5">
            <Newspaper className="h-4 w-4" />
            News Verification
          </TabsTrigger>
          {user.role === "admin" && (
            <TabsTrigger value="users" className="gap-1.5">
              <Users className="h-4 w-4" />
              Users
            </TabsTrigger>
          )}
        </TabsList>

        {/* Courses Tab */}
        <TabsContent value="courses" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Create New Course</CardTitle>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={handleCreateCourse}
                className="grid gap-4 sm:grid-cols-2"
              >
                <div className="space-y-1.5">
                  <Label htmlFor="course-title">Course Title</Label>
                  <Input
                    id="course-title"
                    required
                    value={courseTitle}
                    onChange={(e) => setCourseTitle(e.target.value)}
                    placeholder="e.g., Mobile Device Security"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="course-diff">Difficulty</Label>
                  <select
                    id="course-diff"
                    value={courseDiff}
                    onChange={(e) =>
                      setCourseDiff(
                        e.target.value as "Beginner" | "Intermediate" | "Advanced"
                      )
                    }
                    className="flex h-10 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="course-desc">Description</Label>
                  <Textarea
                    id="course-desc"
                    required
                    value={courseDesc}
                    onChange={(e) => setCourseDesc(e.target.value)}
                    placeholder="Concise learning summary..."
                  />
                </div>
                <div>
                  <Button type="submit">
                    <Plus className="h-4 w-4" />
                    Publish Course
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-3">
            {courses.map((c) => (
              <Card
                key={c.id}
                className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-foreground">{c.title}</p>
                    <Badge
                      variant={
                        c.status === "published" ? "low" : "secondary"
                      }
                    >
                      {c.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {c.difficulty} · {c.lessonCount} lessons · {c.flashcardCount}{" "}
                    flashcards
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleCourseStatus(c.id, "published")}
                  >
                    Publish
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleCourseStatus(c.id, "archived")}
                  >
                    Archive
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Flashcards Tab */}
        <TabsContent value="flashcards" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Add Flashcard</CardTitle>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={handleCreateFlashcard}
                className="grid gap-4 sm:grid-cols-2"
              >
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="fc-course">Assign to Course</Label>
                  <select
                    id="fc-course"
                    value={fcCourseId}
                    onChange={(e) => setFcCourseId(e.target.value)}
                    className="flex h-10 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
                  >
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="fc-q">Question / Concept</Label>
                  <Input
                    id="fc-q"
                    required
                    value={fcQuestion}
                    onChange={(e) => setFcQuestion(e.target.value)}
                    placeholder="What is..."
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="fc-a">Answer / Explanation</Label>
                  <Input
                    id="fc-a"
                    required
                    value={fcAnswer}
                    onChange={(e) => setFcAnswer(e.target.value)}
                    placeholder="Clear explanation..."
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="fc-ex">Practical Example</Label>
                  <Input
                    id="fc-ex"
                    value={fcExample}
                    onChange={(e) => setFcExample(e.target.value)}
                    placeholder="Real-world example..."
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="fc-rec">Protective Recommendation</Label>
                  <Input
                    id="fc-rec"
                    value={fcRec}
                    onChange={(e) => setFcRec(e.target.value)}
                    placeholder="Defensive action..."
                  />
                </div>
                <div>
                  <Button type="submit">
                    <Plus className="h-4 w-4" />
                    Add Flashcard
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-2.5">
            {flashcards.slice(0, 20).map((fc) => (
              <Card
                key={fc.id}
                className="flex items-center justify-between gap-4 p-4"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#168BFF]">
                    {fc.courseTitle}
                  </p>
                  <p className="font-medium text-sm text-foreground truncate">
                    {fc.question}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-red-500 hover:bg-red-500/10 shrink-0"
                  onClick={() => handleDeleteFlashcard(fc.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Threats Tab */}
        <TabsContent value="threats" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                Create Threat Intelligence Report
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={handleCreateThreat}
                className="grid gap-4 sm:grid-cols-2"
              >
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="th-title">Threat Title</Label>
                  <Input
                    id="th-title"
                    required
                    value={threatTitle}
                    onChange={(e) => setThreatTitle(e.target.value)}
                    placeholder="Descriptive title..."
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="th-cat">Category</Label>
                  <Input
                    id="th-cat"
                    required
                    value={threatCategory}
                    onChange={(e) => setThreatCategory(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="th-sev">Severity</Label>
                  <select
                    id="th-sev"
                    value={threatSeverity}
                    onChange={(e) =>
                      setThreatSeverity(
                        e.target.value as
                          | "Critical"
                          | "High"
                          | "Medium"
                          | "Low"
                          | "Informational"
                      )
                    }
                    className="flex h-10 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
                  >
                    <option value="Critical">Critical</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                    <option value="Informational">Informational</option>
                  </select>
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="th-sum">Summary</Label>
                  <Textarea
                    id="th-sum"
                    required
                    value={threatSummary}
                    onChange={(e) => setThreatSummary(e.target.value)}
                    placeholder="Educational summary and context..."
                  />
                </div>
                <div>
                  <Button type="submit">
                    <Plus className="h-4 w-4" />
                    Create Threat Report
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-3">
            {threats.map((t) => (
              <Card
                key={t.id}
                className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <SeverityBadge severity={t.severity} />
                    <Badge variant="secondary">{t.verificationStatus}</Badge>
                    <Badge variant={t.isPublished ? "low" : "secondary"}>
                      {t.isPublished ? "Published" : "Unpublished"}
                    </Badge>
                  </div>
                  <p className="font-semibold text-sm text-foreground">
                    {t.title}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      handleThreatToggle(t.id, { verificationStatus: "verified" })
                    }
                  >
                    Verify
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      handleThreatToggle(t.id, { isPublished: !t.isPublished })
                    }
                  >
                    {t.isPublished ? "Unpublish" : "Publish"}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* News Verification Tab */}
        <TabsContent value="news" className="space-y-3">
          {news.map((item) => (
            <Card
              key={item.id}
              className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      item.verificationStatus === "approved"
                        ? "low"
                        : item.verificationStatus === "rejected"
                        ? "critical"
                        : "medium"
                    }
                  >
                    {item.verificationStatus}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {item.sourceName}
                  </span>
                </div>
                <p className="font-semibold text-sm text-foreground">
                  {item.headline}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Button
                  size="sm"
                  variant="outline"
                  className="text-emerald-600"
                  onClick={() => handleNewsStatus(item.id, "approved")}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Approve
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-red-500"
                  onClick={() => handleNewsStatus(item.id, "rejected")}
                >
                  <XCircle className="h-3.5 w-3.5" />
                  Reject
                </Button>
              </div>
            </Card>
          ))}
        </TabsContent>

        {/* Users Tab */}
        {user.role === "admin" && (
          <TabsContent value="users" className="space-y-3">
            {users.map((u) => (
              <Card
                key={u.id}
                className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-semibold text-sm text-foreground">
                    {u.fullName}{" "}
                    <span className="text-xs font-normal text-muted-foreground">
                      ({u.email})
                    </span>
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="default">{u.role}</Badge>
                    <span className="text-xs text-muted-foreground">
                      {u.xp} XP · Level {u.level}
                    </span>
                    {u.isSuspended && (
                      <Badge variant="critical">Suspended</Badge>
                    )}
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    handleUserToggleSuspend(u.id, !u.isSuspended)
                  }
                >
                  {u.isSuspended ? "Reinstate" : "Suspend"}
                </Button>
              </Card>
            ))}
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}
