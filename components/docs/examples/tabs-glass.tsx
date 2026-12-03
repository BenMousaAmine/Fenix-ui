import { Tabs, TabsList, TabsTrigger } from "@/registry/fenix-ui/ui/tabs";

export default function TabsGlass() {
  return (
    <Tabs defaultValue="photos">
      <TabsList variant="glass">
        <TabsTrigger value="photos">Photos</TabsTrigger>
        <TabsTrigger value="albums">Albums</TabsTrigger>
        <TabsTrigger value="people">People</TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
