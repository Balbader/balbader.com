import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-24">
      <h1 className="mb-4 text-4xl font-semibold tracking-tight">Page not found</h1>
      <p className="mb-8 text-lg text-muted-foreground">There is nothing at this address.</p>
      <Link href="/" className="underline underline-offset-4">
        Back to the home page
      </Link>
    </main>
  );
}
