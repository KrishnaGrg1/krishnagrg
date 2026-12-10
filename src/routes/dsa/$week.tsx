import { Fragment, useEffect, useState } from "react"
import { createFileRoute, Link, notFound } from "@tanstack/react-router"
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
} from "@phosphor-icons/react"
import { weeks } from "#/data/dsa"
import type { Difficulty, Problem, Status } from "#/data/dsa"
import { chapters } from "#/data/book"
import type { Block, Chapter } from "#/data/book"
import {
  problemKey,
  toggleChapter,
  toggleProblem,
  useProgress,
  weekCounts,
  weekStatus,
} from "#/data/progress"

export const Route = createFileRoute("/dsa/$week")({
  loader: ({ params }) => {
    const exists = weeks.some((item) => item.id === params.week)

    if (!exists) {
      throw notFound()
    }

    return { week: params.week }
  },

  head: ({ params }) => {
    const week = weeks.find((item) => item.id === params.week)
    const chapter = chapters[params.week]

    return {
      meta: [
        {
          title: week
            ? `${week.label} - ${chapter?.title ?? week.title} | DSA in Go - Krishna Gurung`
            : "DSA Week - Krishna Gurung",
        },
        {
          name: "description",
          content:
            chapter?.subtitle ?? week?.goal ?? "Week details for DSA roadmap.",
        },
      ],
    }
  },

  component: WeekPage,
})

const difficultyColor: Record<Difficulty, string> = {
  Easy: "text-[var(--p-green)]",
  Medium: "text-[var(--p-gold)]",
  Hard: "text-[var(--p-accent)]",
}

const statusLabel: Record<Status, string> = {
  planned: "Planned",
  "in-progress": "In progress",
  done: "Done",
}

const statusDot: Record<Status, string> = {
  planned: "bg-[var(--p-muted)]",
  "in-progress": "bg-[var(--p-gold)]",
  done: "bg-[var(--p-green)]",
}

const calloutStyle = {
  idea: { label: "Key idea", border: "border-l-[var(--p-green)]" },
  tip: { label: "Tip", border: "border-l-[var(--p-gold)]" },
  warning: { label: "Watch out", border: "border-l-[var(--p-accent)]" },
} as const

const sectionLabel =
  "text-xs font-medium tracking-wide text-[var(--p-muted)] uppercase"

function WeekPage() {
  const { week: weekId } = Route.useParams()
  const progress = useProgress()
  const index = weeks.findIndex((item) => item.id === weekId)
  const week = weeks[index]

  // Start each chapter at the top, unless the link points at a section.
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0)
  }, [weekId])

  if (!week) return null

  const chapter: Chapter | undefined = chapters[week.id]
  const status = weekStatus(week, progress)
  const counts = weekCounts(week, progress)

  const previous = index > 0 ? weeks[index - 1] : undefined
  const next = index < weeks.length - 1 ? weeks[index + 1] : undefined

  return (
    <>
      <ReadingProgress />

      <main className="mx-auto max-w-3xl px-6 pt-12 pb-24">
        <Link
          to="/dsa"
          className="inline-flex items-center gap-2 text-sm text-[var(--p-muted)] transition hover:text-[var(--p-ink)]"
        >
          <ArrowLeftIcon className="size-3" />
          Contents
        </Link>

        <header className="mt-8 border-b border-[var(--p-rule)] pb-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[var(--p-muted)]">
              {week.label}
              {chapter ? `, ${chapter.minutes} minute read` : ""}
            </p>

            <span className="inline-flex items-center gap-2 text-xs text-[var(--p-muted)]">
              <span className={`size-2 rounded-full ${statusDot[status]}`} />
              {statusLabel[status]}
            </span>
          </div>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--p-ink)] sm:text-4xl">
            {chapter?.title ?? week.title}
          </h1>

          <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--p-muted)]">
            {chapter?.subtitle ?? week.goal}
          </p>
        </header>

        {chapter ? (
          <Book chapter={chapter} weekId={week.id} />
        ) : (
          <p className="mt-10 text-sm leading-7 text-[var(--p-muted)]">
            The chapter for this week has not been written yet. The practice
            problems are below.
          </p>
        )}

        {week.problems.length > 0 ? (
          <section className="mt-16">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-xl font-semibold text-[var(--p-ink)]">
                Practice problems
              </h2>
              <p className="text-sm text-[var(--p-muted)]">
                {counts.solved} / {counts.total} solved
              </p>
            </div>
            <p className="mt-2 text-sm leading-7 text-[var(--p-muted)]">
              Solve these after you have read the chapter. Follow the routine
              from chapter 0: restate, example, brute force, pattern, code,
              test. Tick a problem when you have solved it without looking at
              the answer.
            </p>

            <ul className="mt-4 divide-y divide-[var(--p-rule)] border-y border-[var(--p-rule)]">
              {week.problems.map((problem) => (
                <ProblemRow
                  key={`${week.id}-${problem.number}`}
                  problem={problem}
                  storageKey={problemKey(week.id, problem)}
                  done={Boolean(
                    progress.problems[problemKey(week.id, problem)]
                  )}
                />
              ))}
            </ul>
          </section>
        ) : null}

        {week.resources.length > 0 ? (
          <section className="mt-12">
            <h2 className="text-xl font-semibold text-[var(--p-ink)]">
              Further reading
            </h2>

            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {week.resources.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--p-muted)] underline underline-offset-4 hover:text-[var(--p-ink)]"
                  >
                    {link.label}
                    <ArrowUpRightIcon className="size-3" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {previous || next ? (
          <nav className="mt-16 grid gap-4 border-t border-[var(--p-rule)] pt-8 sm:grid-cols-2">
            {previous ? (
              <Link
                to="/dsa/$week"
                params={{ week: previous.id }}
                className="group block"
              >
                <p className="flex items-center gap-2 text-xs text-[var(--p-muted)]">
                  <ArrowLeftIcon className="size-3" />
                  Previous chapter
                </p>
                <p className="mt-1 font-medium text-[var(--p-ink)] group-hover:underline group-hover:underline-offset-4">
                  {previous.label} -{" "}
                  {chapters[previous.id]?.title ?? previous.title}
                </p>
              </Link>
            ) : (
              <span />
            )}

            {next ? (
              <Link
                to="/dsa/$week"
                params={{ week: next.id }}
                className="group block sm:text-right"
              >
                <p className="flex items-center gap-2 text-xs text-[var(--p-muted)] sm:justify-end">
                  Next chapter
                  <ArrowRightIcon className="size-3" />
                </p>
                <p className="mt-1 font-medium text-[var(--p-ink)] group-hover:underline group-hover:underline-offset-4">
                  {next.label} - {chapters[next.id]?.title ?? next.title}
                </p>
              </Link>
            ) : null}
          </nav>
        ) : null}
      </main>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* The chapter body                                                    */
/* ------------------------------------------------------------------ */

function Book({ chapter, weekId }: { chapter: Chapter; weekId: string }) {
  return (
    <>
      <section className="mt-10 rounded-2xl border border-[var(--p-rule)] p-5">
        <h2 className="text-sm font-medium text-[var(--p-ink)]">
          By the end of this chapter you will be able to
        </h2>
        <ul className="mt-3 space-y-2">
          {chapter.outcomes.map((item) => (
            <Bullet key={item}>
              <Inline text={item} />
            </Bullet>
          ))}
        </ul>
      </section>

      <nav aria-label="In this chapter" className="mt-8">
        <p className={sectionLabel}>In this chapter</p>
        <ol className="mt-3 space-y-1.5 text-sm">
          {chapter.sections.map((section, i) => (
            <li key={section.id} className="flex gap-3">
              <span className="w-5 shrink-0 text-right text-[var(--p-muted)]">
                {i + 1}
              </span>
              <a
                href={`#${section.id}`}
                className="text-[var(--p-ink)] underline-offset-4 hover:underline"
              >
                {section.title}
              </a>
            </li>
          ))}
          <li className="flex gap-3">
            <span className="w-5 shrink-0" />
            <a
              href="#takeaways"
              className="text-[var(--p-muted)] underline-offset-4 hover:underline"
            >
              Key takeaways and exercises
            </a>
          </li>
        </ol>
      </nav>

      {chapter.sections.map((section, i) => (
        <section key={section.id} id={section.id} className="mt-14 scroll-mt-8">
          <p className="text-sm text-[var(--p-muted)]">
            Section {i + 1} of {chapter.sections.length}
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[var(--p-ink)]">
            {section.title}
          </h2>

          <div className="mt-6 space-y-5">
            {section.blocks.map((block, j) => (
              <BlockView key={j} block={block} />
            ))}
          </div>
        </section>
      ))}

      <section id="takeaways" className="mt-16 scroll-mt-8">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--p-ink)]">
          Key takeaways
        </h2>
        <ul className="mt-5 space-y-3">
          {chapter.takeaways.map((item) => (
            <Bullet key={item}>
              <Inline text={item} />
            </Bullet>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--p-ink)]">
          Check your understanding
        </h2>
        <p className="mt-2 text-sm leading-7 text-[var(--p-muted)]">
          Try each question on paper before you open the hint.
        </p>

        <ol className="mt-5 space-y-4">
          {chapter.exercises.map((exercise, i) => (
            <li
              key={exercise.prompt}
              className="rounded-2xl border border-[var(--p-rule)] p-5"
            >
              <p className="text-sm leading-7 text-[var(--p-ink)]">
                <span className="mr-2 text-[var(--p-muted)]">{i + 1}.</span>
                <Inline text={exercise.prompt} />
              </p>

              <details className="group mt-3">
                <summary className="cursor-pointer text-sm text-[var(--p-muted)] underline-offset-4 hover:text-[var(--p-ink)] hover:underline">
                  Show hint
                </summary>
                <p className="mt-2 border-l-2 border-[var(--p-rule)] pl-4 text-sm leading-7 text-[var(--p-muted)]">
                  <Inline text={exercise.hint} />
                </p>
              </details>
            </li>
          ))}
        </ol>
      </section>

      <MarkRead weekId={weekId} />
    </>
  )
}

/** End-of-chapter button that records the chapter as read. */
function MarkRead({ weekId }: { weekId: string }) {
  const progress = useProgress()
  const read = Boolean(progress.chapters[weekId])

  return (
    <section className="mt-14 rounded-2xl border border-[var(--p-rule)] p-5">
      <p className="text-sm leading-7 text-[var(--p-muted)]">
        {read
          ? "You finished this chapter. Move on to the practice problems below."
          : "Finished reading? Mark the chapter as read to track your progress."}
      </p>
      <button
        type="button"
        aria-pressed={read}
        onClick={() => toggleChapter(weekId)}
        className={`mt-3 inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition ${
          read
            ? "border-[var(--p-green)] text-[var(--p-green)]"
            : "border-[var(--p-ink)] text-[var(--p-ink)] hover:bg-[var(--p-ink)] hover:text-[var(--p-bg)]"
        }`}
      >
        {read ? <CheckIcon className="size-4" /> : null}
        {read ? "Chapter read" : "Mark chapter as read"}
      </button>
    </section>
  )
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return (
        <p className="max-w-[68ch] text-base leading-8 text-[var(--p-ink)]">
          <Inline text={block.text} />
        </p>
      )

    case "h":
      return (
        <h3 className="pt-3 text-lg font-semibold text-[var(--p-ink)]">
          {block.text}
        </h3>
      )

    case "code":
      return (
        <figure>
          <pre
            tabIndex={0}
            className="overflow-x-auto rounded-xl border border-[var(--p-rule)] bg-[var(--p-bg)] p-4 text-[13px] leading-6 text-[var(--p-ink)]"
          >
            <code>{block.code}</code>
          </pre>
          {block.caption ? (
            <figcaption className="mt-2 text-sm leading-6 text-[var(--p-muted)]">
              <Inline text={block.caption} />
            </figcaption>
          ) : null}
        </figure>
      )

    case "callout": {
      const style = calloutStyle[block.kind]
      return (
        <aside
          className={`rounded-r-xl border border-l-4 border-[var(--p-rule)] ${style.border} p-4`}
        >
          <p className="text-sm font-semibold text-[var(--p-ink)]">
            {style.label}: {block.title}
          </p>
          <p className="mt-1.5 text-sm leading-7 text-[var(--p-ink)]">
            <Inline text={block.text} />
          </p>
        </aside>
      )
    }

    case "trace":
      return (
        <div
          tabIndex={0}
          className="overflow-x-auto rounded-xl border border-[var(--p-rule)]"
        >
          <table className="w-full min-w-max border-collapse text-left text-sm">
            <caption className="border-b border-[var(--p-rule)] px-4 py-3 text-left text-sm font-medium text-[var(--p-ink)]">
              {block.title}
            </caption>
            <thead>
              <tr className="border-b border-[var(--p-rule)] text-xs text-[var(--p-muted)]">
                {block.columns.map((col, i) => (
                  <th key={i} scope="col" className="px-4 py-2 font-medium">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr
                  key={i}
                  className="border-b border-[var(--p-rule)] last:border-b-0"
                >
                  {row.map((cell, j) => (
                    <td
                      key={j}
                      className="px-4 py-2 align-top leading-6 text-[var(--p-ink)]"
                    >
                      <Inline text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )

    case "list":
      return block.ordered ? (
        <ol className="max-w-[68ch] list-decimal space-y-2 pl-6 text-base leading-8 text-[var(--p-ink)] marker:text-[var(--p-muted)]">
          {block.items.map((item, i) => (
            <li key={i} className="pl-1">
              <Inline text={item} />
            </li>
          ))}
        </ol>
      ) : (
        <ul className="max-w-[68ch] space-y-2 text-base leading-8">
          {block.items.map((item, i) => (
            <Bullet key={i} large>
              <Inline text={item} />
            </Bullet>
          ))}
        </ul>
      )
  }
}

/* ------------------------------------------------------------------ */
/* Small pieces                                                        */
/* ------------------------------------------------------------------ */

/** Renders `backtick` spans as inline code. */
function Inline({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g)

  return (
    <>
      {parts.map((part, i) =>
        part.length > 2 && part.startsWith("`") && part.endsWith("`") ? (
          <code
            key={i}
            className="rounded border border-[var(--p-rule)] bg-[var(--p-bg)] px-1.5 py-0.5 text-[0.85em] text-[var(--p-ink)]"
          >
            {part.slice(1, -1)}
          </code>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  )
}

/** A thin bar at the top of the screen showing how far down the page you are. */
function ReadingProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  return (
    <div
      aria-hidden
      className="fixed inset-x-0 top-0 z-50 h-0.5 bg-transparent"
    >
      <div
        className="h-full origin-left bg-[var(--p-ink)]"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  )
}

function ProblemRow({
  problem,
  storageKey,
  done,
}: {
  problem: Problem
  storageKey: string
  done: boolean
}) {
  return (
    <li className="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-3 text-sm">
      <input
        type="checkbox"
        checked={done}
        onChange={() => toggleProblem(storageKey)}
        aria-label={`Mark "${problem.title}" as solved`}
        className="size-4 shrink-0 translate-y-0.5 cursor-pointer accent-[var(--p-green)]"
      />

      <span className="w-12 shrink-0 text-xs text-[var(--p-muted)]">
        #{problem.number}
      </span>

      <a
        href={problem.url}
        target="_blank"
        rel="noreferrer"
        className={`inline-flex items-center gap-1 font-medium underline-offset-4 hover:underline ${
          done ? "text-[var(--p-muted)] line-through" : "text-[var(--p-ink)]"
        }`}
      >
        {problem.title}
        <ArrowUpRightIcon className="size-3" />
      </a>

      <span className={`text-xs ${difficultyColor[problem.difficulty]}`}>
        {problem.difficulty}
      </span>

      {problem.optional ? (
        <span className="text-xs text-[var(--p-muted)]">Optional</span>
      ) : null}
      {problem.redo ? (
        <span className="text-xs text-[var(--p-muted)]">Redo from memory</span>
      ) : null}
    </li>
  )
}

function Bullet({
  children,
  large,
}: {
  children: React.ReactNode
  large?: boolean
}) {
  return (
    <li
      className={`flex gap-3 text-[var(--p-ink)] ${
        large ? "text-base leading-8" : "text-sm leading-7"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--p-muted)] ${
          large ? "mt-3" : "mt-2.5"
        }`}
      />
      <span>{children}</span>
    </li>
  )
}
