import { Card, CardDescription, CardHeader, CardTitle } from "@/registry/fenix-ui/ui/card";

const variants = [
  { variant: "default", text: "A border and a light shadow." },
  { variant: "outline", text: "The border only." },
  { variant: "elevated", text: "A deeper shadow, no border." },
  { variant: "dashed", text: "An empty slot to fill." },
] as const;

export default function CardVariants() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      {variants.map((item) => (
        <Card key={item.variant} variant={item.variant} interactive={item.variant === "elevated"}>
          <CardHeader>
            <CardTitle className="capitalize">{item.variant}</CardTitle>
            <CardDescription>{item.text}</CardDescription>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}
