import { createFileRoute, Link } from "@tanstack/react-router"
import { ArrowRightIcon } from "@phosphor-icons/react"
import { principles, weeks } from "#/data/dsa"
import type { Status } from "#/data/dsa"

import {
  bookStats,
  resetProgress,
  useProgress,
  weekCounts,
  weekStatus,
} from "#/data/progress"
import { chapters } from "#/data/book"

export const Route = createFileRoute("/dsa/")({
  head: () => ({
    meta: [
      { title: "DSA in Go: a book - Krishna Gurung" },
      {
        name: "description",
        content:
          "A beginner-friendly book on data structures and algorithms in Go. Ten chapters, each with explanations, worked traces, Go code, exercises and practice problems.",
      },
    ],
  }),
  component: DsaPage,
})

const statusLabel: Record<Status, string> = {
  planned: "Not started",
  "in-progress": "In progress",
  done: "Done",
}

const statusDot: Record<Status, string> = {
  planned: "bg-[var(--p-muted)]",
  "in-progress": "bg-[var(--p-gold)]",
  done: "bg-[var(--p-green)]",
}

function DsaPage() {
  const progress = useProgress()
  const stats = bookStats(progress)

  const totalMinutes = weeks.reduce(
    (sum, week) => sum + (chapters[week.id]?.minutes ?? 0),
    0
  )
  const totalHours = Math.round(totalMinutes / 60)

  const statuses = weeks.map((week) => weekStatus(week, progress))
  const started = statuses.some((s) => s !== "planned")
  const finished = statuses.every((s) => s === "done")
  const resumeIndex = statuses.findIndex((s) => s !== "done")
  const resume = finished ? weeks[0] : weeks[Math.max(resumeIndex, 0)]

  const buttonLabel = finished
    ? "Read again from chapter 0"
    : started
      ? `Continue with chapter ${Math.max(resumeIndex, 0)}`
      : "Start with chapter 0"

  return (
    <main className="mx-auto max-w-3xl px-6 pt-12 pb-24">
      <header className="mb-14">
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--p-ink)] sm:text-4xl">
          Data structures and algorithms, in Go.
        </h1>

        <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--p-muted)]">
          A short book you read from the first chapter to the last. Every idea
          starts with a plain-words explanation, then a small example worked by
          hand, then the Go code, then a few questions to check that it stuck.
          No prior algorithms knowledge is needed.
        </p>

        <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm">
          <div>
            <dt className="text-xs text-[var(--p-muted)]">Chapters read</dt>
            <dd className="text-[var(--p-ink)]">
              {stats.chaptersRead} / {stats.chapterTotal}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[var(--p-muted)]">Reading time</dt>
            <dd className="text-[var(--p-ink)]">about {totalHours} hours</dd>
          </div>
          <div>
            <dt className="text-xs text-[var(--p-muted)]">Practice problems</dt>
            <dd className="text-[var(--p-ink)]">
              {stats.problemSolved} / {stats.problemTotal} solved
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[var(--p-muted)]">Language</dt>
            <dd className="text-[var(--p-ink)]">Go</dd>
          </div>
        </dl>

        {resume ? (
          <Link
            to="/dsa/$week"
            params={{ week: resume.id }}
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-[var(--p-ink)] px-5 py-2.5 text-sm font-medium text-[var(--p-ink)] transition hover:bg-[var(--p-ink)] hover:text-[var(--p-bg)]"
          >
            {buttonLabel}
            <ArrowRightIcon className="size-3" />
          </Link>
        ) : null}
      </header>

      <section className="mb-14">
        <h2 className="text-xl font-semibold text-[var(--p-ink)]">
          How to read this book
        </h2>

        <ul className="mt-4 space-y-3 text-sm leading-7">
          {principles.map((item) => (
            <Bullet key={item}>{item}</Bullet>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-[var(--p-ink)]">Contents</h2>

        <ol className="mt-2 divide-y divide-[var(--p-rule)]">
          {weeks.map((week, i) => {
            const chapter = chapters[week.id]
            const { total, solved } = weekCounts(week, progress)
            const status = statuses[i]

            return (
              <li key={week.id}>
                <Link
                  to="/dsa/$week"
                  params={{ week: week.id }}
                  className="group flex gap-5 py-6"
                >
                  <span className="w-8 shrink-0 pt-0.5 text-right text-2xl font-semibold text-[var(--p-muted)]">
                    {i}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-medium text-[var(--p-ink)] group-hover:underline group-hover:underline-offset-4">
                      {chapter?.title ?? week.title}
                    </h3>

                    <p className="mt-1.5 text-sm leading-6 text-[var(--p-muted)]">
                      {chapter?.subtitle ?? week.goal}
                    </p>

                    {chapter ? (
                      <p className="mt-3 text-sm leading-6 text-[var(--p-ink)]">
                        <span className="text-[var(--p-muted)]">
                          You will learn to:{" "}
                        </span>
                        {chapter.outcomes[0]}
                        {chapter.outcomes.length > 1
                          ? `, and ${chapter.outcomes.length - 1} more`
                          : ""}
                        .
                      </p>
                    ) : null}

                    <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--p-muted)]">
                      {chapter ? <span>{chapter.minutes} min read</span> : null}
                      {total > 0 ? (
                        <span>
                          Problems {solved} / {total}
                        </span>
                      ) : null}
                      <span className="inline-flex items-center gap-2">
                        <span
                          className={`size-2 rounded-full ${statusDot[status]}`}
                        />
                        {statusLabel[status]}
                      </span>
                    </p>
                  </div>

                  <ArrowRightIcon className="mt-1.5 size-4 shrink-0 text-[var(--p-muted)] transition group-hover:translate-x-0.5 group-hover:text-[var(--p-ink)]" />
                </Link>
              </li>
            )
          })}
        </ol>

        {started ? (
          <button
            type="button"
            onClick={() => {
              if (window.confirm("Clear all saved progress in this browser?")) {
                resetProgress()
              }
            }}
            className="mt-6 text-xs text-[var(--p-muted)] underline underline-offset-4 hover:text-[var(--p-ink)]"
          >
            Reset my progress
          </button>
        ) : null}
      </section>
    </main>
  )
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="relative pl-4 before:absolute before:left-0 before:content-['—']">
      {children}
    </li>
  )
}
