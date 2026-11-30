import { Metadata } from "next";
import { getAllFlashcards, getPublishedCourses } from "@/lib/data/repository";
import { FlashcardCarousel } from "@/components/flashcards/flashcard-carousel";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Layers, BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Interactive Cybersecurity Flashcards",
};

export default async function FlashcardsPage() {
  const [flashcards, courses] = await Promise.all([
    getAllFlashcards(),
    getPublishedCourses(),
  ]);

  const courseTabs = courses.map((course) => {
    const courseCards = flashcards.filter(
      (card) => card.courseId === course.id
    );
    return { course, cards: courseCards };
  });

  const abbreviate = (title: string, maxLen = 24) =>
    title.length > maxLen ? `${title.slice(0, maxLen - 1)}…` : title;

  return (
    <section className="container mx-auto max-w-6xl px-4 py-10 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <Layers className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Interactive Cybersecurity Flashcard Studio
          </h1>
        </div>
        <p className="text-muted-foreground max-w-2xl">
          Master key cybersecurity concepts with interactive flashcards. Browse
          all cards at once or filter by course to focus your study session.
        </p>
        <Badge variant="secondary" className="mt-1">
          <BookOpen className="mr-1 h-3 w-3" />
          {flashcards.length} total card{flashcards.length !== 1 ? "s" : ""}
        </Badge>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="flex flex-wrap h-auto gap-1">
          <TabsTrigger value="all" className="gap-1.5">
            <Layers className="h-4 w-4" />
            All Cards
            <Badge variant="secondary" className="ml-1 text-xs">
              {flashcards.length}
            </Badge>
          </TabsTrigger>

          {courseTabs.map(({ course, cards }) => (
            <TabsTrigger key={course.id} value={course.id} className="gap-1.5">
              <BookOpen className="h-4 w-4" />
              {abbreviate(course.title)}
              <Badge variant="secondary" className="ml-1 text-xs">
                {cards.length}
              </Badge>
            </TabsTrigger>
          ))}
        </TabsList>

        {/* All Cards */}
        <TabsContent value="all" className="mt-6">
          <FlashcardCarousel cards={flashcards} />
        </TabsContent>

        {/* Per-Course Cards */}
        {courseTabs.map(({ course, cards }) => (
          <TabsContent key={course.id} value={course.id} className="mt-6">
            {cards.length > 0 ? (
              <FlashcardCarousel cards={cards} />
            ) : (
              <p className="text-center text-muted-foreground py-12">
                No flashcards available for this course yet.
              </p>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
