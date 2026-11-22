export async function Footer() {
  "use cache";
  return (
  <footer className="border-t">
    <div className="mx-auto max-w-2xl px-8 py-6 text-sm text-muted-foreground">
      © {new Date().getFullYear()} s0r4n9n
    </div>
  </footer>
  )
}
