import { Tabs, TabsList, TabsTrigger } from "@/registry/fenix-ui/ui/tabs";

const tabs = ["All", "Unread", "Mentions"];

export default function TabsVariants() {
  return (
    <div className="flex flex-col items-center gap-6">
      <Tabs defaultValue="All">
        <TabsList variant="line">
          {tabs.map((tab) => (
            <TabsTrigger key={tab} value={tab}>
              {tab}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <Tabs defaultValue="All">
        <TabsList variant="pill" size="sm">
          {tabs.map((tab) => (
            <TabsTrigger key={tab} value={tab}>
              {tab}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    </div>
  );
}
