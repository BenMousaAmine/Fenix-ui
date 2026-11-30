"use client";

import { ArrowUpRight, Command } from "lucide-react";
import { Scene } from "@/components/showcase/scene";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/registry/fenix-ui/ui/accordion";
import { Avatar, AvatarFallback, AvatarGroup, AvatarStatus } from "@/registry/fenix-ui/ui/avatar";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/registry/fenix-ui/ui/card";
import { Kbd, KbdGroup } from "@/registry/fenix-ui/ui/kbd";
import { Separator } from "@/registry/fenix-ui/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/fenix-ui/ui/tabs";

const people = [
  { initials: "JR", status: "online" },
  { initials: "ML", status: "busy" },
  { initials: "AB", status: "away" },
  { initials: "SC", status: "online" },
] as const;

const faqs = [
  { q: "Can I change plans at any time?", a: "Yes. The change applies right away and you only pay the difference for the remaining days." },
  { q: "How does the free trial work?", a: "You get 14 days with every feature. No card needed to start." },
  { q: "Do you export my data if I close my account?", a: "You can download everything as CSV and JSON from settings before closing." },
];

export function UiData() {
  return (
    <div className="flex flex-col gap-12">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-3">
          <span className="font-mono text-caption text-muted-foreground">badge</span>
          <div className="flex flex-wrap gap-2">
            <Badge variant="primary">Pro</Badge>
            <Badge>New</Badge>
            <Badge variant="secondary">Draft</Badge>
            <Badge variant="outline">v0.1</Badge>
            <Badge variant="success" dot>
              Active
            </Badge>
            <Badge variant="warning" dot>
              In review
            </Badge>
            <Badge variant="danger" dot>
              Failed
            </Badge>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <span className="font-mono text-caption text-muted-foreground">avatar · kbd · separator</span>
          <div className="flex h-9 items-center gap-4">
            <AvatarGroup>
              {people.map((person) => (
                <Avatar key={person.initials} className="overflow-visible">
                  <AvatarFallback className="rounded-full">{person.initials}</AvatarFallback>
                  <AvatarStatus status={person.status} />
                </Avatar>
              ))}
            </AvatarGroup>
            <Separator orientation="vertical" />
            <KbdGroup>
              <Kbd>
                <Command />
              </Kbd>
              <Kbd>K</Kbd>
            </KbdGroup>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Balance</CardTitle>
            <CardDescription>Main account</CardDescription>
            <CardAction>
              <Badge variant="success">+4.2%</Badge>
            </CardAction>
          </CardHeader>
          <CardContent>
            <p className="font-mono text-title-lg tabular-nums">$12,480.00</p>
          </CardContent>
        </Card>
        <Card interactive>
          <CardHeader>
            <CardTitle>Interactive card</CardTitle>
            <CardDescription>Lifts on hover with the snappy spring.</CardDescription>
          </CardHeader>
          <CardFooter>
            <Button variant="link">
              Open
              <ArrowUpRight />
            </Button>
          </CardFooter>
        </Card>
        <Scene className="p-4">
          <Card material="frosted-regular" className="h-full">
            <CardHeader>
              <CardTitle>Glass card</CardTitle>
              <CardDescription>The frosted-regular material over colorful content.</CardDescription>
            </CardHeader>
          </Card>
        </Scene>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-3">
          <span className="font-mono text-caption text-muted-foreground">tabs · segment</span>
          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="text-muted-foreground">
              The indicator slides from tab to tab with the snappy spring.
            </TabsContent>
            <TabsContent value="activity" className="text-muted-foreground">
              12 events in the last 24 hours.
            </TabsContent>
            <TabsContent value="settings" className="text-muted-foreground">
              Name, members and billing.
            </TabsContent>
          </Tabs>
          <span className="mt-4 font-mono text-caption text-muted-foreground">tabs · line</span>
          <Tabs defaultValue="code">
            <TabsList variant="line">
              <TabsTrigger value="code">Code</TabsTrigger>
              <TabsTrigger value="preview">Preview</TabsTrigger>
              <TabsTrigger value="notes">Notes</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        <div className="flex flex-col gap-3">
          <span className="font-mono text-caption text-muted-foreground">accordion</span>
          <Accordion>
            {faqs.map((faq) => (
              <AccordionItem key={faq.q} value={faq.q}>
                <AccordionTrigger>{faq.q}</AccordionTrigger>
                <AccordionContent>{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
}
