import { useEffect, useState } from "react"
import { Moon, Search, Sun } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import * as d from "@/data"

const nav = { concepts: "Concepts", flow: "The loop", why: "Why now", experiment: "Prompts", examples: "Examples", usecases: "Use cases", less: "Counterpoint", practice: "Practice", glossary: "Glossary", author: "Author" }

const index = {
  "Key concepts": d.principles.map((x) => [x.title, `${x.body} Example: ${x.example}`]),
  "Why now": d.whyNow.map((x) => [x.title, x.body]),
  "Real-world examples": [...d.failures, ...d.wins].map((x) => [x.title, `${x.lesson} ${x.fix ?? ""}`]),
  "Use cases": d.useCases.map((x) => [`${x.sector}: ${x.title}`, `${x.body} ${x.patterns.join(", ")}`]),
  Glossary: d.glossary.map((x) => [x.term, x.def]),
}

const slug = (t) => "i-" + t.toLowerCase().replace(/[^a-z0-9]+/g, "-")
const load = (k, f) => { try { return JSON.parse(localStorage.getItem(k)) ?? f } catch { return f } }
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* storage blocked */ } }
const isMac = /Mac|iPhone|iPad/.test(navigator.platform)
const kind = (id) => ["f3", "f4", "f5", "f13"].includes(id) ? "AI involved" : id[0] === "f" ? "Not an LLM failure" : ["w2", "w3", "w4", "w5", "w6"].includes(id) ? "Reference pattern" : "Named system"

// Plain render helpers built only from shadcn/ui parts
const section = (id, title, children) => (
  <section id={id} className="mx-auto max-w-6xl scroll-mt-28 px-4 py-16">
    <h2 className="font-display mb-8 text-3xl font-bold md:text-4xl">{title}</h2>
    {children}
  </section>
)
const tile = (key, title, body, tag, extra, ex) => (
  <Card key={key} id={slug(title)} className="scroll-mt-32">
    <CardHeader>
      <div className="flex flex-wrap gap-2">{tag && <Badge variant="secondary">{tag}</Badge>}{ex && <Badge variant="outline">{kind(ex)}</Badge>}</div>
      <CardTitle className="text-lg leading-snug">{title}</CardTitle>
    </CardHeader>
    <CardContent className="space-y-3 text-muted-foreground">
      <p>{body}</p>
      {extra && <p className="border-l-4 border-highlight pl-3 text-foreground">{extra}</p>}
      {ex && kind(ex) !== "Reference pattern" && (d.sources[ex]
        ? <a className="text-sm text-primary underline" href={d.sources[ex][1]} target="_blank" rel="noreferrer">Source: {d.sources[ex][0]}</a>
        : <p className="text-sm italic">Source to be added</p>)}
    </CardContent>
  </Card>
)
const grid = "grid gap-4 md:grid-cols-2 lg:grid-cols-3"

export default function App() {
  const [open, setOpen] = useState(false)
  const [done, setDone] = useState(() => load("checklist", []))
  const [project, setProject] = useState(() => load("project", ""))
  const [all, setAll] = useState({})
  const [tab, setTab] = useState("failures")
  const [useCase, setUseCase] = useState("")
  const [dark, setDark] = useState(() => load("dark", matchMedia("(prefers-color-scheme: dark)").matches))
  const [active, setActive] = useState("")
  const [copied, setCopied] = useState("")

  useEffect(() => { document.documentElement.classList.toggle("dark", dark) }, [dark])
  useEffect(() => { save("checklist", done); save("project", project) }, [done, project])
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-30% 0px -65% 0px" })
    document.querySelectorAll("section[id]").forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const reveal = (id) => {
    setAll({ why: true, failures: true, wins: true })
    if (d.wins.some((x) => slug(x.title) === id)) setTab("wins")
    if (d.failures.some((x) => slug(x.title) === id)) setTab("failures")
    const u = d.useCases.find((x) => slug(`${x.sector}: ${x.title}`) === id)
    if (u) setUseCase(u.id)
    setTimeout(() => document.getElementById(id)?.scrollIntoView(), 150)
  }
  useEffect(() => {
    const onHash = () => location.hash.startsWith("#i-") && reveal(location.hash.slice(1))
    onHash()
    window.addEventListener("hashchange", onHash)
    return () => window.removeEventListener("hashchange", onHash)
  }, [])

  const cards = (key, list, render) => (<>
    <div className={grid}>{(all[key] ? list : list.slice(0, 6)).map(render)}</div>
    {list.length > 6 && <Button variant="outline" className="mt-6" onClick={() => setAll((a) => ({ ...a, [key]: !a[key] }))}>{all[key] ? "Show fewer" : `Show all ${list.length}`}</Button>}
  </>)

  const gaps = d.checklist.filter((c) => !done.includes(c))
  const record = () => [`# Architecture decision record: ${project || "Untitled"}`, `Date: ${new Date().toISOString().slice(0, 10)}`, "Status: Proposed", "", `## Readiness: ${done.length}/${d.checklist.length}`, ...d.checklist.map((c) => `- [${done.includes(c) ? "x" : " "}] ${c}`), "", "## Decisions", ...d.decisions.flatMap(([a, b]) => [`### ${a}`, `${b}`, "_Answer:_", ""]), "## Consequences", ""].join("\n")
  const copy = () => navigator.clipboard.writeText(record()).then(() => setCopied("Copied"), () => setCopied("Copy failed. Use Download instead."))
  const download = () => {
    const a = document.createElement("a")
    a.href = URL.createObjectURL(new Blob([record()], { type: "text/markdown" })); a.download = "decision-record.md"; a.click()
    URL.revokeObjectURL(a.href)
  }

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
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setOpen(true)}><Search />Search <kbd className="text-xs text-muted-foreground">{isMac ? "⌘K" : "Ctrl K"}</kbd></Button>
            <Button variant="outline" aria-label={dark ? "Use light theme" : "Use dark theme"} onClick={() => { save("dark", !dark); setDark(!dark) }}>{dark ? <Sun /> : <Moon />}</Button>
          </div>
        </div>
        <nav className="mx-auto flex max-w-6xl overflow-x-auto px-2 pb-1">
          {Object.entries(nav).map(([id, label]) => <Button key={id} variant={active === id ? "secondary" : "ghost"} size="sm" asChild><a href={`#${id}`}>{label}</a></Button>)}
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
        {section("flow", "The loop every consequential action goes through",
          <ol className="grid gap-3 md:grid-cols-5">{d.flow.map(([t, b], i) => <li key={t} className="rounded-lg border-2 border-primary bg-card p-4"><p className="font-display font-bold">{i + 1}. {t}</p><p className="text-sm text-muted-foreground">{b}</p></li>)}</ol>)}
        {section("why", "Why it keeps getting more important", cards("why", d.whyNow, (w) => tile(w.title, w.title, w.body)))}

        {section("experiment", "One chatbot, three prompts, three architectures",
          <>
            <div className="grid gap-4 md:grid-cols-3">{d.experiment.map((x) => (
              <Card key={x.id}>
                <CardHeader><CardTitle>{x.label}</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  <p className="font-display text-2xl font-bold">{x.loc} lines, {x.files} files</p>
                  <Progress value={(x.loc / 827) * 100} aria-label="Relative code size" />
                  {x.parts.map((p) => <div key={p} className="rounded border border-dashed p-2 text-center">{p}</div>)}
                </CardContent>
              </Card>
            ))}</div>
            <p className="mt-4 text-muted-foreground">Figures from one published experiment (source to be added). The point: <mark>a prompt is an architecture decision</mark>.</p>
          </>)}

        {section("examples", "Real systems, real lessons",
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList><TabsTrigger value="failures">What went wrong</TabsTrigger><TabsTrigger value="wins">What works</TabsTrigger></TabsList>
            {["failures", "wins"].map((k) => (
              <TabsContent key={k} value={k}>{cards(k, d[k], (f) => tile(f.id, f.title, f.lesson, f.tag, f.fix, f.id))}</TabsContent>
            ))}
          </Tabs>)}

        {section("usecases", "Use cases by industry",
          <Accordion type="single" collapsible value={useCase} onValueChange={setUseCase}>
            {d.useCases.map((u) => (
              <AccordionItem key={u.id} value={u.id} id={slug(`${u.sector}: ${u.title}`)} className="scroll-mt-32">
                <AccordionTrigger className="text-base">{u.sector}: {u.title}</AccordionTrigger>
                <AccordionContent className="space-y-3">
                  <p>{u.body}</p>
                  <div className="flex flex-wrap gap-2">{u.patterns.map((p) => <Badge key={p}>{p}</Badge>)}</div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>)}

        {section("less", "When you need less architecture",
          <div className={grid}>{d.lessNeeded.map(([t, b]) => tile(t, t, b))}</div>)}

        {section("practice", "Decide before you prompt", <>
          <Table>
            <TableHeader><TableRow><TableHead>Decision</TableHead><TableHead>Ask</TableHead><TableHead>Bad default to block</TableHead></TableRow></TableHeader>
            <TableBody>{d.decisions.map(([a, b, c]) => <TableRow key={a}><TableCell className="whitespace-normal font-semibold">{a}</TableCell><TableCell className="whitespace-normal">{b}</TableCell><TableCell className="whitespace-normal">{c}</TableCell></TableRow>)}</TableBody>
          </Table>
          <Card className="mt-8">
            <CardHeader><CardTitle aria-live="polite">Architecture readiness: {done.length} of {d.checklist.length}</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <input className="w-full rounded-md border bg-background p-2" aria-label="Project name" placeholder="Project name" value={project} onChange={(e) => setProject(e.target.value)} />
              <Progress value={(done.length / d.checklist.length) * 100} aria-label="Readiness" />
              {d.checklist.map((c) => (
                <label key={c} className="flex items-center gap-3">
                  <Checkbox checked={done.includes(c)} onCheckedChange={(v) => setDone((s) => (v ? [...s, c] : s.filter((x) => x !== c)))} />{c}
                </label>
              ))}
              <p className="font-semibold">{gaps.length ? `Gaps to close: ${gaps.join("; ")}.` : "All checks covered. Record your decisions."}</p>
              <div className="flex flex-wrap items-center gap-2">
                <Button onClick={copy}>Copy decision record</Button>
                <Button variant="outline" onClick={download}>Download .md</Button>
                <Button variant="ghost" onClick={() => { setDone([]); setProject(""); setCopied("") }}>Clear</Button>
                <span role="status">{copied}</span>
              </div>
            </CardContent>
          </Card>
        </>)}

        {section("glossary", "Glossary",
          <Table>
            <TableBody>{[...d.glossary].sort((a, b) => a.term.localeCompare(b.term)).map((g) => (
              <TableRow key={g.term} id={slug(g.term)} className="scroll-mt-32"><TableCell className="align-top font-semibold text-primary">{g.term}</TableCell><TableCell className="whitespace-normal">{g.def}</TableCell></TableRow>
            ))}</TableBody>
          </Table>)}

        {section("author", `About ${d.author.name}`,
          <Card>
            <CardHeader><div className="flex flex-wrap gap-2">{[...d.author.roles, d.author.location].map((r) => <Badge key={r} variant="secondary">{r}</Badge>)}</div></CardHeader>
            <CardContent className="grid gap-8 md:grid-cols-2">
              <div className="space-y-4">{[...d.author.bio, d.author.training].map((b) => <p key={b}>{b}</p>)}</div>
              <ul className="list-disc space-y-2 pl-5">{d.author.does.map((x) => <li key={x}>{x}</li>)}</ul>
              <div><Button asChild><a href="https://github.com/seanwhs" target="_blank" rel="noreferrer">Contact Sean on GitHub</a></Button></div>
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
                <CommandItem key={title} value={`${group} ${title}`} keywords={[body]} onSelect={() => { setOpen(false); history.replaceState(null, "", "#" + slug(title)); reveal(slug(title)) }}>{title}</CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>

    </>
  )
}
