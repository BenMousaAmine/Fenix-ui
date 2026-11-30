"use client";

import { useState, type ReactNode } from "react";
import { ArrowRight, Check, Copy, Download, Eye, EyeOff, Globe, Mail, Package, Plus, Rocket, Search, Sparkles, Trash2, Truck, Users, Zap } from "lucide-react";
import { Alert, AlertActions, AlertDescription, AlertTitle, type AlertTone } from "@/registry/fenix-ui/ui/alert";
import { Avatar, AvatarFallback, AvatarGroup, type AvatarSize } from "@/registry/fenix-ui/ui/avatar";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/registry/fenix-ui/ui/card";
import { CheckboxCard, RadioCard, RadioCardGroup } from "@/registry/fenix-ui/ui/choice-card";
import { Input } from "@/registry/fenix-ui/ui/input";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/registry/fenix-ui/ui/input-group";
import { Kbd } from "@/registry/fenix-ui/ui/kbd";
import { Label } from "@/registry/fenix-ui/ui/label";
import { Progress, ProgressLabel, ProgressRing, ProgressValue } from "@/registry/fenix-ui/ui/progress";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";
import { Separator } from "@/registry/fenix-ui/ui/separator";
import { Spinner } from "@/registry/fenix-ui/ui/spinner";
import { Switch } from "@/registry/fenix-ui/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/registry/fenix-ui/ui/tabs";
import { toast } from "@/registry/fenix-ui/ui/toast";

function Row({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className="grid gap-3 md:grid-cols-[11rem_minmax(0,1fr)] md:items-start">
      <span className="pt-2 font-mono text-caption text-muted-foreground">{label}</span>
      <div className={className ?? "flex flex-wrap items-center gap-3"}>{children}</div>
    </div>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-6 rounded-3xl border border-dashed border-border p-5 sm:p-6">
      <p className="text-body font-medium">{title}</p>
      {children}
    </div>
  );
}

export function ActionVariants() {
  const [period, setPeriod] = useState("mese");
  return (
    <Block title="Tutte le varianti">
      <Row label="button · variant">
        <Button>Primario</Button>
        <Button variant="soft">Tenue</Button>
        <Button variant="secondary">Secondario</Button>
        <Button variant="outline">Contorno</Button>
        <Button variant="ghost">Fantasma</Button>
        <Button variant="destructive">Distruttivo</Button>
        <Button variant="destructive-soft">Distruttivo tenue</Button>
        <Button variant="link">Link</Button>
      </Row>
      <Row label="button · size">
        <Button size="xs">xs</Button>
        <Button size="sm">sm</Button>
        <Button size="md">md</Button>
        <Button size="lg">lg</Button>
        <Button size="xl">xl</Button>
      </Row>
      <Row label="button · shape">
        <Button shape="pill">Inizia ora</Button>
        <Button shape="pill" variant="soft">
          <Sparkles />
          Prova l&apos;AI
        </Button>
        <Button shape="pill" variant="outline">
          Scopri di più
          <ArrowRight />
        </Button>
        <Button shape="pill" size="icon" aria-label="Aggiungi">
          <Plus />
        </Button>
      </Row>
      <Row label="button · icone">
        <Button>
          <Download />
          Scarica
        </Button>
        <Button variant="outline">
          Continua
          <ArrowRight />
        </Button>
        <Button variant="destructive-soft">
          <Trash2 />
          Elimina
        </Button>
        <Button size="icon-xs" variant="outline" aria-label="Copia">
          <Copy />
        </Button>
        <Button size="icon-sm" variant="soft" aria-label="Invia">
          <Mail />
        </Button>
        <Button size="icon-lg" aria-label="Lancia">
          <Rocket />
        </Button>
      </Row>
      <Row label="button · block" className="flex max-w-sm flex-col gap-2">
        <Button block size="lg">
          Crea l&apos;account
        </Button>
        <Separator label="oppure" />
        <Button block size="lg" variant="outline">
          <Globe />
          Continua con il browser
        </Button>
      </Row>
      <Row label="segmented · size">
        {(["sm", "md", "lg"] as const).map((size) => (
          <SegmentedControl key={size} aria-label={`Periodo ${size}`} size={size} value={period} onValueChange={setPeriod}>
            <SegmentedControlItem value="giorno">Giorno</SegmentedControlItem>
            <SegmentedControlItem value="mese">Mese</SegmentedControlItem>
            <SegmentedControlItem value="anno">Anno</SegmentedControlItem>
          </SegmentedControl>
        ))}
      </Row>
    </Block>
  );
}

function PasswordField() {
  const [visible, setVisible] = useState(false);
  return (
    <InputGroup className="max-w-xs">
      <InputGroupInput type={visible ? "text" : "password"} defaultValue="fenix-2026" aria-label="Password" />
      <InputGroupAddon align="end">
        <InputGroupButton aria-label={visible ? "Nascondi la password" : "Mostra la password"} aria-pressed={visible} onClick={() => setVisible((current) => !current)}>
          {visible ? <EyeOff /> : <Eye />}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}

function CopyField() {
  const [copied, setCopied] = useState(false);
  return (
    <InputGroup className="max-w-xs">
      <InputGroupInput readOnly defaultValue="fx_live_3f9a…c21" aria-label="Chiave API" className="font-mono text-footnote" />
      <InputGroupAddon align="end">
        <InputGroupButton
          size="xs"
          variant="soft"
          onClick={() => {
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1400);
          }}
        >
          {copied ? <Check /> : <Copy />}
          {copied ? "Copiata" : "Copia"}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}

const plans = [
  { value: "base", label: "Base", description: "Per chi inizia, fino a 3 progetti", aside: "0 €", icon: <Zap /> },
  { value: "pro", label: "Pro", description: "Progetti illimitati e analisi", aside: "19 €", icon: <Rocket /> },
  { value: "team", label: "Team", description: "Ruoli, SSO e fatturazione unica", aside: "49 €", icon: <Users /> },
];

export function FormVariants() {
  const [plan, setPlan] = useState("pro");
  return (
    <Block title="Tutte le varianti">
      <Row label="input · size" className="grid max-w-md gap-2">
        <Input size="sm" placeholder="Piccolo · sm" aria-label="Campo piccolo" />
        <Input placeholder="Medio · md" aria-label="Campo medio" />
        <Input size="lg" placeholder="Grande · lg" aria-label="Campo grande" />
      </Row>
      <Row label="input · stato" className="grid max-w-md gap-2">
        <Input appearance="filled" placeholder="Riempito" aria-label="Campo riempito" />
        <Input disabled placeholder="Disabilitato" aria-label="Campo disabilitato" />
        <Input aria-invalid defaultValue="nome@" aria-label="Campo con errore" />
      </Row>
      <Row label="input group" className="grid gap-2 sm:grid-cols-2">
        <InputGroup>
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
          <InputGroupInput placeholder="Cerca nel workspace" aria-label="Cerca nel workspace" />
          <InputGroupAddon align="end" className="pr-2">
            <Kbd>⌘K</Kbd>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupAddon variant="text">https://</InputGroupAddon>
          <InputGroupInput placeholder="il-tuo-negozio" aria-label="Indirizzo del negozio" />
          <InputGroupAddon variant="text" align="end">
            .fenix.shop
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupAddon>€</InputGroupAddon>
          <InputGroupInput inputMode="decimal" defaultValue="1.250,00" aria-label="Importo" className="tabular-nums" />
          <InputGroupAddon variant="text" align="end">
            EUR
          </InputGroupAddon>
        </InputGroup>
        <InputGroup appearance="filled">
          <InputGroupAddon>
            <Mail />
          </InputGroupAddon>
          <InputGroupInput type="email" placeholder="nome@azienda.it" aria-label="Email" />
          <InputGroupAddon align="end">
            <Spinner className="text-muted-foreground" label="Verifica in corso" />
          </InputGroupAddon>
        </InputGroup>
        <PasswordField />
        <CopyField />
      </Row>
      <Row label="choice card · radio">
        <RadioCardGroup aria-label="Piano" value={plan} onValueChange={(value) => setPlan(String(value))} className="w-full sm:grid-cols-3">
          {plans.map((item) => (
            <RadioCard key={item.value} value={item.value} label={item.label} description={item.description} aside={item.aside} icon={item.icon} indicator="none" />
          ))}
        </RadioCardGroup>
      </Row>
      <Row label="choice card · checkbox" className="grid w-full gap-3 sm:grid-cols-2">
        <CheckboxCard defaultChecked indicator="start" label="Spedizione assicurata" description="Rimborso completo se il pacco si perde" aside="+4 €" />
        <CheckboxCard indicator="start" label="Confezione regalo" description="Carta riciclata e biglietto scritto a mano" aside="+3 €" />
        <RadioCardGroup aria-label="Consegna" defaultValue="standard" className="sm:col-span-2 sm:grid-cols-2">
          <RadioCard value="standard" icon={<Package />} label="Standard" description="3–5 giorni lavorativi" aside="Gratis" />
          <RadioCard value="express" icon={<Truck />} label="Express" description="Domani entro le 13" aside="9,90 €" />
        </RadioCardGroup>
      </Row>
      <Row label="switch · size">
        {(["sm", "md", "lg"] as const).map((size) => (
          <Label key={size}>
            <Switch size={size} defaultChecked={size !== "sm"} />
            {size}
          </Label>
        ))}
      </Row>
      <Row label="separator · label" className="flex max-w-sm flex-col gap-3">
        <Separator label="oppure" />
        <Separator label="Ieri" />
      </Row>
    </Block>
  );
}

const badgeTones = [
  { variant: "info", label: "Info" },
  { variant: "success", label: "Successo" },
  { variant: "warning", label: "Avviso" },
  { variant: "danger", label: "Errore" },
] as const;

const avatarSizes: Array<AvatarSize> = ["xs", "sm", "md", "lg", "xl", "2xl"];
const team = ["GR", "ML", "AB", "SC", "LT", "FD", "EP", "MC", "RB"];

export function DataVariants() {
  return (
    <Block title="Tutte le varianti">
      <Row label="badge · appearance" className="flex flex-col gap-2">
        {(["soft", "solid", "outline"] as const).map((appearance) => (
          <div key={appearance} className="flex flex-wrap items-center gap-2">
            <span className="w-14 font-mono text-caption text-muted-foreground">{appearance}</span>
            {badgeTones.map((tone) => (
              <Badge key={tone.variant} variant={tone.variant} appearance={appearance} dot>
                {tone.label}
              </Badge>
            ))}
          </div>
        ))}
      </Row>
      <Row label="badge · size · shape">
        <Badge size="sm">sm</Badge>
        <Badge>md</Badge>
        <Badge size="lg">lg</Badge>
        <Badge shape="square" variant="primary">
          Nuovo
        </Badge>
        <Badge shape="square" variant="secondary">
          v2.4.0
        </Badge>
        <Badge size="lg" variant="success" appearance="solid">
          <Check />
          Verificato
        </Badge>
      </Row>
      <Row label="avatar · size">
        {avatarSizes.map((size) => (
          <Avatar key={size} size={size}>
            <AvatarFallback>GR</AvatarFallback>
          </Avatar>
        ))}
      </Row>
      <Row label="avatar · square · max">
        {(["md", "lg", "xl"] as const).map((size) => (
          <Avatar key={size} size={size} shape="square">
            <AvatarFallback className="bg-fenix-purple-4 text-fenix-purple-11">FX</AvatarFallback>
          </Avatar>
        ))}
        <AvatarGroup max={4}>
          {team.map((person) => (
            <Avatar key={person}>
              <AvatarFallback>{person}</AvatarFallback>
            </Avatar>
          ))}
        </AvatarGroup>
      </Row>
      <Row label="card · variant" className="grid w-full gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {(
          [
            { variant: "default", title: "Predefinita", text: "Bordo e ombra leggera" },
            { variant: "outline", title: "Contorno", text: "Solo bordo, per le liste" },
            { variant: "elevated", title: "Rialzata", text: "Ombra ampia, senza bordo" },
            { variant: "dashed", title: "Tratteggiata", text: "Per aree vuote o da riempire" },
          ] as const
        ).map((item) => (
          <Card key={item.variant} variant={item.variant} className="gap-2 py-4">
            <CardHeader className="px-4">
              <CardTitle className="text-body font-medium">{item.title}</CardTitle>
              <CardDescription className="text-footnote">{item.text}</CardDescription>
            </CardHeader>
            <CardContent className="px-4">
              <code className="font-mono text-caption text-muted-foreground">variant=&quot;{item.variant}&quot;</code>
            </CardContent>
          </Card>
        ))}
      </Row>
      <Row label="tabs · variant" className="flex flex-col items-start gap-4">
        {(["segment", "line", "pill"] as const).map((variant) => (
          <Tabs key={variant} defaultValue="panoramica">
            <TabsList variant={variant} aria-label={`Schede ${variant}`}>
              <TabsTrigger value="panoramica">Panoramica</TabsTrigger>
              <TabsTrigger value="attivita">Attività</TabsTrigger>
              <TabsTrigger value="impostazioni">Impostazioni</TabsTrigger>
            </TabsList>
          </Tabs>
        ))}
      </Row>
      <Row label="tabs · size" className="flex flex-col items-start gap-4">
        {(["sm", "lg"] as const).map((size) => (
          <Tabs key={size} defaultValue="giorno">
            <TabsList size={size} aria-label={`Schede ${size}`}>
              <TabsTrigger value="giorno">Giorno</TabsTrigger>
              <TabsTrigger value="settimana">Settimana</TabsTrigger>
              <TabsTrigger value="mese">Mese</TabsTrigger>
            </TabsList>
          </Tabs>
        ))}
      </Row>
    </Block>
  );
}

const alertCopy: Record<AlertTone, { title: string; text: string }> = {
  neutral: { title: "Manutenzione programmata", text: "Domenica dalle 2 alle 4 il servizio sarà più lento." },
  info: { title: "Nuova versione disponibile", text: "Aggiorna per avere l'esportazione in PDF." },
  success: { title: "Pagamento ricevuto", text: "La fattura è nella tua email." },
  warning: { title: "Spazio quasi esaurito", text: "Hai usato il 92% dei 50 GB del piano." },
  danger: { title: "Carta rifiutata", text: "Aggiorna il metodo di pagamento entro 3 giorni." },
};

export function FeedbackVariants() {
  const [closed, setClosed] = useState(false);
  return (
    <Block title="Tutte le varianti">
      <Row label="alert · tone" className="grid w-full items-start gap-2 lg:grid-cols-2">
        {(Object.keys(alertCopy) as Array<AlertTone>).map((tone) => (
          <Alert key={tone} tone={tone}>
            <AlertTitle>{alertCopy[tone].title}</AlertTitle>
            <AlertDescription>{alertCopy[tone].text}</AlertDescription>
          </Alert>
        ))}
      </Row>
      <Row label="alert · appearance" className="grid w-full items-start gap-2 lg:grid-cols-2">
        <Alert tone="info" appearance="outline">
          <AlertTitle>Contorno</AlertTitle>
          <AlertDescription>Per avvisi dentro card e pannelli.</AlertDescription>
        </Alert>
        <Alert tone="danger" appearance="solid">
          <AlertTitle>Pieno</AlertTitle>
          <AlertDescription>Per ciò che blocca il lavoro.</AlertDescription>
        </Alert>
        <Alert tone="warning" appearance="outline">
          <AlertTitle>Il piano scade tra 5 giorni</AlertTitle>
          <AlertDescription>Rinnova per non perdere i progetti condivisi.</AlertDescription>
          <AlertActions>
            <Button size="sm" onClick={() => toast.success("Piano rinnovato")}>
              Rinnova
            </Button>
            <Button size="sm" variant="ghost">
              Più tardi
            </Button>
          </AlertActions>
        </Alert>
        {closed ? (
          <Button variant="outline" className="self-center justify-self-start" onClick={() => setClosed(false)}>
            Mostra di nuovo l&apos;avviso
          </Button>
        ) : (
          <Alert tone="success" appearance="solid" onClose={() => setClosed(true)}>
            <AlertTitle>Si può chiudere</AlertTitle>
            <AlertDescription>Con onClose compare la X.</AlertDescription>
          </Alert>
        )}
      </Row>
      <Row label="progress · size · tone" className="grid w-full max-w-md gap-4">
        <Progress value={32} size="sm" aria-label="Avanzamento piccolo">
          <ProgressLabel>sm</ProgressLabel>
          <ProgressValue />
        </Progress>
        <Progress value={58} tone="success" aria-label="Avanzamento medio">
          <ProgressLabel>md · success</ProgressLabel>
          <ProgressValue />
        </Progress>
        <Progress value={81} size="lg" tone="warning" aria-label="Avanzamento grande">
          <ProgressLabel>lg · warning</ProgressLabel>
          <ProgressValue />
        </Progress>
        <Progress value={96} tone="danger" aria-label="Spazio usato">
          <ProgressLabel>danger</ProgressLabel>
          <ProgressValue />
        </Progress>
      </Row>
      <Row label="spinner · variant" className="flex flex-wrap items-center gap-6 text-primary">
        {(["ring", "dots", "bars", "orbit", "pulse"] as const).map((variant) => (
          <span key={variant} className="flex flex-col items-center gap-2">
            <Spinner variant={variant} className="size-6" label={`Caricamento ${variant}`} />
            <span className="font-mono text-caption text-muted-foreground">{variant}</span>
          </span>
        ))}
      </Row>
      <Row label="progress ring">
        <ProgressRing value={24} size={48} thickness={5} label="Profilo completato" />
        <ProgressRing value={62} tone="success" label="Obiettivo mensile" />
        <ProgressRing value={88} tone="warning" size={80} thickness={8} label="Spazio usato" />
        <ProgressRing value={7} max={10} size={96} thickness={9} label="Lezioni completate">
          <span className="flex flex-col items-center leading-tight">
            <span className="text-title-sm">7/10</span>
            <span className="font-sans text-caption font-normal text-muted-foreground">lezioni</span>
          </span>
        </ProgressRing>
      </Row>
    </Block>
  );
}
