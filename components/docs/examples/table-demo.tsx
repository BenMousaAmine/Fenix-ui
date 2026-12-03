import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/registry/fenix-ui/ui/table";

const invoices = [
  { id: "INV-1042", customer: "Northwind", status: "Paid", amount: 1250 },
  { id: "INV-1043", customer: "Globex", status: "Pending", amount: 480 },
  { id: "INV-1044", customer: "Initech", status: "Paid", amount: 2100 },
  { id: "INV-1045", customer: "Umbrella", status: "Overdue", amount: 760 },
];

const usd = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD" });

export default function TableDemo() {
  return (
    <Table>
      <TableCaption>Invoices from the last 30 days.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Customer</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.id}>
            <TableCell className="font-mono text-footnote">{invoice.id}</TableCell>
            <TableCell>{invoice.customer}</TableCell>
            <TableCell className="text-muted-foreground">{invoice.status}</TableCell>
            <TableCell className="text-right">{usd(invoice.amount)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">{usd(invoices.reduce((sum, invoice) => sum + invoice.amount, 0))}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}
