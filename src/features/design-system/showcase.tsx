"use client";

import { ArrowRight, Copy, FileSignature, Inbox, MoreHorizontal, Plus, Trash2 } from "lucide-react";
import { useState, type ReactNode } from "react";

import { LayeredGlass } from "@/components/motion/layered-glass";
import { Magnetic } from "@/components/motion/magnetic";
import { Badge, ConfidentialBadge, SimulatedBadge, StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardBody, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dropdown, DropdownItem, DropdownLabel, DropdownSeparator } from "@/components/ui/dropdown";
import { EmptyState } from "@/components/ui/empty-state";
import { Field, Input, Textarea } from "@/components/ui/field";
import { GlassPanel } from "@/components/ui/glass";
import { LoadingState, SkeletonRows } from "@/components/ui/loading";
import { Modal } from "@/components/ui/modal";
import { Breadcrumbs } from "@/components/ui/navigation";
import { Select } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs } from "@/components/ui/tabs";
import { useToast } from "@/components/ui/toast";
import { Tooltip } from "@/components/ui/tooltip";
import { Display, Eyebrow, Heading, Mono, Text } from "@/components/ui/typography";
import { brand } from "@/lib/tokens";

/* All example data on this page is illustrative and labelled as such. */

const palette = [
  { name: "Warm white", hex: brand.warmWhite, token: "warm-white / canvas", use: "Primary background", dark: false },
  {
    name: "Burnt terracotta",
    hex: brand.terracotta,
    token: "terracotta / highlight",
    use: "Primary actions and highlights",
    dark: true,
  },
  {
    name: "Dusty peach",
    hex: brand.peach,
    token: "peach / accent-soft",
    use: "Subtle secondary surfaces",
    dark: false,
  },
  { name: "Sand", hex: brand.sand, token: "sand / muted", use: "Cards, borders, section backgrounds", dark: false },
  { name: "Graphite", hex: brand.graphite, token: "graphite / ink", use: "Typography and strong surfaces", dark: true },
];

const sampleRows = [
  { id: "DR-0142", counterparty: "Northwind Compute", stage: "Negotiating", status: "processing" as const, events: 6 },
  {
    id: "DR-0139",
    counterparty: "Helio API Credits",
    stage: "Awaiting approval",
    status: "pending" as const,
    events: 11,
  },
  { id: "DR-0131", counterparty: "Atlas GPU Cloud", stage: "Settled", status: "completed" as const, events: 18 },
  { id: "DR-0127", counterparty: "Kestrel Data", stage: "Mandate mismatch", status: "failed" as const, events: 4 },
];

export function DesignSystemShowcase() {
  return (
    <div className="pt-16">
      <header className="container-content flex flex-col gap-6 border-b border-line py-20">
        <Eyebrow withRule>Phase 01 · Foundation</Eyebrow>
        <Display size="xl" className="max-w-4xl">
          The Vouch design system
        </Display>
        <Text size="lede" tone="muted" className="max-w-2xl">
          Tokens, type and components shared by the website and the application. Every example on this page uses
          illustrative data.
        </Text>
      </header>

      <div className="container-content flex flex-col gap-24 py-20">
        <ColourSection />
        <TypeSection />
        <GlassSection />
        <ButtonsSection />
        <FormsSection />
        <FeedbackSection />
        <DataSection />
        <OverlaysSection />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="grid gap-8 lg:grid-cols-[14rem_1fr] lg:gap-16">
      <div className="flex flex-col gap-2 lg:sticky lg:top-24 lg:self-start">
        <Heading id={id} size="lg">
          {title}
        </Heading>
        {intro && (
          <Text size="sm" tone="muted">
            {intro}
          </Text>
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-10">{children}</div>
    </section>
  );
}

function Specimen({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <p className="eyebrow text-ink-subtle">{label}</p>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */

function ColourSection() {
  return (
    <Section
      id="colour"
      title="Colour"
      intro="Five fixed brand colours. Tints are mixes of these five, never new hues."
    >
      <div className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-5">
        {palette.map((c) => (
          <div key={c.hex} className="flex flex-col bg-surface">
            <div
              className="flex h-36 items-end p-4"
              style={{ backgroundColor: c.hex, color: c.dark ? brand.warmWhite : brand.graphite }}
            >
              <Mono className="text-current">{c.hex}</Mono>
            </div>
            <div className="flex flex-col gap-1 p-4">
              <p className="text-sm font-semibold">{c.name}</p>
              <p className="text-xs text-ink-muted">{c.use}</p>
              <Mono className="mt-2 text-xs text-ink-subtle">{c.token}</Mono>
            </div>
          </div>
        ))}
      </div>
      <Card surface="muted" padding="md">
        <CardTitle>Accessible action colour</CardTitle>
        <CardDescription className="mt-1">
          Exact terracotta measures 3.9:1 on warm white: right for large type, icons, rules and highlights. Small text
          and filled buttons use <Mono>action</Mono>, the same hue deepened with graphite, which reaches WCAG AA.
        </CardDescription>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <span className="rounded-sm bg-highlight px-3 py-1.5 text-lg font-semibold text-warm-white">
            Highlight · large
          </span>
          <span className="rounded-sm bg-action px-3 py-1.5 text-sm text-action-fg">Action · small text</span>
        </div>
      </Card>
    </Section>
  );
}

function TypeSection() {
  return (
    <Section
      id="type"
      title="Typography"
      intro="Newsreader for editorial display. Hanken Grotesk for interface and body. Geist Mono for hashes and code."
    >
      <Specimen label="Display 2XL · Newsreader">
        <Display size="2xl">Deals built on certainty.</Display>
      </Specimen>
      <Specimen label="Display XL / LG / MD">
        <div className="flex flex-col gap-4">
          <Display as="p" size="xl">
            You shouldn&apos;t have to reveal your hand.
          </Display>
          <Display as="p" size="lg">
            Trust without total transparency.
          </Display>
          <Display as="p" size="md" className="italic">
            The invisible deal.
          </Display>
        </div>
      </Specimen>
      <Specimen label="Lede · body · interface">
        <div className="flex max-w-2xl flex-col gap-4">
          <Text size="lede">
            Each owner signs a mandate that caps what their agent can do. The agents then trade offers in a private deal
            room.
          </Text>
          <Text tone="muted">
            Body copy sits at 16px with a 1.6 line height. Interface text uses 14px for density in tables and forms,
            with 12px reserved for metadata.
          </Text>
          <div className="flex flex-wrap items-baseline gap-6">
            <Heading size="xl" as="p">
              Heading XL
            </Heading>
            <Heading size="lg" as="p">
              Heading LG
            </Heading>
            <Heading size="md" as="p">
              Heading MD
            </Heading>
            <Heading size="sm" as="p">
              Heading SM
            </Heading>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Eyebrow>Eyebrow label</Eyebrow>
            <Mono>0x9f3a…c21e</Mono>
          </div>
        </div>
      </Specimen>
    </Section>
  );
}

function GlassSection() {
  return (
    <Section
      id="glass"
      title="Glass materials"
      intro="Four materials, each shown over a background worth seeing through. Use sparingly: backdrop blur is expensive."
    >
      <div className="relative overflow-hidden rounded-lg bg-sand p-6 sm:p-10">
        {/* Background content the glass refracts: architectural rules and a terracotta connection. */}
        <div aria-hidden className="absolute inset-0 bg-blueprint" />
        <div aria-hidden className="absolute top-1/2 right-0 left-0 h-px bg-highlight" />
        <div aria-hidden className="absolute top-[18%] left-[8%] size-40 rounded-full bg-peach" />
        <div aria-hidden className="absolute right-[10%] bottom-[12%] size-56 rounded-full bg-terracotta/70" />
        <div aria-hidden className="absolute top-[10%] right-[30%] h-48 w-24 bg-graphite" />

        <div className="relative grid gap-6 sm:grid-cols-2">
          <GlassPanel material="frosted" className="p-5">
            <p className="eyebrow text-ink-muted">Frosted</p>
            <p className="mt-2 text-sm">Blur, warm translucency, fine border. For panels over moving content.</p>
          </GlassPanel>
          <GlassPanel material="clear" className="p-5">
            <p className="eyebrow text-ink">Clear optical</p>
            <p className="mt-2 text-sm">Edge reflections and refraction. For architectural structures.</p>
          </GlassPanel>
          <GlassPanel material="tinted" className="p-5">
            <p className="eyebrow text-ink">Tinted</p>
            <p className="mt-2 text-sm">Dusty peach with a terracotta reflection. For confidential overlays.</p>
          </GlassPanel>
          <GlassPanel material="frosted-lite" className="p-5">
            <p className="eyebrow text-ink-muted">Frosted lite</p>
            <p className="mt-2 text-sm">No backdrop filter. Mobile and dense-UI fallback.</p>
          </GlassPanel>
        </div>
      </div>

      <Specimen label="Layered glass · move the pointer across it (desktop)">
        <div className="relative overflow-hidden rounded-lg bg-sand">
          <div aria-hidden className="absolute inset-0 bg-blueprint" />
          <div aria-hidden className="absolute top-1/2 left-[8%] h-px w-[84%] bg-highlight" />
          <LayeredGlass
            label="Three translucent planes at different depths representing private mandate information"
            className="h-80"
            planes={[
              { depth: 0.1, className: "top-[14%] left-[10%] h-[58%] w-[38%]" },
              {
                depth: 0.5,
                className: "top-[26%] left-[30%] h-[52%] w-[36%] bg-peach/30 p-4",
                children: <p className="eyebrow text-ink-muted">Mandate</p>,
              },
              {
                depth: 1,
                className: "top-[40%] right-[10%] h-[42%] w-[34%] p-4",
                children: (
                  <div className="flex flex-col gap-2">
                    <ConfidentialBadge />
                    <p className="text-xs text-ink-muted">Limits stay with their owner.</p>
                  </div>
                ),
              },
            ]}
          />
        </div>
      </Specimen>
    </Section>
  );
}

function ButtonsSection() {
  const [loading, setLoading] = useState(false);
  return (
    <Section
      id="buttons"
      title="Buttons"
      intro="One primary action per view. Magnetic movement is reserved for marketing CTAs."
    >
      <Specimen label="Variants">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
          <Button variant="danger">
            <Trash2 aria-hidden />
            Revoke
          </Button>
        </div>
      </Specimen>
      <Specimen label="Sizes and states">
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">
            Large
            <ArrowRight aria-hidden />
          </Button>
          <Tooltip content="Icon buttons always carry an accessible label">
            <Button size="icon" variant="outline" aria-label="Add">
              <Plus />
            </Button>
          </Tooltip>
          <Button disabled>Disabled</Button>
          <Button
            loading={loading}
            onClick={() => {
              setLoading(true);
              window.setTimeout(() => setLoading(false), 1600);
            }}
          >
            {loading ? "Saving" : "Click to load"}
          </Button>
        </div>
      </Specimen>
      <Specimen label="Magnetic (marketing CTA)">
        <div className="flex flex-wrap gap-4 py-4">
          <Magnetic>
            <Button size="lg">
              Explore Vouch
              <ArrowRight aria-hidden />
            </Button>
          </Magnetic>
          <Magnetic>
            <Button size="lg" variant="outline">
              Read the protocol
            </Button>
          </Magnetic>
        </div>
      </Specimen>
    </Section>
  );
}

function FormsSection() {
  const [value, setValue] = useState("");
  const error = value !== "" && !/^\d+$/.test(value) ? "Enter a whole number." : undefined;
  return (
    <Section
      id="forms"
      title="Inputs and selects"
      intro="Labels, hints and errors are wired to the control for screen readers."
    >
      <div className="grid max-w-2xl gap-6 sm:grid-cols-2">
        <Field label="Deal reference" hint="Shown to both parties.">
          <Input placeholder="e.g. GPU capacity Q3" />
        </Field>
        <Field label="Spending limit (USDC)" required error={error} hint="Whole numbers only.">
          <Input inputMode="numeric" value={value} onChange={(e) => setValue(e.target.value)} placeholder="25000" />
        </Field>
        <Field label="Asset">
          <Select
            options={[
              { value: "compute", label: "Compute capacity" },
              { value: "api", label: "API credits" },
              { value: "data", label: "Data licence", disabled: true },
            ]}
          />
        </Field>
        <Field label="Disabled">
          <Input disabled value="Locked by mandate" readOnly />
        </Field>
        <Field label="Notes for your agent" className="sm:col-span-2">
          <Textarea placeholder="Private to your organisation." />
        </Field>
      </div>
    </Section>
  );
}

function FeedbackSection() {
  return (
    <Section
      id="feedback"
      title="Badges and states"
      intro="State is never colour alone: every status pairs an icon with a label."
    >
      <Specimen label="Status">
        <div className="flex flex-wrap gap-2">
          <StatusBadge status="draft" />
          <StatusBadge status="pending" />
          <StatusBadge status="processing" />
          <StatusBadge status="completed" />
          <StatusBadge status="failed" />
        </div>
      </Specimen>
      <Specimen label="Labels">
        <div className="flex flex-wrap gap-2">
          <Badge>Neutral</Badge>
          <Badge tone="outline">Outline</Badge>
          <Badge tone="accent">Accent</Badge>
          <SimulatedBadge />
          <SimulatedBadge label="Sample data" />
          <ConfidentialBadge />
        </div>
      </Specimen>
      <div className="grid gap-6 md:grid-cols-2">
        <Specimen label="Empty state">
          <EmptyState
            icon={<Inbox />}
            title="No deal rooms yet"
            description="When one of your agents opens a negotiation, it appears here."
            action={<Button size="sm">Create mandate</Button>}
          />
        </Specimen>
        <Specimen label="Loading">
          <Card padding="md" className="gap-4">
            <SkeletonRows rows={3} />
            <LoadingState label="Fetching deal rooms" className="py-4" />
          </Card>
        </Specimen>
      </div>
    </Section>
  );
}

function DataSection() {
  return (
    <Section id="data" title="Cards, tabs and tables">
      <div className="grid gap-4 md:grid-cols-3">
        <Card surface="plain" interactive>
          <CardHeader>
            <CardTitle>Plain card</CardTitle>
            <FileSignature className="size-4 text-ink-muted" aria-hidden />
          </CardHeader>
          <CardBody>
            <CardDescription>Warm white with a hairline. Lifts subtly on hover when interactive.</CardDescription>
          </CardBody>
        </Card>
        <Card surface="muted">
          <CardTitle>Sand card</CardTitle>
          <CardBody>
            <CardDescription>Default supporting surface on warm white.</CardDescription>
          </CardBody>
        </Card>
        <Card surface="inverse">
          <CardTitle>Graphite card</CardTitle>
          <CardBody>
            <p className="text-sm text-ink-inverse/70">Reserve for emphasis.</p>
          </CardBody>
          <CardFooter className="border-ink-inverse/15">
            <span className="tabular font-display text-3xl">18</span>
            <span className="text-xs text-ink-inverse/60">sample events</span>
          </CardFooter>
        </Card>
      </div>

      <Tabs
        label="Deal room filters"
        items={[
          { value: "all", label: "All", count: 4, content: <SampleTable /> },
          {
            value: "active",
            label: "Active",
            count: 2,
            content: <SampleTable filter={(r) => r.status === "processing" || r.status === "pending"} />,
          },
          {
            value: "archived",
            label: "Archived",
            count: 0,
            content: (
              <EmptyState
                icon={<Inbox />}
                title="Nothing archived"
                description="Settled deals move here after 90 days."
              />
            ),
          },
        ]}
      />
    </Section>
  );
}

function SampleTable({ filter }: { filter?: (r: (typeof sampleRows)[number]) => boolean }) {
  const rows = filter ? sampleRows.filter(filter) : sampleRows;
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <Breadcrumbs items={[{ label: "App", href: "/app" }, { label: "Deal Rooms" }]} />
        <SimulatedBadge label="Sample data" />
      </div>
      <Table caption="Sample deal rooms">
        <TableHead>
          <TableRow>
            <TableHeader>Deal</TableHeader>
            <TableHeader>Counterparty</TableHeader>
            <TableHeader>Stage</TableHeader>
            <TableHeader>Status</TableHeader>
            <TableHeader align="right">Events</TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.id}>
              <TableCell>
                <Mono>{r.id}</Mono>
              </TableCell>
              <TableCell>{r.counterparty}</TableCell>
              <TableCell className="text-ink-muted">{r.stage}</TableCell>
              <TableCell>
                <StatusBadge status={r.status} />
              </TableCell>
              <TableCell numeric>{r.events}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

function OverlaysSection() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  return (
    <Section id="overlays" title="Overlays" intro="Modal, dropdown, tooltip and toast. All keyboard accessible.">
      <div className="flex flex-wrap items-center gap-3">
        <Modal
          open={open}
          onOpenChange={setOpen}
          trigger={<Button variant="outline">Open modal</Button>}
          title="Revoke mandate?"
          description="This is a demonstration. Nothing will be revoked."
          footer={
            <>
              <Button variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button
                variant="danger"
                onClick={() => {
                  setOpen(false);
                  toast({ title: "Demo only", description: "No mandate was changed.", tone: "info" });
                }}
              >
                Revoke (demo)
              </Button>
            </>
          }
        >
          <p className="text-ink-muted">
            The agent will stop being able to act under this mandate. Open deal rooms that depend on it are paused.
          </p>
        </Modal>

        <Dropdown
          trigger={
            <Button variant="outline" size="icon" aria-label="Deal actions">
              <MoreHorizontal />
            </Button>
          }
        >
          <DropdownLabel>Deal DR-0142</DropdownLabel>
          <DropdownItem
            icon={<Copy />}
            onSelect={() => {
              navigator.clipboard
                .writeText("DR-0142")
                .then(() => toast({ title: "Copied deal reference", tone: "success" }))
                .catch(() =>
                  toast({ title: "Couldn't copy", description: "Clipboard access was blocked.", tone: "error" }),
                );
            }}
          >
            Copy reference
          </DropdownItem>
          <DropdownSeparator />
          <DropdownItem
            icon={<Trash2 />}
            destructive
            onSelect={() => toast({ title: "Demo only", description: "Nothing was archived.", tone: "info" })}
          >
            Archive (demo)
          </DropdownItem>
        </Dropdown>

        <Tooltip content="Only a hash of the agreement is recorded on-chain">
          <Button variant="ghost">Hover or focus me</Button>
        </Tooltip>

        <Button
          variant="secondary"
          onClick={() => toast({ title: "Something went wrong", description: "Example error toast.", tone: "error" })}
        >
          Show error toast
        </Button>
      </div>
    </Section>
  );
}
