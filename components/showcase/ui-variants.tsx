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
  const [period, setPeriod] = useState("month");
  return (
    <Block title="Every variant">
      <Row label="button · variant">
        <Button>Primary</Button>
        <Button variant="soft">Soft</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="destructive-soft">Destructive soft</Button>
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
        <Button shape="pill">Get started</Button>
        <Button shape="pill" variant="soft">
          <Sparkles />
          Try the AI
        </Button>
        <Button shape="pill" variant="outline">
          Learn more
          <ArrowRight />
        </Button>
        <Button shape="pill" size="icon" aria-label="Add">
          <Plus />
        </Button>
      </Row>
      <Row label="button · icons">
        <Button>
          <Download />
          Download
        </Button>
        <Button variant="outline">
          Continue
          <ArrowRight />
        </Button>
        <Button variant="destructive-soft">
          <Trash2 />
          Delete
        </Button>
        <Button size="icon-xs" variant="outline" aria-label="Copy">
          <Copy />
        </Button>
        <Button size="icon-sm" variant="soft" aria-label="Send">
          <Mail />
        </Button>
        <Button size="icon-lg" aria-label="Launch">
          <Rocket />
        </Button>
      </Row>
      <Row label="button · block" className="flex max-w-sm flex-col gap-2">
        <Button block size="lg">
          Create account
        </Button>
        <Separator label="or" />
        <Button block size="lg" variant="outline">
          <Globe />
          Continue in the browser
        </Button>
      </Row>
      <Row label="segmented · size">
        {(["sm", "md", "lg"] as const).map((size) => (
          <SegmentedControl key={size} aria-label={`Period ${size}`} size={size} value={period} onValueChange={setPeriod}>
            <SegmentedControlItem value="day">Day</SegmentedControlItem>
            <SegmentedControlItem value="month">Month</SegmentedControlItem>
            <SegmentedControlItem value="year">Year</SegmentedControlItem>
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
        <InputGroupButton aria-label={visible ? "Hide password" : "Show password"} aria-pressed={visible} onClick={() => setVisible((current) => !current)}>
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
      <InputGroupInput readOnly defaultValue="fx_live_3f9a…c21" aria-label="API key" className="font-mono text-footnote" />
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
          {copied ? "Copied" : "Copy"}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}

const plans = [
  { value: "base", label: "Base", description: "For getting started, up to 3 projects", aside: "$0", icon: <Zap /> },
  { value: "pro", label: "Pro", description: "Unlimited projects and analytics", aside: "$19", icon: <Rocket /> },
  { value: "team", label: "Team", description: "Roles, SSO and consolidated billing", aside: "$49", icon: <Users /> },
];

export function FormVariants() {
  const [plan, setPlan] = useState("pro");
  return (
    <Block title="Every variant">
      <Row label="input · size" className="grid max-w-md gap-2">
        <Input size="sm" placeholder="Small · sm" aria-label="Small field" />
        <Input placeholder="Medium · md" aria-label="Medium field" />
        <Input size="lg" placeholder="Large · lg" aria-label="Large field" />
      </Row>
      <Row label="input · state" className="grid max-w-md gap-2">
        <Input appearance="filled" placeholder="Filled" aria-label="Filled field" />
        <Input disabled placeholder="Disabled" aria-label="Disabled field" />
        <Input aria-invalid defaultValue="name@" aria-label="Field with error" />
      </Row>
      <Row label="input group" className="grid gap-2 sm:grid-cols-2">
        <InputGroup>
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
          <InputGroupInput placeholder="Search the workspace" aria-label="Search the workspace" />
          <InputGroupAddon align="end" className="pr-2">
            <Kbd>⌘K</Kbd>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupAddon variant="text">https://</InputGroupAddon>
          <InputGroupInput placeholder="your-store" aria-label="Store address" />
          <InputGroupAddon variant="text" align="end">
            .fenix.shop
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupAddon>$</InputGroupAddon>
          <InputGroupInput inputMode="decimal" defaultValue="1,250.00" aria-label="Amount" className="tabular-nums" />
          <InputGroupAddon variant="text" align="end">
            USD
          </InputGroupAddon>
        </InputGroup>
        <InputGroup appearance="filled">
          <InputGroupAddon>
            <Mail />
          </InputGroupAddon>
          <InputGroupInput type="email" placeholder="name@company.com" aria-label="Email" />
          <InputGroupAddon align="end">
            <Spinner className="text-muted-foreground" label="Verifying" />
          </InputGroupAddon>
        </InputGroup>
        <PasswordField />
        <CopyField />
      </Row>
      <Row label="choice card · radio">
        <RadioCardGroup aria-label="Plan" value={plan} onValueChange={(value) => setPlan(String(value))} className="w-full sm:grid-cols-3">
          {plans.map((item) => (
            <RadioCard key={item.value} value={item.value} label={item.label} description={item.description} aside={item.aside} icon={item.icon} indicator="none" />
          ))}
        </RadioCardGroup>
      </Row>
      <Row label="choice card · checkbox" className="grid w-full gap-3 sm:grid-cols-2">
        <CheckboxCard defaultChecked indicator="start" label="Insured shipping" description="Full refund if the package is lost" aside="+$4" />
        <CheckboxCard indicator="start" label="Gift wrap" description="Recycled paper and a handwritten note" aside="+$3" />
        <RadioCardGroup aria-label="Delivery" defaultValue="standard" className="sm:col-span-2 sm:grid-cols-2">
          <RadioCard value="standard" icon={<Package />} label="Standard" description="3–5 business days" aside="Free" />
          <RadioCard value="express" icon={<Truck />} label="Express" description="Tomorrow by 1 PM" aside="$9.90" />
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
        <Separator label="or" />
        <Separator label="Yesterday" />
      </Row>
    </Block>
  );
}

const badgeTones = [
  { variant: "info", label: "Info" },
  { variant: "success", label: "Success" },
  { variant: "warning", label: "Warning" },
  { variant: "danger", label: "Error" },
] as const;

const avatarSizes: Array<AvatarSize> = ["xs", "sm", "md", "lg", "xl", "2xl"];
const team = ["GR", "ML", "AB", "SC", "LT", "FD", "EP", "MC", "RB"];

export function DataVariants() {
  return (
    <Block title="Every variant">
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
          New
        </Badge>
        <Badge shape="square" variant="secondary">
          v2.4.0
        </Badge>
        <Badge size="lg" variant="success" appearance="solid">
          <Check />
          Verified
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
            { variant: "default", title: "Default", text: "Border and a light shadow" },
            { variant: "outline", title: "Outline", text: "Border only, for lists" },
            { variant: "elevated", title: "Elevated", text: "Wide shadow, no border" },
            { variant: "dashed", title: "Dashed", text: "For empty areas or drop zones" },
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
          <Tabs key={variant} defaultValue="overview">
            <TabsList variant={variant} aria-label={`Tabs ${variant}`}>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
          </Tabs>
        ))}
      </Row>
      <Row label="tabs · size" className="flex flex-col items-start gap-4">
        {(["sm", "lg"] as const).map((size) => (
          <Tabs key={size} defaultValue="day">
            <TabsList size={size} aria-label={`Tabs ${size}`}>
              <TabsTrigger value="day">Day</TabsTrigger>
              <TabsTrigger value="week">Week</TabsTrigger>
              <TabsTrigger value="month">Month</TabsTrigger>
            </TabsList>
          </Tabs>
        ))}
      </Row>
    </Block>
  );
}

const alertCopy: Record<AlertTone, { title: string; text: string }> = {
  neutral: { title: "Scheduled maintenance", text: "On Sunday from 2 to 4 AM the service will be slower." },
  info: { title: "New version available", text: "Update to get PDF export." },
  success: { title: "Payment received", text: "The invoice is in your inbox." },
  warning: { title: "Storage almost full", text: "You have used 92% of your plan's 50 GB." },
  danger: { title: "Card declined", text: "Update your payment method within 3 days." },
};

export function FeedbackVariants() {
  const [closed, setClosed] = useState(false);
  return (
    <Block title="Every variant">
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
          <AlertTitle>Outline</AlertTitle>
          <AlertDescription>For notices inside cards and panels.</AlertDescription>
        </Alert>
        <Alert tone="danger" appearance="solid">
          <AlertTitle>Solid</AlertTitle>
          <AlertDescription>For anything that blocks work.</AlertDescription>
        </Alert>
        <Alert tone="warning" appearance="outline">
          <AlertTitle>Your plan expires in 5 days</AlertTitle>
          <AlertDescription>Renew to keep your shared projects.</AlertDescription>
          <AlertActions>
            <Button size="sm" onClick={() => toast.success("Plan renewed")}>
              Renew
            </Button>
            <Button size="sm" variant="ghost">
              Later
            </Button>
          </AlertActions>
        </Alert>
        {closed ? (
          <Button variant="outline" className="self-center justify-self-start" onClick={() => setClosed(false)}>
            Show the alert again
          </Button>
        ) : (
          <Alert tone="success" appearance="solid" onClose={() => setClosed(true)}>
            <AlertTitle>Closable</AlertTitle>
            <AlertDescription>With onClose the X appears.</AlertDescription>
          </Alert>
        )}
      </Row>
      <Row label="progress · size · tone" className="grid w-full max-w-md gap-4">
        <Progress value={32} size="sm" aria-label="Small progress">
          <ProgressLabel>sm</ProgressLabel>
          <ProgressValue />
        </Progress>
        <Progress value={58} tone="success" aria-label="Medium progress">
          <ProgressLabel>md · success</ProgressLabel>
          <ProgressValue />
        </Progress>
        <Progress value={81} size="lg" tone="warning" aria-label="Large progress">
          <ProgressLabel>lg · warning</ProgressLabel>
          <ProgressValue />
        </Progress>
        <Progress value={96} tone="danger" aria-label="Storage used">
          <ProgressLabel>danger</ProgressLabel>
          <ProgressValue />
        </Progress>
      </Row>
      <Row label="spinner · variant" className="flex flex-wrap items-center gap-6 text-primary">
        {(["ring", "dots", "bars", "orbit", "pulse"] as const).map((variant) => (
          <span key={variant} className="flex flex-col items-center gap-2">
            <Spinner variant={variant} className="size-6" label={`Loading ${variant}`} />
            <span className="font-mono text-caption text-muted-foreground">{variant}</span>
          </span>
        ))}
      </Row>
      <Row label="progress ring">
        <ProgressRing value={24} size={48} thickness={5} label="Profile completed" />
        <ProgressRing value={62} tone="success" label="Monthly goal" />
        <ProgressRing value={88} tone="warning" size={80} thickness={8} label="Storage used" />
        <ProgressRing value={7} max={10} size={96} thickness={9} label="Lessons completed">
          <span className="flex flex-col items-center leading-tight">
            <span className="text-title-sm">7/10</span>
            <span className="font-sans text-caption font-normal text-muted-foreground">lessons</span>
          </span>
        </ProgressRing>
      </Row>
    </Block>
  );
}
