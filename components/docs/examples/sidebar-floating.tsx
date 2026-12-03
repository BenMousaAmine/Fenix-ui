import { Compass, Heart, Library, Search } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/registry/fenix-ui/ui/sidebar";

const items = [
  { label: "Discover", icon: Compass, active: true },
  { label: "Search", icon: Search },
  { label: "Library", icon: Library },
  { label: "Favorites", icon: Heart },
];

export default function SidebarFloating() {
  return (
    <div className="h-[24rem] w-full transform-gpu overflow-hidden rounded-2xl border border-border">
      <SidebarProvider className="h-full min-h-0">
        <Sidebar variant="floating" className="h-full">
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Music</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {items.map((item) => (
                    <SidebarMenuItem key={item.label}>
                      <SidebarMenuButton isActive={item.active} tooltip={item.label}>
                        <item.icon />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <SidebarInset className="bg-transparent">
          <div className="p-3">
            <SidebarTrigger />
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
