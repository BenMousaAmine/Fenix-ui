import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/fenix-ui/ui/tabs";

const sections = [
  { value: "profile", label: "Profile", text: "Your name, photo and the email people see." },
  { value: "security", label: "Security", text: "Password, passkeys and active sessions." },
  { value: "billing", label: "Billing", text: "Plan, payment method and invoices." },
];

export default function TabsVertical() {
  return (
    <Tabs defaultValue="profile" orientation="vertical" className="w-full max-w-md">
      <TabsList variant="line" className="w-36 shrink-0">
        {sections.map((section) => (
          <TabsTrigger key={section.value} value={section.value}>
            {section.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {sections.map((section) => (
        <TabsContent key={section.value} value={section.value} className="pt-2 text-muted-foreground">
          {section.text}
        </TabsContent>
      ))}
    </Tabs>
  );
}
