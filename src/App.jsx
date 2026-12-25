import { useEffect, useState } from "react"
import { Search } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import * as d from "@/data"

const nav = { concepts: "Concepts", why: "Why now", experiment: "Prompts", examples: "Examples", usecases: "Use cases", practice: "Practice", glossary: "Glossary", author: "Author" }

const index = {
  "Key concepts": d.principles.map((x) => [x.title, `${x.body} Example: ${x.example}`]),
  "Why now": d.whyNow.map((x) => [x.title, x.body]),
  "Real-world examples": [...d.failures, ...d.wins].map((x) => [x.title, `${x.lesson} ${x.fix ?? ""}`]),
  "Use cases": d.useCases.map((x) => [`${x.sector}: ${x.title}`, `${x.body} ${x.patterns.join(", ")}`]),
  Glossary: d.glossary.map((x) => [x.term, x.def]),
}

// Plain render helpers built only from shadcn/ui parts
const section = (id, title, children) => (
  <section id={id} className="mx-auto max-w-6xl scroll-mt-28 px-4 py-16">
    <h2 className="font-display mb-8 text-3xl font-bold md:text-4xl">{title}</h2>
    {children}
  </section>
)
const tile = (key, title, body, tag, extra) => (
  <Card key={key}>
    <CardHeader>
      {tag && <Badge variant="secondary">{tag}</Badge>}
      <CardTitle className="text-lg leading-snug">{title}</CardTitle>
    </CardHeader>
    <CardContent className="space-y-3 text-muted-foreground">
      <p>{body}</p>
      {extra && <p className="border-l-4 border-highlight pl-3 text-foreground">{extra}</p>}
    </CardContent>
  </Card>
)
const grid = "grid gap-4 md:grid-cols-2 lg:grid-cols-3"

export default function App() {
  const [open, setOpen] = useState(false)
  const [picked, setPicked] = useState(null)
  const [done, setDone] = useState([])

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o) }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <>
      <header className="sticky top-0 z-40 border-b bg-background/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2">
          <a href="#top" className="font-display font-bold">Architecture First</a>
          <Button variant="outline" onClick={() => setOpen(true)}><Search />Search <kbd className="text-xs text-muted-foreground">Ctrl K</kbd></Button>
        </div>
        <nav className="mx-auto flex max-w-6xl overflow-x-auto px-2 pb-1">
          {Object.entries(nav).map(([id, label]) => <Button key={id} variant="ghost" size="sm" asChild><a href={`#${id}`}>{label}</a></Button>)}
        </nav>
      </header>

      <main id="top">
        <div className="blueprint text-white">
          <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
            <h1 className="font-display max-w-4xl text-4xl font-bold leading-tight md:text-6xl">AI can write the code. You still have to design the system.</h1>
            <p className="mt-6 max-w-2xl text-lg">Code is getting cheaper to produce, but not cheaper to run. That makes <mark>boundaries</mark>, <mark>data ownership</mark>, <mark>contracts</mark> and <mark>blast radius</mark> matter more every time generation gets faster.</p>
            <p className="mt-8 max-w-2xl border-2 border-dashed border-white/60 p-5 text-xl font-semibold">{d.author.motto}</p>
          </div>
        </div>

        {section("concepts", "Six ideas to hold on to", <div className={grid}>{d.principles.map((p) => tile(p.id, p.title, p.body, null, p.example))}</div>)}
        {section("why", "Why it keeps getting more important", <div className={grid}>{d.whyNow.map((w) => tile(w.title, w.title, w.body))}</div>)}

        {section("experiment", "One chatbot, three prompts, three architectures",
          <Tabs defaultValue="a">
            <TabsList className="h-auto! flex-wrap">{d.experiment.map((x) => <TabsTrigger key={x.id} value={x.id}>{x.label}</TabsTrigger>)}</TabsList>
            {d.experiment.map((x) => (
              <TabsContent key={x.id} value={x.id}>
                <Card>
                  <CardContent className="space-y-4">
                    <p className="font-display text-4xl font-bold">{x.loc} lines, {x.files} files</p>
                    <Progress value={(x.loc / 827) * 100} aria-label="Relative code size" />
                    <div className="flex flex-wrap gap-2">{x.parts.map((p) => <Badge key={p} variant="outline">{p}</Badge>)}</div>
                    <p className="text-muted-foreground">Figures from one published experiment. The point: <mark>a prompt is an architecture decision</mark>.</p>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>)}

        {section("examples", "Real systems, real lessons",
          <Tabs defaultValue="failures">
            <TabsList><TabsTrigger value="failures">What went wrong</TabsTrigger><TabsTrigger value="wins">What works</TabsTrigger></TabsList>
            {["failures", "wins"].map((k) => (
              <TabsContent key={k} value={k} className={grid}>{d[k].map((f) => tile(f.id, f.title, f.lesson, f.tag, f.fix))}</TabsContent>
            ))}
          </Tabs>)}

        {section("usecases", "Use cases by industry",
          <Accordion type="single" collapsible>
            {d.useCases.map((u) => (
              <AccordionItem key={u.id} value={u.id}>
                <AccordionTrigger className="text-base">{u.sector}: {u.title}</AccordionTrigger>
                <AccordionContent className="space-y-3">
                  <p>{u.body}</p>
                  <div className="flex flex-wrap gap-2">{u.patterns.map((p) => <Badge key={p}>{p}</Badge>)}</div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>)}

        {section("practice", "Decide before you prompt", <>
          <Table>
            <TableHeader><TableRow><TableHead>Decision</TableHead><TableHead>Ask</TableHead><TableHead>Bad default to block</TableHead></TableRow></TableHeader>
            <TableBody>{d.decisions.map(([a, b, c]) => <TableRow key={a}><TableCell className="font-semibold">{a}</TableCell><TableCell>{b}</TableCell><TableCell>{c}</TableCell></TableRow>)}</TableBody>
          </Table>
          <Card className="mt-8">
            <CardHeader><CardTitle>Pre-prompt checklist: {done.length} of {d.checklist.length}</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {d.checklist.map((c) => (
                <label key={c} className="flex items-center gap-3">
                  <Checkbox checked={done.includes(c)} onCheckedChange={(v) => setDone((s) => (v ? [...s, c] : s.filter((x) => x !== c)))} />{c}
                </label>
              ))}
            </CardContent>
          </Card>
        </>)}

        {section("glossary", "Glossary",
          <Table>
            <TableBody>{[...d.glossary].sort((a, b) => a.term.localeCompare(b.term)).map((g) => (
              <TableRow key={g.term}><TableCell className="align-top font-semibold text-primary">{g.term}</TableCell><TableCell className="whitespace-normal">{g.def}</TableCell></TableRow>
            ))}</TableBody>
          </Table>)}

        {section("author", `About ${d.author.name}`,
          <Card>
            <CardHeader><div className="flex flex-wrap gap-2">{[...d.author.roles, d.author.location].map((r) => <Badge key={r} variant="secondary">{r}</Badge>)}</div></CardHeader>
            <CardContent className="grid gap-8 md:grid-cols-2">
              <div className="space-y-4">{[...d.author.bio, d.author.training].map((b) => <p key={b}>{b}</p>)}</div>
              <ul className="list-disc space-y-2 pl-5">{d.author.does.map((x) => <li key={x}>{x}</li>)}</ul>
            </CardContent>
          </Card>)}
      </main>

      <CommandDialog open={open} onOpenChange={setOpen} title="Search the site" description="Search concepts, examples, use cases and glossary">
        <CommandInput placeholder="Try agent, rollback or ledger" />
        <CommandList>
          <CommandEmpty>No matches. Try a shorter word.</CommandEmpty>
          {Object.entries(index).map(([group, items]) => (
            <CommandGroup key={group} heading={group}>
              {items.map(([title, body]) => (
                <CommandItem key={title} value={`${group} ${title}`} keywords={[body]} onSelect={() => { setOpen(false); setPicked([title, body]) }}>{title}</CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>

      <Dialog open={!!picked} onOpenChange={() => setPicked(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>{picked?.[0]}</DialogTitle><DialogDescription className="text-base">{picked?.[1]}</DialogDescription></DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  )
}
