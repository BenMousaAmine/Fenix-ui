import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/registry/fenix-ui/ui/card";

export default function CardDemo() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Pro plan</CardTitle>
        <CardDescription>Renews on March 1, 2027</CardDescription>
        <CardAction>
          <Badge variant="success">Active</Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="flex items-baseline gap-1">
        <span className="text-display tabular-nums">$24</span>
        <span className="text-body-sm text-muted-foreground">per seat / month</span>
      </CardContent>
      <CardFooter>
        <Button variant="outline" size="sm">
          Change plan
        </Button>
        <Button variant="ghost" size="sm">
          Invoices
        </Button>
      </CardFooter>
    </Card>
  );
}
