import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, HeartHandshake, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  discordUrl,
  faqs,
  features,
  plan,
  purchaseNotice,
  steps,
  trust,
} from "@/lib/site-content";

const title = "HushHook — Legit and movement internal for CS2";
const description =
  "HushHook is a legit and movement internal for Counter-Strike 2: movement, aimbot, seeded trigger, world modulations, skinchanger and a Lua API. $10 per month.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function SectionLabel({ children }: { children: string }) {
  return <p className="text-sm font-medium text-primary">{children}</p>;
}

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
    </svg>
  );
}

function Index() {
  return (
    <main>
      <section className="mx-auto max-w-5xl px-5 pt-20 pb-20 sm:px-6 sm:pt-32 sm:pb-28">
        <SectionLabel>Counter-Strike 2 internal</SectionLabel>
        <h1 className="mt-4 max-w-3xl text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-6xl">
          Legit and movement, done properly.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          HushHook is a legit and movement internal for CS2 with aimbot, seeded trigger, world
          modulations, skinchanger and a Lua API. One membership, {plan.price} a month.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" className="h-11 px-6 text-sm shadow-none">
            <Link to="/" hash="pricing">
              Get HushHook
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="h-11 px-6 text-sm shadow-none">
            <Link to="/" hash="features">
              See features
            </Link>
          </Button>
        </div>
      </section>

      <section id="features" className="scroll-mt-16 border-t border-border">
        <div className="mx-auto max-w-5xl px-5 py-20 sm:px-6 sm:py-24">
          <SectionLabel>Features</SectionLabel>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            What's inside
          </h2>
          <dl className="mt-10 grid gap-x-12 sm:grid-cols-2">
            {features.map((f) => (
              <div
                key={f.title}
                className="group border-t border-border py-6 transition-colors hover:border-primary/50"
              >
                <dt className="flex items-center justify-between gap-3">
                  <span className="min-w-0 text-base font-medium transition-colors group-hover:text-primary">
                    {f.title}
                  </span>
                  <span className="shrink-0 rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground">
                    {f.tag}
                  </span>
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="pricing" className="scroll-mt-16 border-t border-border">
        <div className="mx-auto max-w-5xl px-5 py-20 sm:px-6 sm:py-24">
          <SectionLabel>Pricing</SectionLabel>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            One membership
          </h2>
          <div className="mt-10 grid gap-8 rounded-lg border border-border bg-card p-6 sm:grid-cols-2 sm:p-10">
            <div className="flex flex-col">
              <p className="text-sm text-muted-foreground">{plan.name}</p>
              <p className="mt-3 flex items-baseline gap-2">
                <span className="text-5xl font-semibold tracking-tight">{plan.price}</span>
                <span className="text-sm text-muted-foreground">{plan.period}</span>
              </p>
              <p className="mt-3 text-sm text-muted-foreground">{plan.note}</p>
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    size="lg"
                    className="mt-8 h-11 w-full shadow-none sm:mt-auto sm:w-fit sm:px-8"
                  >
                    Buy membership
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-[calc(100vw-2rem)] rounded-lg sm:max-w-md">
                  <DialogHeader className="text-left">
                    <span className="mb-2 inline-flex size-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <DiscordIcon className="size-5" />
                    </span>
                    <DialogTitle>{purchaseNotice.title}</DialogTitle>
                    <DialogDescription className="leading-relaxed">
                      {purchaseNotice.text}
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter className="gap-2">
                    <DialogClose asChild>
                      <Button variant="outline" className="shadow-none">
                        Cancel
                      </Button>
                    </DialogClose>
                    <Button asChild className="shadow-none">
                      <a href={discordUrl} target="_blank" rel="noreferrer">
                        {purchaseNotice.action}
                      </a>
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
            <ul className="space-y-3 text-sm sm:border-l sm:border-border sm:pl-10">
              {plan.perks.map((perk) => (
                <li key={perk} className="flex items-center gap-3">
                  <Check className="size-4 shrink-0 text-primary" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-16 border-t border-border">
        <div className="mx-auto max-w-5xl px-5 py-20 sm:px-6 sm:py-24">
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Questions</h2>
          <Accordion type="single" collapsible className="mt-6 max-w-2xl">
            {faqs.map((item) => (
              <AccordionItem key={item.q} value={item.q}>
                <AccordionTrigger className="text-left text-base">{item.q}</AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-16 border-t border-border">
        <div className="mx-auto max-w-5xl px-5 py-20 sm:px-6 sm:py-24">
          <SectionLabel>Why HushHook</SectionLabel>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Built on trust
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {trust.map((card, i) => {
              const Icon = i === 0 ? ShieldCheck : HeartHandshake;
              return (
                <div
                  key={card.title}
                  className="rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary/40 sm:p-8"
                >
                  <Icon className="size-5 text-primary" />
                  <h3 className="mt-4 text-lg font-medium">{card.title}</h3>
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                    {card.points.map((point) => (
                      <li key={point} className="flex items-center gap-3">
                        <Check className="size-4 shrink-0 text-primary" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <ol className="mt-4 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step} className="flex items-center gap-4 bg-card px-6 py-5">
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-border text-sm font-medium text-primary">
                  {i + 1}
                </span>
                <span className="text-sm font-medium">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="discord" className="scroll-mt-16 border-t border-border">
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-6 sm:py-20">
          <div className="flex flex-col gap-6 rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary/40 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div className="flex min-w-0 items-start gap-4">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                <DiscordIcon className="size-6" />
              </span>
              <div className="min-w-0">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  Join Our Discord
                </h2>
                <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted-foreground">
                  Updates, configs, Lua scripts and support — talk to the team and other members.
                </p>
              </div>
            </div>
            {discordUrl ? (
              <Button asChild size="lg" className="h-11 w-full px-6 shadow-none sm:w-auto">
                <a href={discordUrl} target="_blank" rel="noreferrer">
                  <DiscordIcon />
                  Join Discord
                </a>
              </Button>
            ) : (
              <Button
                size="lg"
                className="h-11 w-full px-6 shadow-none sm:w-auto"
                onClick={() => toast("Discord link coming soon")}
              >
                <DiscordIcon />
                Join Discord
              </Button>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
