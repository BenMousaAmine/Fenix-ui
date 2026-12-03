import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/registry/fenix-ui/ui/card";

export default function CardGlass() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      <Card material="frosted-regular">
        <CardHeader>
          <CardTitle>Frosted</CardTitle>
          <CardDescription>Blurs what is behind it.</CardDescription>
        </CardHeader>
        <CardContent className="text-title tabular-nums">72°</CardContent>
      </Card>
      <Card material="liquid-regular">
        <CardHeader>
          <CardTitle>Liquid</CardTitle>
          <CardDescription>Bends the light at its edges.</CardDescription>
        </CardHeader>
        <CardContent className="text-title tabular-nums">8,214</CardContent>
      </Card>
    </div>
  );
}
