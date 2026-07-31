import { Button } from "./button";

export default function ButtonDemo() {
  return (
    <div className="flex gap-4">
      <Button>Success</Button>

      <Button size="sm">
        Small
      </Button>

      <Button size="lg">
        Large
      </Button>
    </div>
  );
}