/**
 * Roadmap data: one entry per week, plus the study principles.
 * Week ids match chapter ids in ./book.ts ("week-0" ... "week-9").
 *
 * Progress (chapters read, problems solved, week status) is NOT stored here.
 * Readers tick it off on the site and it is saved in their browser.
 * See ./progress.ts.
 */

export type Difficulty = "Easy" | "Medium" | "Hard"
export type Status = "planned" | "in-progress" | "done"

export interface Problem {
  number: number
  title: string
  url: string
  difficulty: Difficulty
  /** Extra practice. Not counted in progress totals. */
  optional?: boolean
  /** A problem repeated from an earlier week. Not counted twice. */
  redo?: boolean
}

export interface Resource {
  label: string
  href: string
}

export interface Week {
  id: string
  label: string
  title: string
  goal: string
  concepts: string[]
  goNotes: string[]
  problems: Problem[]
  resources: Resource[]
}

/** Shorthand for building a LeetCode problem entry. */
const lc = (
  number: number,
  slug: string,
  title: string,
  difficulty: Difficulty,
  extra: Partial<Pick<Problem, "optional" | "redo">> = {}
): Problem => ({
  number,
  title,
  url: `https://leetcode.com/problems/${slug}/`,
  difficulty,
  ...extra,
})

export const principles: string[] = [
  "Read a chapter from top to bottom before touching any problem. The explanation comes first, the practice second.",
  "Trace every example by hand on paper. If the trace table in the book surprises you, trace it again.",
  "Type the Go code yourself instead of pasting it, and run it with a small table-driven test.",
  "Answer the check-your-understanding questions before opening the hints.",
  "Solve problems with the six-step routine from chapter 0, and say the final time and space complexity out loud.",
  "Write three lines in a mistake log after every problem, and reread the log once a week.",
  "Redo a problem from scratch after 3 days and after 7 days. Recall is the skill, not recognition.",
  "Tick off chapters and problems as you finish them. Your progress is saved in this browser.",
]

export const weeks: Week[] = [
  {
    id: "week-0",
    label: "Week 0",
    title: "Thinking in Big-O",
    goal: "Learn to compare two solutions by how their work grows, and set up the routine and Go testing habits used for the rest of the book.",
    concepts: [
      "Time complexity: O(1), O(log n), O(n), O(n log n), O(n²)",
      "Space complexity and the time versus memory trade-off",
      "Reading constraints to guess the target complexity",
      "A six-step routine for every problem",
    ],
    goNotes: [
      "Table-driven tests with t.Run",
      "Built-in min and max (Go 1.21+)",
      "The slices package for sorting and searching",
    ],
    problems: [],
    resources: [
      { label: "A Tour of Go", href: "https://go.dev/tour/" },
      { label: "Big-O cheat sheet", href: "https://www.bigocheatsheet.com/" },
      {
        label: "Add a test in Go",
        href: "https://go.dev/doc/tutorial/add-a-test",
      },
    ],
  },
  {
    id: "week-1",
    label: "Week 1",
    title: "Arrays, Two Pointers and Sliding Window",
    goal: "Understand how Go slices work and turn O(n²) scans into a single pass with two pointers, sliding windows and Kadane's algorithm.",
    concepts: [
      "Arrays versus slices, len and cap",
      "Two pointers on sorted input",
      "Fixed and variable sliding windows",
      "Kadane's algorithm for the best running total",
    ],
    goNotes: [
      "Sub-slices share the same backing array",
      "Always assign the result of append",
      "slices.Clone and copy for independent copies",
    ],
    problems: [
      lc(
        121,
        "best-time-to-buy-and-sell-stock",
        "Best Time to Buy and Sell Stock",
        "Easy"
      ),
      lc(
        26,
        "remove-duplicates-from-sorted-array",
        "Remove Duplicates from Sorted Array",
        "Easy"
      ),
      lc(
        167,
        "two-sum-ii-input-array-is-sorted",
        "Two Sum II - Input Array Is Sorted",
        "Medium"
      ),
      lc(
        11,
        "container-with-most-water",
        "Container With Most Water",
        "Medium"
      ),
      lc(
        3,
        "longest-substring-without-repeating-characters",
        "Longest Substring Without Repeating Characters",
        "Medium"
      ),
      lc(53, "maximum-subarray", "Maximum Subarray", "Medium"),
    ],
    resources: [
      {
        label: "Go Slices: usage and internals",
        href: "https://go.dev/blog/slices-intro",
      },
      { label: "Package slices", href: "https://pkg.go.dev/slices" },
    ],
  },
  {
    id: "week-2",
    label: "Week 2",
    title: "Hash Maps and Sets",
    goal: "Replace repeated scans with single lookups by remembering what you have already seen.",
    concepts: [
      "Choosing the key and the value first",
      "Sets and frequency maps",
      "Grouping with a computed key",
      "Prefix sums with a map",
    ],
    goNotes: [
      "The comma-ok form to tell missing from zero",
      "map[T]struct{} as a set",
      "Arrays can be map keys, slices cannot",
      "Writing to a nil map panics",
    ],
    problems: [
      lc(217, "contains-duplicate", "Contains Duplicate", "Easy"),
      lc(242, "valid-anagram", "Valid Anagram", "Easy"),
      lc(1, "two-sum", "Two Sum", "Easy"),
      lc(49, "group-anagrams", "Group Anagrams", "Medium"),
      lc(
        128,
        "longest-consecutive-sequence",
        "Longest Consecutive Sequence",
        "Medium"
      ),
      lc(560, "subarray-sum-equals-k", "Subarray Sum Equals K", "Medium"),
      lc(
        387,
        "first-unique-character-in-a-string",
        "First Unique Character in a String",
        "Easy",
        { optional: true }
      ),
    ],
    resources: [
      { label: "Go maps in action", href: "https://go.dev/blog/maps" },
    ],
  },
  {
    id: "week-3",
    label: "Week 3",
    title: "Stacks, Queues and Linked Lists",
    goal: "Choose between a stack and a queue from the removal order a problem needs, and rewire linked lists without losing nodes.",
    concepts: [
      "Stack: last in, first out",
      "Queue: first in, first out",
      "Reversing and merging linked lists",
      "Dummy nodes and slow and fast pointers",
    ],
    goNotes: [
      "A slice works as a stack with append and re-slicing",
      "A slice plus a head index works as a queue",
      "Check for nil before every Next.Next",
    ],
    problems: [
      lc(20, "valid-parentheses", "Valid Parentheses", "Easy"),
      lc(155, "min-stack", "Min Stack", "Medium"),
      lc(206, "reverse-linked-list", "Reverse Linked List", "Easy"),
      lc(21, "merge-two-sorted-lists", "Merge Two Sorted Lists", "Easy"),
      lc(141, "linked-list-cycle", "Linked List Cycle", "Easy"),
      lc(876, "middle-of-the-linked-list", "Middle of the Linked List", "Easy"),
      lc(
        19,
        "remove-nth-node-from-end-of-list",
        "Remove Nth Node From End of List",
        "Medium"
      ),
    ],
    resources: [
      {
        label: "Package container/list",
        href: "https://pkg.go.dev/container/list",
      },
      { label: "VisuAlgo", href: "https://visualgo.net/en" },
    ],
  },
  {
    id: "week-4",
    label: "Week 4",
    title: "Trees and Heaps",
    goal: "Write recursive tree functions from a clear statement of what they return, traverse trees in every order, and solve top-k problems with a heap.",
    concepts: [
      "Recursion on trees: base case, trust, combine",
      "Pre-order, in-order, post-order and level-order",
      "The binary search tree property",
      "Min-heaps and the top-k pattern",
    ],
    goNotes: [
      "Implement the five methods of heap.Interface",
      "Use heap.Push and heap.Pop, not the methods directly",
      "Recursion depth is the tree height",
    ],
    problems: [
      lc(
        104,
        "maximum-depth-of-binary-tree",
        "Maximum Depth of Binary Tree",
        "Easy"
      ),
      lc(226, "invert-binary-tree", "Invert Binary Tree", "Easy"),
      lc(
        102,
        "binary-tree-level-order-traversal",
        "Binary Tree Level Order Traversal",
        "Medium"
      ),
      lc(
        98,
        "validate-binary-search-tree",
        "Validate Binary Search Tree",
        "Medium"
      ),
      lc(
        199,
        "binary-tree-right-side-view",
        "Binary Tree Right Side View",
        "Medium"
      ),
      lc(
        215,
        "kth-largest-element-in-an-array",
        "Kth Largest Element in an Array",
        "Medium"
      ),
      lc(
        973,
        "k-closest-points-to-origin",
        "K Closest Points to Origin",
        "Medium"
      ),
    ],
    resources: [
      {
        label: "Package container/heap",
        href: "https://pkg.go.dev/container/heap",
      },
      {
        label: "VisuAlgo: binary search tree",
        href: "https://visualgo.net/en/bst",
      },
    ],
  },
  {
    id: "week-5",
    label: "Week 5",
    title: "Graphs, DFS and BFS",
    goal: "Represent graphs and grids, then explore them with DFS to count regions and with BFS to find shortest paths and a valid task order.",
    concepts: [
      "Adjacency lists and grids as implicit graphs",
      "Connected components",
      "DFS with a visited marker",
      "BFS and shortest paths with a queue",
      "Topological sort with in-degrees",
    ],
    goNotes: [
      "Declare recursive closures with var dfs func(...) first",
      "Direction offsets as [][2]int",
      "Mark visited when you enter, not later",
    ],
    problems: [
      lc(733, "flood-fill", "Flood Fill", "Easy"),
      lc(200, "number-of-islands", "Number of Islands", "Medium"),
      lc(994, "rotting-oranges", "Rotting Oranges", "Medium"),
      lc(
        1091,
        "shortest-path-in-binary-matrix",
        "Shortest Path in Binary Matrix",
        "Medium"
      ),
      lc(207, "course-schedule", "Course Schedule", "Medium"),
    ],
    resources: [
      {
        label: "VisuAlgo: graph traversal",
        href: "https://visualgo.net/en/dfsbfs",
      },
    ],
  },
  {
    id: "week-6",
    label: "Week 6",
    title: "Binary Search, Sorting and Greedy",
    goal: "Halve the search space, binary search over answers, sort then sweep intervals, and judge when a greedy choice is safe.",
    concepts: [
      "Binary search with a loop invariant",
      "Lower bound: the first position that satisfies a condition",
      "Binary search on the answer with a yes/no check",
      "Sort then sweep, and exchange arguments for greedy",
    ],
    goNotes: [
      "mid := lo + (hi-lo)/2",
      "slices.SortFunc with a comparison function",
      "Sorting mutates the caller's slice",
    ],
    problems: [
      lc(704, "binary-search", "Binary Search", "Easy"),
      lc(
        34,
        "find-first-and-last-position-of-element-in-sorted-array",
        "Find First and Last Position of Element in Sorted Array",
        "Medium"
      ),
      lc(875, "koko-eating-bananas", "Koko Eating Bananas", "Medium"),
      lc(56, "merge-intervals", "Merge Intervals", "Medium"),
      lc(
        435,
        "non-overlapping-intervals",
        "Non-overlapping Intervals",
        "Medium"
      ),
      lc(410, "split-array-largest-sum", "Split Array Largest Sum", "Hard", {
        optional: true,
      }),
    ],
    resources: [
      { label: "Package sort", href: "https://pkg.go.dev/sort" },
      { label: "Package slices", href: "https://pkg.go.dev/slices" },
    ],
  },
  {
    id: "week-7",
    label: "Week 7",
    title: "Dynamic Programming: One Dimension",
    goal: "Recognise overlapping subproblems, define a state in one precise sentence, and move from memoised recursion to a bottom-up loop.",
    concepts: [
      "Overlapping subproblems and optimal substructure",
      "State, base cases, transition, order, answer",
      "Memoisation versus tabulation",
      "Rolling variables to save memory",
    ],
    goNotes: [
      "Tuple assignment: a, b = b, a+b",
      "A big sentinel such as amount+1 for impossible",
      "make([]int, n+1) for a table with a base case at 0",
    ],
    problems: [
      lc(70, "climbing-stairs", "Climbing Stairs", "Easy"),
      lc(746, "min-cost-climbing-stairs", "Min Cost Climbing Stairs", "Easy"),
      lc(198, "house-robber", "House Robber", "Medium"),
      lc(322, "coin-change", "Coin Change", "Medium"),
      lc(139, "word-break", "Word Break", "Medium"),
    ],
    resources: [
      { label: "NeetCode roadmap", href: "https://neetcode.io/roadmap" },
    ],
  },
  {
    id: "week-8",
    label: "Week 8",
    title: "Dynamic Programming: Two Dimensions",
    goal: "Fill tables with two indices for grids and string comparison, and debug a DP by printing a small table.",
    concepts: [
      "States described by two indices",
      "Grid path counting",
      "Longest Common Subsequence",
      "Longest Increasing Subsequence",
    ],
    goNotes: [
      "Allocating a 2D table as a slice of slices",
      "An extra row and column for the empty base case",
      "Index i-1 when row i means the first i characters",
    ],
    problems: [
      lc(62, "unique-paths", "Unique Paths", "Medium"),
      lc(63, "unique-paths-ii", "Unique Paths II", "Medium"),
      lc(
        1143,
        "longest-common-subsequence",
        "Longest Common Subsequence",
        "Medium"
      ),
      lc(
        300,
        "longest-increasing-subsequence",
        "Longest Increasing Subsequence",
        "Medium"
      ),
      lc(72, "edit-distance", "Edit Distance", "Medium"),
    ],
    resources: [
      { label: "NeetCode roadmap", href: "https://neetcode.io/roadmap" },
    ],
  },
  {
    id: "week-9",
    label: "Week 9",
    title: "Revision and Pattern Recognition",
    goal: "Turn the techniques into reflexes: map problem wording to patterns, run timed practice, and keep a mistake log.",
    concepts: [
      "Recognition versus recall",
      "Problem signals and the patterns they suggest",
      "A 25-minute practice loop",
      "Mistake log and spaced revision",
    ],
    goNotes: [
      "Write a table-driven test for every redo",
      "Keep one solutions folder per pattern",
    ],
    problems: [
      lc(1, "two-sum", "Two Sum", "Easy", { redo: true }),
      lc(
        3,
        "longest-substring-without-repeating-characters",
        "Longest Substring Without Repeating Characters",
        "Medium",
        { redo: true }
      ),
      lc(560, "subarray-sum-equals-k", "Subarray Sum Equals K", "Medium", {
        redo: true,
      }),
      lc(200, "number-of-islands", "Number of Islands", "Medium", {
        redo: true,
      }),
      lc(322, "coin-change", "Coin Change", "Medium", { redo: true }),
    ],
    resources: [
      { label: "NeetCode roadmap", href: "https://neetcode.io/roadmap" },
    ],
  },
]
