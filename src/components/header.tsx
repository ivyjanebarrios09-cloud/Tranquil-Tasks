import { CheckSquare } from 'lucide-react';

export function Header() {
  return (
    <header className="py-8 md:py-12">
      <div className="container mx-auto flex items-center justify-center gap-3">
        <CheckSquare className="h-8 w-8 text-primary" />
        <h1 className="text-4xl font-bold text-center text-foreground font-headline">
          Tranquil Tasks
        </h1>
      </div>
    </header>
  );
}
