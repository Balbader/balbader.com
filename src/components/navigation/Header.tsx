import { ModeToggle } from "@/components/mode-toggle";

export default function Header() {
  return (
    <header className="mx-auto flex max-w-2xl justify-end px-6 pt-6">
      <ModeToggle />
    </header>
  );
}
