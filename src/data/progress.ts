/**
 * Reader progress, saved in the browser's localStorage.
 *
 * Nothing here is edited by hand. Readers tick off chapters and problems on
 * the site, and every status shown (planned / in progress / done) is derived
 * from those ticks.
 *
 * Built on useSyncExternalStore so it is safe with server rendering: the
 * server and the first client render both see "no progress", then the real
 * saved values appear right after hydration.
 */

import { useSyncExternalStore } from "react"
import { weeks } from "./dsa"
import type { Problem, Status, Week } from "./dsa"

const STORAGE_KEY = "dsa-progress-v1"

export interface Progress {
  /** Keys made by problemKey(), for example "week-2:560". */
  problems: Record<string, true>
  /** Week ids of chapters marked as read. */
  chapters: Record<string, true>
}

const EMPTY: Progress = { problems: {}, chapters: {} }

let cache: Progress = EMPTY
let loaded = false
const listeners = new Set<() => void>()

function load() {
  if (loaded || typeof window === "undefined") return
  loaded = true
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return
    const parsed = JSON.parse(raw) as Partial<Progress>
    cache = {
      problems: parsed.problems ?? {},
      chapters: parsed.chapters ?? {},
    }
  } catch {
    // Corrupt or blocked storage: start from empty.
    cache = EMPTY
  }
}

function emit() {
  listeners.forEach((listener) => listener())
}

function commit(next: Progress) {
  cache = next
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Storage full or blocked. Progress still works until the page closes.
  }
  emit()
}

function subscribe(listener: () => void) {
  listeners.add(listener)

  // Keep several open tabs in sync.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return
    loaded = false
    cache = EMPTY
    load()
    emit()
  }
  window.addEventListener("storage", onStorage)

  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", onStorage)
  }
}

function getSnapshot(): Progress {
  load()
  return cache
}

function getServerSnapshot(): Progress {
  return EMPTY
}

/** Subscribe a component to the reader's progress. */
export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

/* ------------------------------------------------------------------ */
/* Actions                                                             */
/* ------------------------------------------------------------------ */

/** A redo in week 9 is a separate attempt, so the key includes the week. */
export function problemKey(weekId: string, problem: Problem): string {
  return `${weekId}:${problem.number}`
}

export function toggleProblem(key: string) {
  load()
  const problems = { ...cache.problems }
  if (problems[key]) delete problems[key]
  else problems[key] = true
  commit({ ...cache, problems })
}

export function toggleChapter(weekId: string) {
  load()
  const chapters = { ...cache.chapters }
  if (chapters[weekId]) delete chapters[weekId]
  else chapters[weekId] = true
  commit({ ...cache, chapters })
}

export function resetProgress() {
  load()
  commit(EMPTY)
}

/* ------------------------------------------------------------------ */
/* Derived values                                                      */
/* ------------------------------------------------------------------ */

/** Counts for one week. Optional problems are not part of the total. */
export function weekCounts(week: Week, progress: Progress) {
  const required = week.problems.filter((p) => !p.optional)
  const solved = required.filter(
    (p) => progress.problems[problemKey(week.id, p)]
  ).length
  const anySolved = week.problems.some(
    (p) => progress.problems[problemKey(week.id, p)]
  )
  return { total: required.length, solved, anySolved }
}

/**
 * done: chapter read and every required problem solved
 * in-progress: chapter read, or at least one problem solved
 * planned: nothing yet
 */
export function weekStatus(week: Week, progress: Progress): Status {
  const { total, solved, anySolved } = weekCounts(week, progress)
  const read = Boolean(progress.chapters[week.id])

  if (read && solved === total) return "done"
  if (read || anySolved) return "in-progress"
  return "planned"
}

/** Whole-book numbers. Each core problem counts once; redos and optional do not. */
export function bookStats(progress: Progress) {
  const seen = new Set<number>()
  let problemTotal = 0
  let problemSolved = 0

  for (const week of weeks) {
    for (const problem of week.problems) {
      if (problem.optional || problem.redo || seen.has(problem.number)) continue
      seen.add(problem.number)
      problemTotal++
      if (progress.problems[problemKey(week.id, problem)]) problemSolved++
    }
  }

  const chaptersRead = weeks.filter((w) => progress.chapters[w.id]).length

  return {
    problemTotal,
    problemSolved,
    chaptersRead,
    chapterTotal: weeks.length,
  }
}
