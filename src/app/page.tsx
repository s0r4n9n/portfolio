import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center p-8 text-center max-w-2xl mx-auto">
      <p className="text-sm font-mono text-muted-foreground mb-3">
        Machine Learning Engineer
      </p>
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
        s0r4n9n
      </h1>
      <p className="text-muted-foreground mb-8 leading-relaxed">
      </p>
      <div className="flex gap-4">
        <Button variant="default">View Projects</Button>
        <Button variant="outline">GitHub</Button>
      </div>
    </main>
  );
}
