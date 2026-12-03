import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/registry/fenix-ui/ui/table";

const rows = [
  { region: "North America", users: "12,840", growth: "+8.2%" },
  { region: "Europe", users: "9,310", growth: "+5.1%" },
  { region: "Asia Pacific", users: "7,025", growth: "+14.6%" },
  { region: "Latin America", users: "2,190", growth: "+3.4%" },
];

export default function TableVariants() {
  return (
    <div className="grid w-full gap-8 lg:grid-cols-2">
      {(["striped", "grid"] as const).map((variant) => (
        <div key={variant} className="flex min-w-0 flex-col gap-2">
          <span className="font-mono text-caption text-muted-foreground">variant=&quot;{variant}&quot; density=&quot;compact&quot;</span>
          <Table variant={variant} density="compact">
            <TableHeader>
              <TableRow>
                <TableHead>Region</TableHead>
                <TableHead className="text-right">Users</TableHead>
                <TableHead className="text-right">Growth</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.region}>
                  <TableCell>{row.region}</TableCell>
                  <TableCell className="text-right">{row.users}</TableCell>
                  <TableCell className="text-right text-success-text">{row.growth}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ))}
    </div>
  );
}
