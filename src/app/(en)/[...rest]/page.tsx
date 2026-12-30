import { notFound } from "next/navigation";

// With one root layout per language, Next.js has no shared 404 page: send unknown addresses to ours.
export default function EnglishUnknownPage() {
  notFound();
}
