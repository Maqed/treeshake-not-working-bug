import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@treeshake-bug/ui/components/button";

export const Route = createFileRoute("/")({
  component: HomeComponent,
});

function HomeComponent() {
  return (
    <div>
      <header className="space-y-2">
        <h1 className="text-xl">
          We here are only using button component, but in the bundle there are
          the rest of the UI components.
        </h1>
        <Button>A simple button</Button>
      </header>
    </div>
  );
}
