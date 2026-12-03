import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/fenix-ui/ui/tabs";

export default function TabsDemo() {
  return (
    <Tabs defaultValue="overview" className="w-full max-w-md">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="text-muted-foreground">
        Revenue is up 12% this month, with 48 new customers.
      </TabsContent>
      <TabsContent value="activity" className="text-muted-foreground">
        Ada Park invited two people and renamed the project.
      </TabsContent>
      <TabsContent value="settings" className="text-muted-foreground">
        Billing, members and notifications live here.
      </TabsContent>
    </Tabs>
  );
}
