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
  { initials: "GR", status: "online" },
  { initials: "ML", status: "busy" },
  { initials: "AB", status: "away" },
  { initials: "SC", status: "online" },
] as const;

const faqs = [
  { q: "Posso cambiare piano in qualsiasi momento?", a: "Sì. Il cambio vale subito e paghi solo la differenza per i giorni che restano." },
  { q: "Come funziona la prova gratuita?", a: "Hai 14 giorni con tutte le funzioni. Non serve la carta per iniziare." },
  { q: "Esportate i dati se chiudo l'account?", a: "Puoi scaricare tutto in CSV e JSON dalle impostazioni prima di chiudere." },
];

export function UiData() {
  return (
    <div className="flex flex-col gap-12">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-3">
          <span className="font-mono text-caption text-muted-foreground">badge</span>
          <div className="flex flex-wrap gap-2">
            <Badge variant="primary">Pro</Badge>
            <Badge>Nuovo</Badge>
            <Badge variant="secondary">Bozza</Badge>
            <Badge variant="outline">v0.1</Badge>
            <Badge variant="success" dot>
              Attivo
            </Badge>
            <Badge variant="warning" dot>
              In revisione
            </Badge>
            <Badge variant="danger" dot>
              Fallito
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
            <CardTitle>Saldo</CardTitle>
            <CardDescription>Conto principale</CardDescription>
            <CardAction>
              <Badge variant="success">+4,2%</Badge>
            </CardAction>
          </CardHeader>
          <CardContent>
            <p className="font-mono text-title-lg tabular-nums">€ 12.480,00</p>
          </CardContent>
        </Card>
        <Card interactive>
          <CardHeader>
            <CardTitle>Card interattiva</CardTitle>
            <CardDescription>Si alza al passaggio con la molla snappy.</CardDescription>
          </CardHeader>
          <CardFooter>
            <Button variant="link">
              Apri
              <ArrowUpRight />
            </Button>
          </CardFooter>
        </Card>
        <Scene className="p-4">
          <Card material="frosted-regular" className="h-full">
            <CardHeader>
              <CardTitle>Card in vetro</CardTitle>
              <CardDescription>Material frosted-regular sopra un contenuto colorato.</CardDescription>
            </CardHeader>
          </Card>
        </Scene>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-3">
          <span className="font-mono text-caption text-muted-foreground">tabs · segment</span>
          <Tabs defaultValue="panoramica">
            <TabsList>
              <TabsTrigger value="panoramica">Panoramica</TabsTrigger>
              <TabsTrigger value="attivita">Attività</TabsTrigger>
              <TabsTrigger value="impostazioni">Impostazioni</TabsTrigger>
            </TabsList>
            <TabsContent value="panoramica" className="text-muted-foreground">
              L&apos;indicatore scorre da una tab all&apos;altra con la molla snappy.
            </TabsContent>
            <TabsContent value="attivita" className="text-muted-foreground">
              12 eventi nelle ultime 24 ore.
            </TabsContent>
            <TabsContent value="impostazioni" className="text-muted-foreground">
              Nome, membri e fatturazione.
            </TabsContent>
          </Tabs>
          <span className="mt-4 font-mono text-caption text-muted-foreground">tabs · line</span>
          <Tabs defaultValue="codice">
            <TabsList variant="line">
              <TabsTrigger value="codice">Codice</TabsTrigger>
              <TabsTrigger value="anteprima">Anteprima</TabsTrigger>
              <TabsTrigger value="note">Note</TabsTrigger>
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
