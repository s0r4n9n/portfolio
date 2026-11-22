import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-8">
      <section className="flex min-h-[80vh] flex-col items-center justify-center text-center">
        <p className="text-sm font-mono text-muted-foreground mb-3">
          Machine Learning Engineer
        </p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
          s0r4n9n
        </h1>
        <p className="text-muted-foreground mb-8 leading-relaxed"></p>
        <div className="flex gap-4">
          <Button asChild>
            <a href="#projects">View Projects</a>
          </Button>
          <Button variant="outline">GitHub</Button>
        </div>
      </section>

      <section id="projects" className="scroll-mt-14 py-16">
        <h2 className="text-2xl font-semibold tracking-tight">Projects</h2>
      </section>

      <section id="activity" className="scroll-mt-14 py-16">
        <h2 className="text-2xl font-semibold tracking-tight">Activity</h2>
      </section>

      <section id="about" className="scroll-mt-14 py-16">
        <h2 className="text-2xl font-semibold tracking-tight">About</h2>
      </section>
    </main>
  );
}
