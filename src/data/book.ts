/**
 * The book: one chapter per week, written to be read top to bottom.
 * Chapter ids match week ids in ./dsa.ts ("week-0" ... "week-9").
 *
 * Writing rules for this file:
 *  - Plain, everyday words. Short sentences.
 *  - Explain every technical word the first time it appears.
 *  - Start with a real-life picture, then show the code.
 *
 * In prose strings, `backticks` render as inline code.
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "code"; code: string; caption?: string }
  | {
      type: "callout"
      kind: "idea" | "warning" | "tip"
      title: string
      text: string
    }
  | { type: "trace"; title: string; columns: string[]; rows: string[][] }
  | { type: "list"; items: string[]; ordered?: boolean }

export interface Section {
  id: string
  title: string
  blocks: Block[]
}

export interface Exercise {
  prompt: string
  hint: string
}

export interface Chapter {
  id: string
  title: string
  subtitle: string
  minutes: number
  outcomes: string[]
  sections: Section[]
  takeaways: string[]
  exercises: Exercise[]
}

const p = (text: string): Block => ({ type: "p", text })
const h = (text: string): Block => ({ type: "h", text })
const code = (src: string, caption?: string): Block => ({
  type: "code",
  code: src.trim(),
  caption,
})
const idea = (title: string, text: string): Block => ({
  type: "callout",
  kind: "idea",
  title,
  text,
})
const tip = (title: string, text: string): Block => ({
  type: "callout",
  kind: "tip",
  title,
  text,
})
const warn = (title: string, text: string): Block => ({
  type: "callout",
  kind: "warning",
  title,
  text,
})
const trace = (title: string, columns: string[], rows: string[][]): Block => ({
  type: "trace",
  title,
  columns,
  rows,
})
const list = (items: string[]): Block => ({ type: "list", items })
const olist = (items: string[]): Block => ({
  type: "list",
  items,
  ordered: true,
})

export const chapters: Record<string, Chapter> = {
  /* ------------------------------------------------------------------ */
  "week-0": {
    id: "week-0",
    title: "Thinking in Big-O",
    subtitle:
      "A simple way to compare two solutions without a stopwatch, and a routine you can use on every problem.",
    minutes: 25,
    outcomes: [
      "Say in plain words what O(1), O(log n), O(n), O(n log n) and O(n²) mean",
      "Look at a loop and tell how much slower it gets when the input grows",
      "Use the size limit in a problem to guess how fast your solution must be",
      "Follow a six-step routine and write a simple test in Go",
    ],
    sections: [
      {
        id: "why-measure",
        title: "Why we need a way to measure",
        blocks: [
          p(
            "An algorithm is just a list of steps that solves a problem. A cooking recipe is a good example: follow the steps and you get the dish. Most problems can be solved in many different ways, so we need a way to say which way is better."
          ),
          p(
            "Imagine a phone book with 1,000,000 names. You want to find one name. Plan A: start at page one and read every name until you find it. In the worst case you read 1,000,000 names. Plan B: open the book in the middle. If your name comes earlier in the alphabet, ignore the second half. If it comes later, ignore the first half. Repeat. You find the name in about 20 looks."
          ),
          p(
            "Both plans give the right answer. But Plan B does about fifty thousand times less work. Now double the size of the book. Plan A needs twice as much work. Plan B needs just one more look. This difference, how the work grows when the input grows, is what we want to describe."
          ),
          p(
            "We cannot use seconds to describe it, because seconds change with your computer, your programming language and what else is running. So we count steps instead. We call the size of the input n. Then we ask: when n gets bigger, how many more steps do I need? The way we write the answer is called Big-O."
          ),
          idea(
            "Big-O is about growth, not speed",
            "It answers one question: if the input becomes 10 times bigger, how much more work do I do? Ten times more? A hundred times more? Almost no more?"
          ),
        ],
      },
      {
        id: "reading-big-o",
        title: "Reading Big-O",
        blocks: [
          p(
            "These are the growth rates you will see again and again. They are listed from the cheapest to the most expensive."
          ),
          list([
            "O(1), constant: the work stays the same, however big the input is. Example: reading `nums[0]`, or looking up a key in a map.",
            "O(log n), logarithmic: the work is cut in half at every step. Example: the phone book plan (binary search).",
            "O(n), linear: you look at each item once. Example: adding up all numbers in a slice.",
            "O(n log n): a good sorting method. Think of it as 'do a small O(log n) job for each of the n items'.",
            "O(n²), quadratic: for every item, you look at every other item. Example: two loops, one inside the other.",
            "O(2ⁿ), exponential: you try every possible group of items. This is only fine when n is very small.",
          ]),
          p(
            "You can spot each of these in code. Read the four small functions below. A slice is Go's list of values, like `[]int{4, 7, 9}`."
          ),
          code(
            `
// O(1): one step, no matter how long nums is.
func first(nums []int) int {
	return nums[0]
}

// O(n): the loop runs once for every number.
func sum(nums []int) int {
	total := 0
	for _, n := range nums {
		total += n
	}
	return total
}

// O(n²): for every i, the inner loop looks at the numbers after it.
func hasPair(nums []int, target int) bool {
	for i := 0; i < len(nums); i++ {
		for j := i + 1; j < len(nums); j++ {
			if nums[i]+nums[j] == target {
				return true
			}
		}
	}
	return false
}

// O(log n): n is cut in half every time round the loop.
func halvings(n int) int {
	steps := 0
	for n > 1 {
		n /= 2
		steps++
	}
	return steps
}`,
            "Four functions, four growth rates."
          ),
          p(
            "Why does this matter? Look at how many steps each growth rate needs as the input gets bigger."
          ),
          trace(
            "Steps needed as the input grows",
            [
              "Input size n",
              "log n steps",
              "n steps",
              "n log n steps",
              "n² steps",
            ],
            [
              ["10", "3", "10", "33", "100"],
              ["1,000", "10", "1,000", "10,000", "1,000,000"],
              [
                "1,000,000",
                "20",
                "1,000,000",
                "20,000,000",
                "1,000,000,000,000",
              ],
            ]
          ),
          p(
            "With a million items, an O(n log n) method needs about twenty million steps. A computer does that in a blink. An O(n²) method needs a trillion steps, which can take hours. That is why interviewers care about Big-O."
          ),
          h("Four rules to simplify"),
          olist([
            "Ignore the plain numbers. If you do 2 things for each item, it is still O(n). Doubling the input still doubles the work.",
            "Keep only the biggest part. O(n² + n) is just O(n²), because when n is big, the n² part is much bigger than the n part.",
            "Jobs one after another add up. A loop over n items, then another loop over n items, is O(n + n), which is O(n).",
            "A job inside a job multiplies. A loop over n items with another loop over n items inside it is O(n × n), which is O(n²).",
          ]),
          warn(
            "Short code is not always fast code",
            "One line like `slices.Sort(nums)` hides a whole O(n log n) method inside it. A ten-line function with one loop is only O(n). Do not count lines. Ask: what work is repeated, and how many times?"
          ),
        ],
      },
      {
        id: "space",
        title: "Space: how much memory you use",
        blocks: [
          p(
            "Time is about steps. Space is about extra memory. We count the new things you create while solving: a new slice, a map, or function calls waiting to finish. We do not count the input itself."
          ),
          p(
            "Time and space often pull against each other. Say you want to know if a slice has a repeated number. Method 1: compare every pair. That is O(n²) time but uses almost no extra memory. Method 2: write down every number you have seen in a map. That is O(n) time but needs O(n) memory for the map. You spend memory to save time."
          ),
          code(
            `
func hasDuplicate(nums []int) bool {
	seen := make(map[int]bool, len(nums)) // our notebook of numbers we have met
	for _, n := range nums {
		if seen[n] {
			return true // we have met this number before
		}
		seen[n] = true
	}
	return false
}`,
            "O(n) time, O(n) extra space. We paid memory to get speed."
          ),
          tip(
            "Recursion also uses memory",
            "Recursion means a function calls itself. If it goes n calls deep, those n waiting calls take O(n) memory, even if you never create a slice or map. Remember this when we reach trees."
          ),
        ],
      },
      {
        id: "constraints",
        title: "The input limit tells you how fast you must be",
        blocks: [
          p(
            "Every problem tells you how big n can be. This is a hint. A computer can do roughly 100 million simple steps in one second, and problems are made so that a good solution finishes in about a second. So you can use the limit to guess the speed you need."
          ),
          trace(
            "From the input limit to the speed you need",
            ["If n is up to", "Aim for", "Typical idea"],
            [
              ["10", "O(n!)", "try every order"],
              ["20", "O(2ⁿ)", "try every group of items (backtracking)"],
              ["500", "O(n³)", "three loops inside each other"],
              [
                "5,000",
                "O(n²)",
                "two loops, or a 2D table (dynamic programming)",
              ],
              [
                "100,000 to 1,000,000",
                "O(n log n) or O(n)",
                "sorting, heaps, maps, two pointers, sliding window",
              ],
              [
                "1,000,000,000",
                "O(log n) or O(1)",
                "binary search, or a formula",
              ],
            ]
          ),
          p(
            "So if a problem says n can be 100,000 and your first idea is two loops inside each other, you already know it is too slow (100,000 × 100,000 is ten billion). Look for a way to do it in one pass."
          ),
        ],
      },
      {
        id: "routine",
        title: "A routine for every problem",
        blocks: [
          p(
            "Good problem solvers are not magic. They follow the same steps every time, so they never sit staring at an empty screen. Use these six steps on every problem in this book."
          ),
          olist([
            "Say the problem in your own words and read the limits. How big can n be? What values can appear? Can the input be empty?",
            "Pick one small example and solve it by hand on paper. Write down what you did.",
            "Think of the slow, simple solution (the brute force) and say how slow it is. Starting slow is fine.",
            "Ask: what work does the slow solution repeat? Find a pattern that removes the repeated work.",
            "Write the Go code. Then test it with tricky inputs: empty, one item, all items equal, the biggest case.",
            "Say the final time and space cost out loud, and write three lines of notes.",
          ]),
          p(
            "In Go, the usual way to test is a table-driven test. You make a list of inputs with the answers you expect, then loop over the list. To add a new tricky case, you add one line."
          ),
          code(
            `
package main

import "testing"

func TestSum(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{name: "empty", nums: nil, want: 0},
		{name: "one element", nums: []int{5}, want: 5},
		{name: "several", nums: []int{1, 2, 3}, want: 6},
		{name: "negatives", nums: []int{-1, -2, 3}, want: 0},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got := sum(tc.nums)
			if got != tc.want {
				t.Errorf("sum(%v) = %d, want %d", tc.nums, got, tc.want)
			}
		})
	}
}`,
            "Save this as main_test.go next to your solution and run: go test"
          ),
        ],
      },
    ],
    takeaways: [
      "Big-O tells you how the work grows when the input grows. It does not tell you seconds.",
      "A loop inside a loop multiplies. Loops one after another add. Plain numbers and small parts are ignored.",
      "Memory has a cost too. A map often turns O(n²) time into O(n) time by using O(n) memory.",
      "The input limit in a problem tells you which speed to aim for.",
      "Follow the routine: say it, try an example, brute force, find the repeated work, code, test.",
    ],
    exercises: [
      {
        prompt:
          "A loop runs over n items. Inside it, a second loop always runs exactly 5 times. What is the time cost?",
        hint: "The total is n × 5. Now use the rule about ignoring plain numbers.",
      },
      {
        prompt:
          "A problem says n can be 200,000. Is an O(n²) solution fast enough? What about O(n log n)?",
        hint: "Work out 200,000 × 200,000 and compare it with 100 million steps per second.",
      },
      {
        prompt:
          "Write a table-driven test for a function `max(nums []int) int`. Include at least one case that you think could break it.",
        hint: "What should happen if all numbers are negative? What if the slice is empty?",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  "week-1": {
    id: "week-1",
    title: "Arrays, Two Pointers and Sliding Window",
    subtitle:
      "How Go slices really work, and three tricks that turn slow double loops into one quick pass.",
    minutes: 40,
    outcomes: [
      "Explain len, cap, and why two slices can share the same memory",
      "Solve sorted-list problems with two pointers, and explain why no answer is missed",
      "Write a fixed-size and a changing-size sliding window",
      "Use Kadane's trick to find the best running total",
    ],
    sections: [
      {
        id: "slices",
        title: "Arrays and slices in Go",
        blocks: [
          p(
            "An array is a row of boxes, each holding one value. In Go, an array has a fixed size that is part of its type: `[3]int` and `[4]int` are different types. Because of this, you rarely use arrays directly. You use a slice instead, written `[]int`. A slice is a row of boxes that can grow and shrink."
          ),
          p(
            "A slice is really a small label with three things written on it: where the boxes are stored (a pointer to a backing array), how many boxes you are using (the length, `len(s)`), and how many boxes are available before Go must find a bigger place (the capacity, `cap(s)`)."
          ),
          idea(
            "A slice is a window onto an array",
            "When you cut a piece like `nums[1:3]`, nothing is copied. You just get a new window onto the same boxes. If you change a value through one window, the other window sees the change."
          ),
          code(
            `
nums := []int{10, 20, 30, 40}
view := nums[1:3]      // a window showing 20 and 30

fmt.Println(len(view)) // 2
view[0] = 99
fmt.Println(nums)      // [10 99 30 40]  nums changed too!`,
            "Pieces of a slice share the same memory."
          ),
          p(
            "The same sharing causes a famous surprise with `append`. If there is spare room, append writes into the same boxes instead of making new ones."
          ),
          code(
            `
a := make([]int, 3, 10) // length 3, room for 10
b := append(a, 1)
c := append(a, 2)
fmt.Println(b[3], c[3]) // 2 2  both wrote into the same box`,
            "b and c are two slices over one set of boxes."
          ),
          p(
            "When you want a separate copy that does not share anything, make one on purpose with `slices.Clone(nums)` or `copy`."
          ),
          warn(
            "Always save the result of append",
            "Write `nums = append(nums, x)`. Sometimes append has to move everything to a bigger place and gives you back a new slice. If you throw the result away, your new item is lost."
          ),
        ],
      },
      {
        id: "two-pointers",
        title: "Two pointers",
        blocks: [
          p(
            "A pointer here just means an index, a number that says 'I am looking at this position'. Two pointers means we use two such numbers at the same time."
          ),
          p(
            "Problem: in a sorted slice, find two numbers that add up to a target. The slow way is to try every pair, which is O(n²). But the slice is sorted, and that is useful information we should not waste."
          ),
          p(
            "Put one pointer `l` (left) at the start, where the smallest number is. Put another pointer `r` (right) at the end, where the biggest number is. Add the two numbers. If the sum is too small, we need a bigger number, so move `l` to the right. If the sum is too big, move `r` to the left. Every step removes one position for good, so we take at most n steps."
          ),
          code(
            `
func twoSumSorted(nums []int, target int) (int, int, bool) {
	l, r := 0, len(nums)-1
	for l < r {
		sum := nums[l] + nums[r]
		switch {
		case sum == target:
			return l, r, true
		case sum < target:
			l++ // too small: we need a bigger left number
		default:
			r-- // too big: we need a smaller right number
		}
	}
	return -1, -1, false
}`,
            "O(n) time, O(1) space."
          ),
          trace(
            "nums = [1, 3, 4, 6, 8, 11], target = 10",
            ["l", "r", "nums[l] + nums[r]", "What we do"],
            [
              ["0", "5", "1 + 11 = 12", "too big, move r left"],
              ["0", "4", "1 + 8 = 9", "too small, move l right"],
              ["1", "4", "3 + 8 = 11", "too big, move r left"],
              ["1", "3", "3 + 6 = 9", "too small, move l right"],
              ["2", "3", "4 + 6 = 10", "found it"],
            ]
          ),
          h("Why we never skip the answer"),
          p(
            "Say the sum is too small. `nums[r]` is the biggest number we still have. So even with the biggest partner, `nums[l]` is not enough. That means `nums[l]` can never be part of the answer, and it is safe to throw it away by moving `l`. The same thinking works for `r`. When you can explain why a step is safe, you can trust your code. This kind of reason is called an invariant: something that stays true all the time."
          ),
          p(
            "Two pointers can also reverse a list in place. The pointers swap their values and walk toward each other."
          ),
          code(
            `
func reverse(s []byte) {
	for l, r := 0, len(s)-1; l < r; l, r = l+1, r-1 {
		s[l], s[r] = s[r], s[l]
	}
}`
          ),
          tip(
            "When to think of it",
            "Think of two pointers when the list is sorted, when you need a pair that meets a condition, or when you compare both ends (like checking a palindrome). If the list is not sorted, you can sort it first for O(n log n), unless you need the original positions."
          ),
        ],
      },
      {
        id: "sliding-window",
        title: "Sliding window",
        blocks: [
          p(
            "A sliding window is a part of the slice from position `left` to position `right`. Picture a small frame sliding along a long strip. You add one new item on the right, remove old items on the left when needed, and keep an answer up to date. The big idea: never count the whole window again from the start."
          ),
          h("A window of fixed size"),
          p(
            "Task: find the biggest sum of any k numbers in a row. The slow way adds k numbers for every start, which costs O(n × k). The quick way: when the window moves one step, one number enters and one number leaves. So the new sum is the old sum, plus the number that came in, minus the number that left."
          ),
          code(
            `
func maxSumK(nums []int, k int) int {
	if k <= 0 || k > len(nums) {
		return 0
	}
	window := 0
	for i := 0; i < k; i++ {
		window += nums[i] // sum of the first window
	}
	best := window
	for i := k; i < len(nums); i++ {
		window += nums[i] - nums[i-k] // add the new one, remove the old one
		best = max(best, window)
	}
	return best
}`,
            "O(n) time, O(1) space. The built-in max needs Go 1.21 or newer."
          ),
          trace(
            "nums = [2, 1, 5, 1, 3, 2], k = 3",
            ["Window", "Sum", "Best so far"],
            [
              ["[2, 1, 5]", "8", "8"],
              ["[1, 5, 1]", "7", "8"],
              ["[5, 1, 3]", "9", "9"],
              ["[1, 3, 2]", "6", "9"],
            ]
          ),
          h("A window that changes size"),
          p(
            "Sometimes the size of the window is the thing you want to find. Task: the longest piece of a string with no repeated letter. Move `right` forward one letter at a time. If the new letter is already inside the window, move `left` to just after the old copy of that letter. Now the window is valid again."
          ),
          code(
            `
func lengthOfLongestSubstring(s string) int {
	last := map[byte]int{} // letter -> the last position we saw it
	left, best := 0, 0
	for right := 0; right < len(s); right++ {
		if idx, ok := last[s[right]]; ok && idx >= left {
			left = idx + 1 // jump past the old copy
		}
		last[s[right]] = right
		best = max(best, right-left+1)
	}
	return best
}`,
            "O(n) time. This treats the string as bytes, which is fine for English letters."
          ),
          p(
            "There is a pointer moving inside a loop, but both `left` and `right` only ever move forward. Each can move at most n times, so the total work is at most 2n steps. That is O(n)."
          ),
          idea(
            "A window needs a rule",
            "Before you code a window, finish this sentence: 'The window is valid when ...'. In the example above: valid when no letter repeats. All the moves of `left` exist only to make that sentence true again."
          ),
        ],
      },
      {
        id: "kadane",
        title: "Kadane's trick: the best running total",
        blocks: [
          p(
            "Task: you have numbers that can be negative. Find the group of neighbouring numbers with the biggest sum. Trying every start and end is O(n²) or worse."
          ),
          p(
            "Here is the quick way. Walk from left to right and remember `cur`: the best sum of a group that ends right here. At each new number you have two choices. Choice 1: add it to the group you already have. Choice 2: forget the old group and start fresh from this number. Pick the better one: `cur = max(n, cur + n)`. Along the way, remember the biggest `cur` you ever saw."
          ),
          code(
            `
func maxSubArray(nums []int) int {
	best, cur := nums[0], nums[0]
	for _, n := range nums[1:] {
		cur = max(n, cur+n) // keep the old group, or start fresh?
		best = max(best, cur)
	}
	return best
}`,
            "O(n) time, O(1) space. This assumes nums is not empty."
          ),
          trace(
            "nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]",
            ["n", "cur", "best"],
            [
              ["-2", "-2", "-2"],
              ["1", "1 (start fresh)", "1"],
              ["-3", "-2", "1"],
              ["4", "4 (start fresh)", "4"],
              ["-1", "3", "4"],
              ["2", "5", "5"],
              ["1", "6", "6"],
              ["-5", "1", "6"],
              ["4", "5", "6"],
            ]
          ),
          p(
            "The best group is [4, -1, 2, 1] with sum 6. Notice what we did: we carried one small piece of information forward and made one simple decision at each step. You will see this idea again in dynamic programming."
          ),
        ],
      },
    ],
    takeaways: [
      "A slice is a window over some boxes in memory. Pieces share memory, so clone when you want a separate copy.",
      "Two pointers work when moving one pointer can never skip the answer. Write down why.",
      "A sliding window keeps a running value and updates it, instead of counting again from scratch.",
      "Pointers only move forward, so a window is O(n) even with a loop inside a loop.",
      "Kadane's trick keeps one running value and decides each time: continue or start fresh.",
    ],
    exercises: [
      {
        prompt:
          "Write `removeDuplicates(nums []int) int`. It removes repeated values from a sorted slice in place and returns the new length. Use one slow pointer and one fast pointer.",
        hint: "The slow pointer marks where the next different value should go. The fast pointer runs ahead and looks for it.",
      },
      {
        prompt:
          "Container with most water: you are given heights of lines. Pick two lines that hold the most water between them.",
        hint: "Start with the two outer lines (the widest pair). Which pointer should move? Why can moving the taller line never help?",
      },
      {
        prompt:
          "In the longest-unique-substring code, why do we check `idx >= left`?",
        hint: "The map can remember a letter from a part of the string that is already outside the window.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  "week-2": {
    id: "week-2",
    title: "Hash Maps and Sets",
    subtitle:
      "Write down what you have already seen, so that finding it again takes one quick look instead of a long search.",
    minutes: 35,
    outcomes: [
      "Choose the key and the value of a map before you write any code",
      "Use the comma-ok form to tell 'not there' apart from 'zero'",
      "Build sets and counters in Go",
      "Use prefix sums with a map to count groups of numbers",
    ],
    sections: [
      {
        id: "maps",
        title: "What a hash map gives you",
        blocks: [
          p(
            "A map stores pairs. Each pair has a key (the thing you look up) and a value (what you remember about it). Think of a dictionary: the word is the key, the meaning is the value. The great thing about a map is that finding, adding or removing a key takes about one step on average, even if the map holds a million keys. We write this as O(1) average time."
          ),
          p(
            "This changes how you solve problems. Often your slow solution says: 'for each item, search through all the other items to find something'. Ask yourself instead: can I remember something about the earlier items, and look it up in one step? That replaces the inner loop with a map lookup. A typical result: O(n²) becomes O(n), and you pay with O(n) memory."
          ),
          idea(
            "Decide the key and the value first",
            "Before writing code, say this out loud: 'The key is the thing I will ask about. The value is what I remember about it.' For Two Sum, the key is a number I might need later, and the value is where I saw it (its index)."
          ),
          h("The comma-ok check"),
          p(
            "In Go, if you read a key that is not in the map, you do not get an error. You get the zero value for that type, which is 0 for numbers. That is handy for counting. But it also means 'not in the map' looks the same as 'the value is 0'. The two-value form fixes this: the second value, `ok`, tells you if the key was really there."
          ),
          code(
            `
ages := map[string]int{"asha": 0}

v := ages["ravi"]          // 0, but ravi is not in the map
v, ok := ages["ravi"]      // v == 0, ok == false  (not there)
v, ok = ages["asha"]       // v == 0, ok == true   (there, and the value is 0)

if _, exists := ages["asha"]; exists {
	// the key is in the map
}`
          ),
        ],
      },
      {
        id: "two-sum",
        title: "The model problem: Two Sum",
        blocks: [
          p(
            "You get a slice of numbers and a target. Return the positions of two numbers that add up to the target. The slow way tries every pair, which is O(n²)."
          ),
          p(
            "Look at one number `n`. Which partner does it need? `target - n`. If we already met that partner earlier, we are done. So as we walk through the slice, we write every number into a map together with its position. For each new number, we simply ask the map: 'is my partner in there?'"
          ),
          code(
            `
func twoSum(nums []int, target int) []int {
	seen := map[int]int{} // number -> position where we saw it
	for i, n := range nums {
		if j, ok := seen[target-n]; ok {
			return []int{j, i} // the partner was seen earlier at j
		}
		seen[n] = i
	}
	return nil
}`,
            "O(n) time, O(n) space."
          ),
          trace(
            "nums = [2, 7, 11, 15], target = 9",
            ["i", "n", "Partner needed", "In the map?", "Map afterwards"],
            [
              ["0", "2", "7", "no", "{2: 0}"],
              ["1", "7", "2", "yes, at position 0", "return [0, 1]"],
            ]
          ),
          warn(
            "Look first, then write",
            "We look for the partner before we put the current number in the map. If we wrote first, a number could pair with itself. Example: target 6 and a single 3 would wrongly give an answer."
          ),
        ],
      },
      {
        id: "sets-and-counts",
        title: "Sets and counters",
        blocks: [
          p("Two kinds of maps are so common that they have their own names."),
          list([
            "A set answers 'have I seen this before?'. In Go you can use `map[T]struct{}` (an empty struct uses no memory) or `map[T]bool` (easier to read).",
            "A counter (also called a frequency map) answers 'how many times?'. The value is a count. `freq[x]++` works even the first time, because a missing key starts at 0.",
          ]),
          code(
            `
// Set: does the slice have a repeated number?
func containsDuplicate(nums []int) bool {
	seen := map[int]struct{}{}
	for _, n := range nums {
		if _, ok := seen[n]; ok {
			return true
		}
		seen[n] = struct{}{}
	}
	return false
}

// Counter: are two words anagrams? (same letters, different order)
// This version expects only lowercase letters a to z.
func isAnagram(s, t string) bool {
	if len(s) != len(t) {
		return false
	}
	var count [26]int // one counter for each letter
	for i := 0; i < len(s); i++ {
		count[s[i]-'a']++ // letters of s add one
		count[t[i]-'a']-- // letters of t remove one
	}
	for _, c := range count {
		if c != 0 {
			return false
		}
	}
	return true
}`,
            "When there are only a few possible keys (like 26 letters), a plain array of counters is simpler and faster than a map."
          ),
          p(
            "In Go, an array can be used as a map key, but a slice cannot. This gives a neat trick for grouping anagrams: count the letters of each word, and use that array of counts as the key. Words with the same letters get the same key."
          ),
          code(
            `
func groupAnagrams(words []string) [][]string {
	groups := map[[26]int][]string{}
	for _, w := range words {
		var key [26]int
		for i := 0; i < len(w); i++ {
			key[w[i]-'a']++
		}
		groups[key] = append(groups[key], w)
	}
	result := make([][]string, 0, len(groups))
	for _, g := range groups {
		result = append(result, g)
	}
	return result
}`,
            "Slices cannot be map keys, but arrays can."
          ),
        ],
      },
      {
        id: "prefix-sums",
        title: "Prefix sums with a map",
        blocks: [
          p(
            "Task: count the groups of neighbouring numbers whose sum is exactly k. First, an idea. A prefix sum is the total of all numbers from the start up to some position. The sum of a group in the middle equals one prefix sum minus an earlier prefix sum."
          ),
          p(
            "So while walking through the slice, suppose our current prefix is `prefix`. If an earlier prefix equals `prefix - k`, then the numbers after that earlier spot, up to here, add up to exactly `k`. We keep a counter map of all earlier prefixes. The number of matches in the map is the number of groups that end here."
          ),
          code(
            `
func subarraySum(nums []int, k int) int {
	count, prefix := 0, 0
	seen := map[int]int{0: 1} // before we start, the prefix is 0 (seen once)
	for _, n := range nums {
		prefix += n
		count += seen[prefix-k] // how many earlier prefixes match?
		seen[prefix]++
	}
	return count
}`,
            "O(n) time, O(n) space."
          ),
          trace(
            "nums = [1, 2, 3], k = 3",
            ["n", "prefix", "Earlier prefixes equal to prefix - 3", "count"],
            [
              ["1", "1", "-2: none", "0"],
              [
                "2",
                "3",
                "0: one (the start, before any number)",
                "1  (the group [1, 2])",
              ],
              ["3", "6", "3: one", "2  (the group [3])"],
            ]
          ),
          p(
            "The part beginners forget is the starting value `{0: 1}`. It stands for 'before we took any number, the prefix was 0'. Without it, groups that begin at the very first number would never be counted."
          ),
        ],
      },
      {
        id: "pitfalls",
        title: "Traps to know",
        blocks: [
          list([
            "Writing into a nil map crashes your program (a panic). Create the map first with `make(map[K]V)` or a literal like `map[string]int{}`.",
            "The order you get when looping over a map is random, on purpose. If you need an order, collect the keys and sort them.",
            "Keys must be comparable: numbers, strings, structs and arrays work. Slices and maps do not.",
            "A map uses memory. Use it when it saves you from searching again and again, not by habit.",
          ]),
        ],
      },
    ],
    takeaways: [
      "A map remembers earlier work, so later work is one lookup instead of one long search.",
      "Say the key and the value before you code.",
      "Use comma-ok whenever 0 could be a real stored value.",
      "A set answers 'seen it?', a counter answers 'how many?', and prefix sums with a map count groups.",
      "Look first, then write, when a number could pair with itself.",
    ],
    exercises: [
      {
        prompt:
          "Find the first letter in a string that appears only once, and return its position (or -1).",
        hint: "First pass: count every letter. Second pass: find the first letter whose count is 1.",
      },
      {
        prompt:
          "In an unsorted slice, find the length of the longest run of consecutive numbers (like 4, 5, 6, 7) in O(n).",
        hint: "Put all numbers in a set. Only start counting from a number whose previous number `n-1` is NOT in the set.",
      },
      {
        prompt:
          "Why does `subarraySum` need `seen := map[int]int{0: 1}`? Test it with nums = [3] and k = 3.",
        hint: "Trace the code twice: once with the starting value, once without it.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  "week-3": {
    id: "week-3",
    title: "Stacks, Queues and Linked Lists",
    subtitle:
      "Three structures that are defined by one thing: which item comes out first.",
    minutes: 40,
    outcomes: [
      "Choose between a stack and a queue by asking which item you need next",
      "Build both using a Go slice",
      "Reverse and merge linked lists without losing any node",
      "Find a loop in a linked list with a slow and a fast pointer",
    ],
    sections: [
      {
        id: "stack",
        title: "Stacks: last in, first out",
        blocks: [
          p(
            "A stack is like a pile of plates. You put a plate on top, and you can only take a plate from the top. So the plate you put last is the first one you take. There are two actions: push (put on top) and pop (take from the top). Both are O(1)."
          ),
          p(
            "In Go, a slice makes a perfect stack. Push is `append`. Pop is cutting off the last item."
          ),
          code(
            `
stack := []int{}
stack = append(stack, 1)            // push 1
stack = append(stack, 2)            // push 2
top := stack[len(stack)-1]          // peek (look at the top): 2
stack = stack[:len(stack)-1]        // pop (remove the top)`
          ),
          p(
            "Use a stack when the thing you must handle next is the newest thing that is not finished yet. The classic example is matching brackets. Each closing bracket must match the most recent opening bracket that is still open."
          ),
          code(
            `
func isValid(s string) bool {
	pairs := map[byte]byte{')': '(', ']': '[', '}': '{'} // closer -> its opener
	stack := make([]byte, 0, len(s))
	for i := 0; i < len(s); i++ {
		c := s[i]
		if open, isCloser := pairs[c]; isCloser {
			if len(stack) == 0 || stack[len(stack)-1] != open {
				return false // no opener, or the wrong opener
			}
			stack = stack[:len(stack)-1] // matched: remove the opener
		} else {
			stack = append(stack, c) // an opener: push it
		}
	}
	return len(stack) == 0 // all openers must be closed
}`,
            "O(n) time, O(n) space."
          ),
          trace(
            's = "([)]"',
            ["Character", "What happens", "Stack afterwards"],
            [
              ["(", "opener, push it", "("],
              ["[", "opener, push it", "( ["],
              [
                ")",
                "closer. The top is [, but we need (. No match, so return false",
                "invalid",
              ],
            ]
          ),
          warn(
            "Check if it is empty before you look",
            "Reading `stack[len(stack)-1]` on an empty stack crashes your program. Always check `len(stack) == 0` first. At the end, also check that the stack is empty, or the text '(((' would be accepted."
          ),
        ],
      },
      {
        id: "queue",
        title: "Queues: first in, first out",
        blocks: [
          p(
            "A queue is a line at a shop. New people join at the back. The person who has waited longest leaves from the front. First in, first out. Queues power breadth-first search, which you will use in the graph chapter."
          ),
          p(
            "A simple Go queue is a slice plus a number called `head` that points to the front. Instead of cutting items off the front, we just move `head` forward."
          ),
          code(
            `
queue := []int{start}
for head := 0; head < len(queue); head++ {
	node := queue[head] // the person at the front of the line
	// handle node, then add new work to the back:
	// queue = append(queue, next)
}`,
            "The loop re-checks len(queue) every time, so items added during the loop are also visited."
          ),
          tip(
            "How to choose",
            "Ask: which item do I need next? The newest unfinished one means a stack. The oldest waiting one means a queue. Undo, nested things and backtracking use stacks. Going level by level and finding the fewest steps use queues."
          ),
        ],
      },
      {
        id: "linked-lists",
        title: "Linked lists and the pointer dance",
        blocks: [
          p(
            "A linked list is like a treasure hunt. Each clue (a node) holds a value and tells you where the next clue is (a pointer). The nodes can be anywhere in memory. You cannot jump straight to the 5th node. You must start at the head and walk 5 steps. So reaching the k-th node costs O(k). The good part: if you are already standing at a spot, changing the links there costs only O(1)."
          ),
          code(
            `
type ListNode struct {
	Val  int
	Next *ListNode // points to the next node, or nil at the end
}`
          ),
          p(
            "Nearly every linked-list bug has the same cause: you changed a pointer before saving where it was pointing. Reversing a list shows the right habit. Use three bookmarks: `prev` (the part already reversed), `curr` (the node we are fixing now), and `next` (saved before we change anything)."
          ),
          code(
            `
func reverseList(head *ListNode) *ListNode {
	var prev *ListNode
	curr := head
	for curr != nil {
		next := curr.Next // 1. save the rest of the list first
		curr.Next = prev  // 2. turn this arrow backwards
		prev = curr       // 3. move prev forward
		curr = next       // 4. move curr forward
	}
	return prev
}`,
            "O(n) time, O(1) space."
          ),
          trace(
            "List 1 → 2 → 3",
            ["Step", "prev", "curr", "The list after rewiring"],
            [
              ["start", "nil", "1", ""],
              ["1", "1", "2", "1 → nil"],
              ["2", "2", "3", "2 → 1 → nil"],
              ["3", "3", "nil", "3 → 2 → 1 → nil, so return prev"],
            ]
          ),
          h("The dummy node trick"),
          p(
            "When you build a new list, the first node is awkward, because there is no earlier node to attach it to. A dummy node solves this. It is a fake node at the start. You attach everything after it, and at the end you return `dummy.Next`, which skips the fake node."
          ),
          code(
            `
func mergeTwoLists(a, b *ListNode) *ListNode {
	dummy := &ListNode{} // fake first node
	tail := dummy        // tail is where we attach the next node
	for a != nil && b != nil {
		if a.Val <= b.Val {
			tail.Next = a
			a = a.Next
		} else {
			tail.Next = b
			b = b.Next
		}
		tail = tail.Next
	}
	if a != nil {
		tail.Next = a // one list is finished: attach what is left of the other
	} else {
		tail.Next = b
	}
	return dummy.Next
}`,
            "Merges two sorted lists in O(n + m) time and O(1) extra space."
          ),
          h("Slow and fast pointers"),
          p(
            "How do you find out if a list has a loop? Use two runners. The slow one moves one step at a time. The fast one moves two steps. If there is a loop, the fast runner will catch up with the slow runner, like two people running on a round track. If there is no loop, the fast runner simply reaches the end."
          ),
          code(
            `
func hasCycle(head *ListNode) bool {
	slow, fast := head, head
	for fast != nil && fast.Next != nil {
		slow = slow.Next
		fast = fast.Next.Next
		if slow == fast {
			return true // they met, so there is a loop
		}
	}
	return false
}`,
            "O(n) time, O(1) space. The same idea finds the middle of a list."
          ),
          warn(
            "Always think about nil",
            "An empty list is `head == nil`. Check for it, and test lists with one and two nodes. Before you write `x.Next.Next`, make sure that `x` and `x.Next` are not nil."
          ),
        ],
      },
    ],
    takeaways: [
      "Stack: the newest unfinished item first. Queue: the oldest waiting item first.",
      "A Go slice is enough for both. Use a head number for the queue.",
      "In a linked list, save the next pointer before you change any link.",
      "A dummy node removes the special case of an empty list when building a new list.",
      "Slow and fast pointers find loops and middles using almost no extra memory.",
    ],
    exercises: [
      {
        prompt:
          "Build a `MinStack` where push, pop and getMin (the smallest value) are all O(1).",
        hint: "With each item, also store the smallest value at or below it. Or keep a second stack of minimums.",
      },
      {
        prompt:
          "Find the middle node of a linked list using a slow and a fast pointer.",
        hint: "When `fast` reaches the end, where is `slow`? Try lists with an odd and an even number of nodes.",
      },
      {
        prompt:
          "Remove the n-th node from the end of a list, going through the list only once.",
        hint: "Start two pointers with a gap of n nodes between them. Use a dummy node in case the head must be removed.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  "week-4": {
    id: "week-4",
    title: "Trees and Heaps",
    subtitle:
      "Solve problems on branching shapes using recursion, visit them level by level, and use a container that always knows its smallest item.",
    minutes: 45,
    outcomes: [
      "Write a recursive tree function after saying clearly what it returns",
      "Print a tree in pre-order, in-order, post-order and level-order",
      "Use the binary search tree rule to check or search a tree",
      "Solve 'top k' problems with Go's container/heap",
    ],
    sections: [
      {
        id: "trees",
        title: "Trees and thinking recursively",
        blocks: [
          p(
            "A tree is like a family tree or a folder structure. It starts at one node called the root. Each node can have children below it. There are no loops. In a binary tree, every node has at most two children, called left and right."
          ),
          code(
            `
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}`
          ),
          p(
            "Recursion means a function that calls itself on a smaller version of the problem. Trees fit this perfectly: the left child is the root of a smaller tree, and so is the right child. This gives a recipe that works for almost every tree problem."
          ),
          olist([
            "Decide exactly what your function returns for the tree that starts at `node`.",
            "Handle the base case: `node == nil` (an empty tree).",
            "Trust that your function gives the right answer for the left and right subtrees.",
            "Combine those two answers with the current node to build your answer.",
          ]),
          p(
            "Example: the depth of a tree. For an empty tree, the depth is 0. For any other node, the depth is 1 plus the bigger depth of its two subtrees."
          ),
          code(
            `
func maxDepth(node *TreeNode) int {
	if node == nil {
		return 0
	}
	return 1 + max(maxDepth(node.Left), maxDepth(node.Right))
}`,
            "O(n) time, because each node is visited once. O(h) memory for waiting calls, where h is the height of the tree."
          ),
          trace(
            "Tree: node 1 has children 2 and 3",
            ["Call", "Returns"],
            [
              ["maxDepth(nil)", "0"],
              ["maxDepth(2)", "1 + max(0, 0) = 1"],
              ["maxDepth(3)", "1 + max(0, 0) = 1"],
              ["maxDepth(1)", "1 + max(1, 1) = 2"],
            ]
          ),
          idea(
            "Write down what the function returns",
            "Most tree bugs come from not being clear about this. Say it in one sentence: 'maxDepth returns the number of nodes on the longest path from this node down to a leaf.' Once you have that sentence, the code almost writes itself."
          ),
          p(
            "The height h of the tree matters. A well-balanced tree has height about log n. A tree that is one long chain has height n, and then recursion uses O(n) memory."
          ),
        ],
      },
      {
        id: "dfs-traversals",
        title: "Depth-first traversals",
        blocks: [
          p(
            "A traversal means visiting every node once. In a depth-first traversal, you go all the way down one branch before coming back. There are three standard orders. They differ only in when you handle the current node, compared with its children."
          ),
          list([
            "Pre-order: node, then left, then right. Useful for copying a tree.",
            "In-order: left, then node, then right. On a binary search tree, this gives the values in sorted order.",
            "Post-order: left, then right, then node. Useful when a node needs its children's answers first, like computing sizes.",
          ]),
          code(
            `
func inorder(node *TreeNode, out *[]int) {
	if node == nil {
		return
	}
	inorder(node.Left, out)
	*out = append(*out, node.Val) // handle the node between left and right
	inorder(node.Right, out)
}`,
            "Move the append line before the two calls for pre-order, or after them for post-order."
          ),
          trace(
            "Tree: 1 has left child 2 (which has left child 4) and right child 3",
            ["Order", "Nodes visited"],
            [
              ["Pre-order", "1, 2, 4, 3"],
              ["In-order", "4, 2, 1, 3"],
              ["Post-order", "4, 2, 3, 1"],
              ["Level-order", "1, 2, 3, 4"],
            ]
          ),
        ],
      },
      {
        id: "bfs-levels",
        title: "Level-order traversal with a queue",
        blocks: [
          p(
            "Level-order visits depth 0 first, then depth 1, then depth 2, and so on, like reading a tree row by row. This is called breadth-first search, and it uses a queue. To group nodes by level, note the size of the queue at the start of each round. Exactly that many nodes belong to the current level."
          ),
          code(
            `
func levelOrder(root *TreeNode) [][]int {
	if root == nil {
		return nil
	}
	var result [][]int
	queue := []*TreeNode{root}
	for len(queue) > 0 {
		size := len(queue) // how many nodes are on this level
		level := make([]int, 0, size)
		for i := 0; i < size; i++ {
			node := queue[0]
			queue = queue[1:]
			level = append(level, node.Val)
			if node.Left != nil {
				queue = append(queue, node.Left)
			}
			if node.Right != nil {
				queue = append(queue, node.Right)
			}
		}
		result = append(result, level)
	}
	return result
}`,
            "O(n) time, O(w) memory where w is the widest level."
          ),
          tip(
            "DFS or BFS?",
            "Use depth-first for questions about paths, heights, and combining answers from subtrees. Use breadth-first when the question is about levels, the nearest node, or the fewest steps."
          ),
        ],
      },
      {
        id: "bst",
        title: "Binary search trees",
        blocks: [
          p(
            "A binary search tree (BST) has one extra rule. For every node, everything in its left subtree is smaller, and everything in its right subtree is bigger. This rule lets you search fast: if the target is smaller, go left. If it is bigger, go right. You throw away half of the tree each time. In a balanced tree this is O(log n)."
          ),
          p(
            "A common mistake when checking a BST is to compare each node only with its own children. That misses cases where a node deep down breaks a rule set by a faraway ancestor. The right way is to pass down the range of values that each node is allowed to have."
          ),
          code(
            `
func isValidBST(root *TreeNode) bool {
	return valid(root, math.MinInt, math.MaxInt)
}

// valid checks that every value in this subtree is strictly between lo and hi.
func valid(n *TreeNode, lo, hi int) bool {
	if n == nil {
		return true
	}
	if n.Val <= lo || n.Val >= hi {
		return false
	}
	return valid(n.Left, lo, n.Val) && valid(n.Right, n.Val, hi)
}`,
            "Going left makes the upper limit smaller. Going right makes the lower limit bigger."
          ),
          warn(
            "Very extreme values",
            "This version wrongly rejects a node whose value equals `math.MinInt` or `math.MaxInt`, because the limits are compared strictly. For normal practice problems this never matters. To be fully safe, pass the limits as `*int` and use `nil` to mean 'no limit yet'."
          ),
        ],
      },
      {
        id: "heaps",
        title: "Heaps and top-k",
        blocks: [
          p(
            "A heap is a container that always keeps the smallest item (a min-heap) or the biggest item (a max-heap) ready for you at the top. Looking at the top is O(1). Adding or removing is O(log n). Use a heap when you keep needing 'the best item left' but you do not need everything sorted."
          ),
          p(
            "Go already has the heap algorithm in `container/heap`. You only provide the data type, with five small methods."
          ),
          code(
            `
import "container/heap"

type IntHeap []int

func (h IntHeap) Len() int           { return len(h) }
func (h IntHeap) Less(i, j int) bool { return h[i] < h[j] } // smaller first = min-heap
func (h IntHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }

func (h *IntHeap) Push(x any) { *h = append(*h, x.(int)) }
func (h *IntHeap) Pop() any {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[:n-1]
	return x
}`,
            "Change Less to h[i] > h[j] to get a max-heap. Always call heap.Push and heap.Pop, never the Push and Pop methods directly."
          ),
          h("The top-k pattern"),
          p(
            "To find the k-th biggest number, keep a min-heap that holds at most k numbers. Each time it holds more than k, remove the smallest one. What is left are the k biggest numbers you have seen. The smallest of those, sitting at the top, is the k-th biggest."
          ),
          code(
            `
func findKthLargest(nums []int, k int) int {
	h := &IntHeap{}
	for _, n := range nums {
		heap.Push(h, n)
		if h.Len() > k {
			heap.Pop(h) // throw out the smallest
		}
	}
	return (*h)[0] // the top is the k-th largest
}`,
            "O(n log k) time, O(k) space. Much better than sorting everything when k is small."
          ),
          trace(
            "nums = [3, 2, 1, 5, 6, 4], k = 2",
            ["Number added", "Heap after removing extras", "Note"],
            [
              ["3", "[3]", ""],
              ["2", "[2, 3]", ""],
              [
                "1",
                "[2, 3]",
                "size became 3, which is more than 2, so 1 was removed",
              ],
              ["5", "[3, 5]", "2 was removed"],
              ["6", "[5, 6]", "3 was removed"],
              ["4", "[5, 6]", "4 was removed. The top is 5, the 2nd biggest"],
            ]
          ),
          warn(
            "Min-heap for the biggest, max-heap for the smallest",
            "It feels backwards, but it makes sense. The heap holds your k current winners. The top is the weakest winner, which is exactly the one you need to remove quickly when a better candidate arrives."
          ),
        ],
      },
    ],
    takeaways: [
      "For recursion on trees: say what the function returns, handle nil, trust the subtrees, then combine.",
      "Pre, in and post-order differ only in when you handle the node.",
      "Level-order uses a queue, and the size of the queue at the start of each round.",
      "Check a BST with allowed ranges, not only with the parent.",
      "A heap of size k solves 'top k' in O(n log k).",
    ],
    exercises: [
      {
        prompt:
          "Write `invertTree` that swaps the left and right child of every node.",
        hint: "Swap the two children of the current node, then call the function on both children.",
      },
      {
        prompt:
          "Return the values you would see if you stood on the right side of a binary tree and looked at it, from top to bottom.",
        hint: "In level-order, which node is the last one on each level?",
      },
      {
        prompt:
          "Return the k points closest to the origin (0, 0), using a heap.",
        hint: "Use the squared distance (no square root needed). Keep a max-heap of size k so you can remove the farthest point.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  "week-5": {
    id: "week-5",
    title: "Graphs, DFS and BFS",
    subtitle:
      "Dots and lines, grids, and two ways to explore them without walking in circles.",
    minutes: 50,
    outcomes: [
      "Store a graph as an adjacency list",
      "See a grid as a graph and write the loop that visits the neighbours",
      "Use DFS to count groups, and BFS to find shortest paths",
      "Explain when to mark a node as visited",
      "Order tasks that depend on each other, and detect a cycle while doing it",
    ],
    sections: [
      {
        id: "what-is-a-graph",
        title: "What a graph is",
        blocks: [
          p(
            "A graph is a set of dots, called nodes (or vertices), and lines between them, called edges. Cities and roads are a graph. People and friendships are a graph. Web pages and links are a graph. Tasks and the rules 'do this before that' are a graph too. Edges can be undirected (a friendship goes both ways) or directed (a link points one way only). They can also carry a weight, like the distance of a road."
          ),
          p(
            "The most common way to store a graph is an adjacency list: for each node, a list of the nodes it connects to. Here is how to build one for an undirected graph whose nodes are numbered 0 to n-1."
          ),
          code(
            `
func buildGraph(n int, edges [][]int) [][]int {
	graph := make([][]int, n)
	for _, e := range edges {
		a, b := e[0], e[1]
		graph[a] = append(graph[a], b)
		graph[b] = append(graph[b], a) // undirected: add both directions
	}
	return graph
}`,
            "For a directed graph, add only graph[a] = append(graph[a], b)."
          ),
          p(
            "A graph can be disconnected, which means some nodes cannot reach other nodes. Each separate piece is called a connected component. So when you explore a graph, you must start from every node you have not visited yet, not only from node 0."
          ),
          idea(
            "A grid is a graph you do not need to build",
            "In a 2D grid, every cell is a node. Its edges go to the cells above, below, left and right. You do not need to build any list. You just loop over four direction steps and check that you stay inside the grid."
          ),
          code(
            `
dirs := [][2]int{{1, 0}, {-1, 0}, {0, 1}, {0, -1}} // down, up, right, left
for _, d := range dirs {
	nr, nc := r+d[0], c+d[1]
	if nr < 0 || nc < 0 || nr >= rows || nc >= cols {
		continue // this step leaves the grid
	}
	// (nr, nc) is a valid neighbour
}`
          ),
        ],
      },
      {
        id: "dfs",
        title: "Depth-first search",
        blocks: [
          p(
            "DFS walks down one path as far as it can. When it gets stuck, it goes back and tries the next option. It is like exploring a maze by always taking the next unexplored corridor. You usually write it with recursion. The one thing that stops it from walking in circles forever is a visited mark: never enter a node you have already entered."
          ),
          p(
            "A classic use is counting connected groups. Here it is for the problem Number of Islands. You get a grid of '1' (land) and '0' (water). An island is a group of land cells that touch each other. For each land cell we have not visited, we count one island and run DFS to 'sink' the whole island by turning it into water."
          ),
          code(
            `
func numIslands(grid [][]byte) int {
	if len(grid) == 0 {
		return 0
	}
	rows, cols := len(grid), len(grid[0])

	var dfs func(r, c int)
	dfs = func(r, c int) {
		if r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] != '1' {
			return // outside the grid, or not land
		}
		grid[r][c] = '0' // visited: sink this cell
		dfs(r+1, c)
		dfs(r-1, c)
		dfs(r, c+1)
		dfs(r, c-1)
	}

	count := 0
	for r := 0; r < rows; r++ {
		for c := 0; c < cols; c++ {
			if grid[r][c] == '1' {
				count++ // found a new island
				dfs(r, c)
			}
		}
	}
	return count
}`,
            "O(rows × cols) time, because each cell is entered at most once. In the worst case the waiting calls also take O(rows × cols) memory."
          ),
          warn(
            "Write recursive closures in two steps",
            "In Go, `dfs := func(...) { dfs(...) }` does not compile, because `dfs` does not exist yet inside its own body. First write `var dfs func(r, c int)`, then assign it."
          ),
          warn(
            "Mark as visited when you arrive",
            "Mark the cell the moment you enter it, before you visit its neighbours. If you wait until later, two neighbours can keep sending each other back and forth forever."
          ),
        ],
      },
      {
        id: "bfs",
        title: "Breadth-first search and shortest paths",
        blocks: [
          p(
            "BFS explores in rings, like ripples on water. First the start node, then everything one step away, then everything two steps away, and so on. It uses a queue. Because it reaches nodes in order of distance, the first time BFS reaches a node is along a shortest route, as long as every edge counts as one step."
          ),
          p(
            "Here BFS finds the fewest steps from the top-left to the bottom-right of a grid, where 0 is open and 1 is a wall. The `dist` table does two jobs: it stores the distance, and -1 means 'not visited yet'."
          ),
          code(
            `
func shortestPath(grid [][]int) int {
	rows, cols := len(grid), len(grid[0])
	if grid[0][0] == 1 || grid[rows-1][cols-1] == 1 {
		return -1
	}

	dist := make([][]int, rows)
	for i := range dist {
		dist[i] = make([]int, cols)
		for j := range dist[i] {
			dist[i][j] = -1 // -1 means not visited yet
		}
	}

	dirs := [][2]int{{1, 0}, {-1, 0}, {0, 1}, {0, -1}}
	dist[0][0] = 0
	queue := [][2]int{{0, 0}}

	for head := 0; head < len(queue); head++ {
		r, c := queue[head][0], queue[head][1]
		if r == rows-1 && c == cols-1 {
			return dist[r][c]
		}
		for _, d := range dirs {
			nr, nc := r+d[0], c+d[1]
			if nr < 0 || nc < 0 || nr >= rows || nc >= cols {
				continue
			}
			if grid[nr][nc] == 1 || dist[nr][nc] != -1 {
				continue // a wall, or already visited
			}
			dist[nr][nc] = dist[r][c] + 1 // mark it now, when we add it to the queue
			queue = append(queue, [2]int{nr, nc})
		}
	}
	return -1
}`,
            "O(rows × cols) time and space."
          ),
          idea(
            "Mark as visited when you add to the queue",
            "If you mark a node only when you take it out of the queue, the same node can be added many times by different neighbours. Marking when you add it keeps each node in the queue at most once, and the distance you stored is the shortest one."
          ),
          warn(
            "Practice problem 1091 is slightly different",
            "The code above moves in 4 directions and returns the number of moves. LeetCode's Shortest Path in Binary Matrix allows 8 directions (diagonals too) and counts cells, not moves, so its answer is the number of moves plus 1. Change the `dirs` list and the return value. The rest of the BFS stays the same."
          ),
          trace(
            "DFS or BFS: which one?",
            ["The question asks for", "Use", "Why"],
            [
              [
                "Number of regions or groups, flood fill",
                "DFS (or BFS)",
                "You only need to visit everything once",
              ],
              [
                "Fewest steps, shortest path, nearest",
                "BFS",
                "It reaches nodes in order of distance",
              ],
              [
                "Does a path exist, try all options",
                "DFS",
                "Simple recursion, good for backtracking",
              ],
              [
                "Order tasks that depend on each other",
                "BFS on in-degrees (or DFS)",
                "Topological sort, explained in the next section",
              ],
            ]
          ),
        ],
      },
      {
        id: "topological-sort",
        title: "Ordering tasks: topological sort",
        blocks: [
          p(
            "Some problems come with rules like 'you must finish Algebra before Calculus', or 'build the library before the program that uses it'. These rules make a directed graph: an arrow from A to B means 'A must come before B'. The question is: can we put all the tasks in an order that follows every arrow? If there is a cycle (A needs B, and B needs A), no such order exists."
          ),
          p(
            "Here is the idea. The in-degree of a node is the number of arrows pointing into it. In our problem, that is the number of things it is still waiting for. A node with in-degree 0 is free to start right now. So: take every free node and 'finish' it. That lowers the in-degree of everything it points to. Some of those become free. Repeat. This is BFS driven by in-degrees, and it is called Kahn's algorithm."
          ),
          code(
            `
func canFinish(numCourses int, prerequisites [][]int) bool {
	graph := make([][]int, numCourses)
	indegree := make([]int, numCourses)
	for _, p := range prerequisites {
		course, pre := p[0], p[1]
		graph[pre] = append(graph[pre], course) // pre must come before course
		indegree[course]++
	}

	queue := []int{}
	for i, d := range indegree {
		if d == 0 {
			queue = append(queue, i) // free to start now
		}
	}

	taken := 0
	for head := 0; head < len(queue); head++ {
		node := queue[head]
		taken++
		for _, next := range graph[node] {
			indegree[next]--
			if indegree[next] == 0 {
				queue = append(queue, next) // it has become free
			}
		}
	}
	return taken == numCourses
}`,
            "O(V + E) time and space, where V is the number of courses and E is the number of prerequisites."
          ),
          trace(
            "numCourses = 4, prerequisites = [[1,0],[2,1],[3,1]]",
            [
              "Course taken",
              "In-degrees afterwards (courses 0, 1, 2, 3)",
              "Queue afterwards",
            ],
            [
              ["start", "0, 1, 1, 1", "[0]"],
              ["0", "0, 0, 1, 1", "[0, 1]"],
              ["1", "0, 0, 0, 0", "[0, 1, 2, 3]"],
              ["2 and 3", "0, 0, 0, 0", "all 4 taken, so the answer is true"],
            ]
          ),
          p(
            "Now a cycle: `prerequisites = [[1,0],[0,1]]`. Both courses wait for each other, so both have in-degree 1. The starting queue is empty, and `taken` stays 0. Since 0 is not equal to 2, the answer is false. Nodes that sit on a cycle never reach in-degree 0, so they are never taken."
          ),
          idea(
            "The count tells you if there is a cycle",
            "You do not need a separate cycle check. If the number of nodes you managed to take is smaller than the number of nodes in the graph, the missing ones are stuck behind a cycle."
          ),
        ],
      },
    ],
    takeaways: [
      "A graph is nodes plus edges. Store it as an adjacency list, or treat a grid as a graph without building it.",
      "A graph can be in separate pieces, so start exploring from every node you have not visited.",
      "DFS goes deep along one path and fits recursion. BFS goes in rings and uses a queue.",
      "BFS gives shortest paths when every edge costs one step.",
      "Mark visited when you arrive, never later.",
      "Topological sort takes nodes with in-degree 0 first. If some nodes are never taken, there is a cycle.",
    ],
    exercises: [
      {
        prompt:
          "Flood fill: starting from one cell, change a connected area of one colour into another colour.",
        hint: "It is the same DFS as Number of Islands, but you change the cell to the new colour instead of to water.",
      },
      {
        prompt:
          "Rotting Oranges: a grid has fresh and rotten oranges. Rotten ones make their neighbours rotten each minute. How many minutes until all are rotten?",
        hint: "Start BFS from all rotten oranges at the same time. Put them all in the queue first, then count the levels.",
      },
      {
        prompt:
          "Course Schedule: given pairs of prerequisites, can all courses be finished?",
        hint: "Use the topological sort from this chapter. If you cannot take every course, there is a cycle.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  "week-6": {
    id: "week-6",
    title: "Binary Search, Sorting and Greedy",
    subtitle:
      "Cut the search space in half, search over answers instead of lists, and make one safe choice at a time.",
    minutes: 45,
    outcomes: [
      "Write a binary search and explain why the loop is correct",
      "Find the first position where a condition becomes true",
      "Binary search on the answer using a yes/no check",
      "Sort then sweep for interval problems, and judge when a greedy choice is safe",
    ],
    sections: [
      {
        id: "binary-search",
        title: "Binary search",
        blocks: [
          p(
            "Binary search finds a value in a sorted slice by looking at the middle, then throwing away the half that cannot contain the answer. This is the phone book plan from chapter 0. Each step cuts the range in half, so a million items need only about 20 steps. That is O(log n)."
          ),
          p(
            "Keep two numbers, `lo` and `hi`, that mark where the answer could still be. Find the middle, compare, and move one of the two numbers past the middle."
          ),
          code(
            `
func search(nums []int, target int) int {
	lo, hi := 0, len(nums)-1
	for lo <= hi {
		mid := lo + (hi-lo)/2 // the middle position
		switch {
		case nums[mid] == target:
			return mid
		case nums[mid] < target:
			lo = mid + 1 // target must be on the right side
		default:
			hi = mid - 1 // target must be on the left side
		}
	}
	return -1
}`,
            "Always true: if the target is in the slice, it is somewhere in nums[lo..hi]."
          ),
          trace(
            "nums = [1, 3, 5, 7, 9], target = 7",
            ["lo", "hi", "mid", "nums[mid]", "What we do"],
            [
              ["0", "4", "2", "5", "5 < 7, so lo = 3"],
              ["3", "4", "3", "7", "found at position 3"],
            ]
          ),
          warn(
            "The usual bugs",
            "An endless loop happens when neither number moves past `mid`. Off-by-one mistakes happen when you mix the `lo <= hi` style with `hi = mid` updates. Pick one style and keep to it."
          ),
          h("Finding a boundary"),
          p(
            "Often you want the first position where something becomes true, like the first position with `nums[i] >= target`. Start `hi` one past the end and loop while `lo < hi`. This never throws away a possible answer, and `lo` ends exactly on the boundary."
          ),
          code(
            `
// lowerBound returns the first position i where nums[i] >= target,
// or len(nums) if there is none.
func lowerBound(nums []int, target int) int {
	lo, hi := 0, len(nums)
	for lo < hi {
		mid := lo + (hi-lo)/2
		if nums[mid] < target {
			lo = mid + 1
		} else {
			hi = mid // mid could be the answer, so keep it
		}
	}
	return lo
}`
          ),
        ],
      },
      {
        id: "search-on-answer",
        title: "Binary search on the answer",
        blocks: [
          p(
            "Here is the idea that makes binary search powerful. You do not need a sorted list. You need a yes/no question about a possible answer, where the results look like this: first a row of 'no', then a row of 'yes' (or the other way round). When this is true, you can binary search over the possible answers themselves."
          ),
          p(
            "Example: Koko Eating Bananas. There are piles of bananas. Koko must finish all piles within h hours. Each hour she picks one pile and eats k bananas from it. What is the smallest k that works? If speed k works, any faster speed also works. That is exactly the 'no, no, no, yes, yes, yes' shape. So we search for the smallest speed that passes the check."
          ),
          code(
            `
func minEatingSpeed(piles []int, h int) int {
	lo, hi := 1, slices.Max(piles) // eating the biggest pile in 1 hour always works
	for lo < hi {
		mid := lo + (hi-lo)/2
		if canFinish(piles, mid, h) {
			hi = mid // mid works, but a smaller speed might work too
		} else {
			lo = mid + 1 // too slow, we need to go faster
		}
	}
	return lo
}

func canFinish(piles []int, speed, h int) bool {
	hours := 0
	for _, p := range piles {
		hours += (p + speed - 1) / speed // round up: a part of a pile still takes a full hour
	}
	return hours <= h
}`,
            "O(n log m) where m is the size of the biggest pile."
          ),
          trace(
            "piles = [3, 6, 7, 11], h = 8",
            ["lo", "hi", "mid", "Hours needed", "Result"],
            [
              ["1", "11", "6", "1+1+2+2 = 6", "fine, so hi = 6"],
              ["1", "6", "3", "1+2+3+4 = 10", "too slow, so lo = 4"],
              ["4", "6", "5", "1+2+2+3 = 8", "fine, so hi = 5"],
              ["4", "5", "4", "1+2+2+3 = 8", "fine, so hi = 4"],
              ["4", "4", "", "", "the answer is 4"],
            ]
          ),
          idea(
            "Spot it by the words",
            "Phrases like 'minimum speed', 'smallest capacity', 'largest possible minimum' or 'earliest day' often mean binary search on the answer. Write the check function first. The search loop is always the same."
          ),
        ],
      },
      {
        id: "sort-sweep",
        title: "Sort, then sweep",
        blocks: [
          p(
            "Sorting costs O(n log n), but it often turns a messy problem into a simple left-to-right pass. Interval problems are the best example. An interval is a range like [1, 3]. If the intervals are sorted by their start, an overlap can only happen with the interval we handled just before."
          ),
          code(
            `
func merge(intervals [][]int) [][]int {
	if len(intervals) == 0 {
		return nil
	}
	slices.SortFunc(intervals, func(a, b []int) int {
		return a[0] - b[0] // sort by start
	})
	merged := [][]int{intervals[0]}
	for _, iv := range intervals[1:] {
		last := merged[len(merged)-1]
		if iv[0] <= last[1] {
			last[1] = max(last[1], iv[1]) // they overlap: stretch the last interval
		} else {
			merged = append(merged, iv) // a gap: start a new interval
		}
	}
	return merged
}`,
            "O(n log n) time. Note: sorting changes the caller's slice."
          ),
          trace(
            "[[1, 3], [2, 6], [8, 10]]",
            ["Interval", "Compare with the last merged one", "merged"],
            [
              ["[1, 3]", "the first one", "[[1, 3]]"],
              ["[2, 6]", "2 <= 3, they overlap, the end becomes 6", "[[1, 6]]"],
              [
                "[8, 10]",
                "8 > 6, there is a gap, so a new interval",
                "[[1, 6], [8, 10]]",
              ],
            ]
          ),
        ],
      },
      {
        id: "greedy",
        title: "Greedy: one safe choice at a time",
        blocks: [
          p(
            "A greedy method builds the answer by always taking the choice that looks best right now, and never changing its mind. It is fast and simple. But it is only correct if you can explain why the local choice can never hurt the final answer. The usual way to explain it is an exchange argument: take any best solution, swap in the greedy choice, and show the result is no worse."
          ),
          p(
            "Example: remove as few intervals as possible so that none overlap. Sort by end time. Always keep the interval that ends earliest, because it leaves the most room for the others. Any other first choice ends later or at the same time, so swapping it for the earliest-ending one cannot create a new overlap."
          ),
          code(
            `
func eraseOverlapIntervals(intervals [][]int) int {
	if len(intervals) == 0 {
		return 0
	}
	slices.SortFunc(intervals, func(a, b []int) int {
		return a[1] - b[1] // sort by end
	})
	removed := 0
	end := intervals[0][1] // the end of the interval we keep
	for _, iv := range intervals[1:] {
		if iv[0] < end {
			removed++ // it overlaps the one we kept: remove it
		} else {
			end = iv[1] // no overlap: keep it
		}
	}
	return removed
}`
          ),
          warn(
            "Greedy needs a reason",
            "Make change for 6 with coins 1, 3 and 4. Greedy takes 4 + 1 + 1, which is three coins. But 3 + 3 is only two coins. When you cannot explain why the local choice is safe, use dynamic programming, which is the next chapter."
          ),
        ],
      },
    ],
    takeaways: [
      "Binary search cuts the range in half, and a clear rule about lo and hi keeps the loop correct.",
      "You can binary search any yes/no check with a 'no, no, yes, yes' shape, not only sorted lists.",
      "Write the check function first, then the search loop.",
      "Sort first, then sweep. This makes intervals and many pairing problems easy.",
      "Greedy needs a reason it is safe. If you cannot find one, use dynamic programming.",
    ],
    exercises: [
      {
        prompt:
          "Find the first and last position of a target in a sorted slice that has repeated values.",
        hint: "Use `lowerBound(target)` for the first, and `lowerBound(target+1) - 1` for the last.",
      },
      {
        prompt:
          "Split an array into m parts so that the biggest part sum is as small as possible (Split Array Largest Sum).",
        hint: "Binary search the biggest sum. The check function counts how many parts you need for a given limit.",
      },
      {
        prompt:
          "In two sentences, explain why sorting by start works for merging intervals, but sorting by end works for removing overlaps.",
        hint: "What question does each method ask about the interval it is looking at?",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  "week-7": {
    id: "week-7",
    title: "Dynamic Programming: One Dimension",
    subtitle:
      "Recursion that remembers its answers, and a simple recipe for solving these problems.",
    minutes: 45,
    outcomes: [
      "Notice when the same small problem is solved again and again",
      "Describe a dp state in one clear sentence",
      "Turn a recursive solution with memory into a simple loop",
      "Save memory by keeping only the last few values",
    ],
    sections: [
      {
        id: "overlap",
        title: "Why plain recursion wastes work",
        blocks: [
          p(
            "The Fibonacci numbers follow one rule: fib(n) = fib(n-1) + fib(n-2). You can write this directly as recursion, and it gives the right answer. But look at how much work it repeats. fib(5) calls fib(4) and fib(3). Then fib(4) calls fib(3) again. The same question is answered many times, and the number of calls roughly doubles with each step. That is O(2ⁿ), which is terrible."
          ),
          p(
            "Dynamic programming (DP) fixes this with one simple idea: solve each small problem only once, and write the answer down. The first way to do this is called memoisation. You keep your recursion, but before computing anything, you check a map of answers you already know."
          ),
          code(
            `
func fib(n int, memo map[int]int) int {
	if n <= 1 {
		return n
	}
	if v, ok := memo[n]; ok {
		return v // we already solved this one
	}
	memo[n] = fib(n-1, memo) + fib(n-2, memo)
	return memo[n]
}`,
            "O(n) time: each value of n is computed only once."
          ),
          idea(
            "DP fits problems with two features",
            "Feature 1, overlapping subproblems: the same small question appears many times. Feature 2, optimal substructure: the answer to the big question is built from answers to smaller questions. If the first feature is missing, plain recursion is already fine."
          ),
        ],
      },
      {
        id: "recipe",
        title: "The recipe",
        blocks: [
          p(
            "The second way is called tabulation. You fill a table from the smallest case upward with a simple loop, so there is no recursion. Both ways are the same idea. Use this five-step recipe for either one."
          ),
          olist([
            "State: finish the sentence 'dp[i] means ...' in plain words. This is the hardest and most important step.",
            "Base cases: the smallest values of i, where you know the answer without thinking.",
            "Transition: how to build dp[i] from smaller values. This is the heart of the solution.",
            "Order: fill the table so that every value you need is already filled in.",
            "Answer: which cell holds the final answer, usually dp[n].",
          ]),
          p(
            "Let us try it on Climbing Stairs. You can climb 1 or 2 steps at a time. In how many different ways can you reach step n?"
          ),
          list([
            "State: dp[i] is the number of ways to reach step i.",
            "Base cases: dp[0] = 1 (one way to stay at the bottom: do nothing), dp[1] = 1.",
            "Transition: your last move was either 1 step from i-1, or 2 steps from i-2. So dp[i] = dp[i-1] + dp[i-2].",
            "Order: left to right. Answer: dp[n].",
          ]),
          code(
            `
func climbStairs(n int) int {
	if n <= 1 {
		return 1
	}
	dp := make([]int, n+1)
	dp[0], dp[1] = 1, 1
	for i := 2; i <= n; i++ {
		dp[i] = dp[i-1] + dp[i-2]
	}
	return dp[n]
}`,
            "O(n) time, O(n) space."
          ),
          trace(
            "n = 5",
            ["i", "0", "1", "2", "3", "4", "5"],
            [["dp[i]", "1", "1", "2", "3", "5", "8"]]
          ),
          p(
            "Notice that dp[i] only needs the last two values. So we do not need the whole table. We can keep just two variables and move them forward. This lowers the memory to O(1)."
          ),
          code(
            `
func climbStairs(n int) int {
	prev2, prev1 := 1, 1
	for i := 2; i <= n; i++ {
		prev2, prev1 = prev1, prev1+prev2
	}
	return prev1
}`,
            "In Go, the right side is worked out first, so both new values use the old numbers."
          ),
        ],
      },
      {
        id: "take-or-skip",
        title: "Take or skip: House Robber",
        blocks: [
          p(
            "A thief walks along a street of houses. Each house has some money. He cannot rob two houses that are next to each other. What is the most money he can take? At each house he has a choice. Skip it: keep the best total from up to the previous house. Or take it: add its money to the best total from up to two houses back."
          ),
          list([
            "State: dp[i] is the best total using only the first i houses.",
            "Transition: dp[i] = max(dp[i-1], dp[i-2] + nums[i-1]).",
          ]),
          code(
            `
func rob(nums []int) int {
	prev2, prev1 := 0, 0 // best total two houses ago, and one house ago
	for _, n := range nums {
		prev2, prev1 = prev1, max(prev1, prev2+n)
	}
	return prev1
}`,
            "O(n) time, O(1) space."
          ),
          trace(
            "nums = [2, 7, 9, 3]",
            ["House money", "Skip (prev1)", "Take (prev2 + money)", "New best"],
            [
              ["2", "0", "0 + 2 = 2", "2"],
              ["7", "2", "0 + 7 = 7", "7"],
              ["9", "7", "2 + 9 = 11", "11"],
              ["3", "11", "7 + 3 = 10", "11"],
            ]
          ),
        ],
      },
      {
        id: "coin-change",
        title: "Many choices: Coin Change",
        blocks: [
          p(
            "You have coins of some values and an amount of money. Find the smallest number of coins that make exactly that amount, or return -1 if it is impossible. We saw that greedy can fail here, so we use DP."
          ),
          list([
            "State: dp[a] is the fewest coins needed to make the amount a.",
            "Base case: dp[0] = 0 (zero coins make zero money). Every other cell starts as 'impossible', which we write as a big number such as amount + 1.",
            "Transition: for each coin c that is not bigger than a, dp[a] = min(dp[a], dp[a-c] + 1).",
          ]),
          code(
            `
func coinChange(coins []int, amount int) int {
	dp := make([]int, amount+1)
	for a := 1; a <= amount; a++ {
		dp[a] = amount + 1 // bigger than any real answer, so it means impossible
		for _, c := range coins {
			if c <= a {
				dp[a] = min(dp[a], dp[a-c]+1)
			}
		}
	}
	if dp[amount] > amount {
		return -1
	}
	return dp[amount]
}`,
            "O(amount × number of coins) time, O(amount) space."
          ),
          trace(
            "coins = [1, 2, 5], amount = 11",
            ["a", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11"],
            [["dp[a]", "1", "1", "2", "2", "1", "2", "2", "3", "3", "2", "3"]]
          ),
          p(
            "For example, dp[11] = 3 because 11 = 5 + 5 + 1. You can trust the table: every cell only uses cells to its left, and those were already filled in."
          ),
          warn(
            "A vague state leads to a wrong transition",
            "If you cannot say exactly what dp[i] means, stop and rewrite the sentence. Most DP bugs are not typing mistakes. They happen because the state sentence and the transition do not match."
          ),
        ],
      },
    ],
    takeaways: [
      "DP is recursion plus a memory, for problems where the same small questions repeat.",
      "Always write: 'dp[i] means ...', base cases, transition, order, answer.",
      "Memoisation (top-down) and tabulation (bottom-up) are the same idea.",
      "If dp[i] needs only a few earlier cells, keep just those variables and save memory.",
      "Greedy can fail where DP works. Coin Change is the standard example.",
    ],
    exercises: [
      {
        prompt:
          "Min Cost Climbing Stairs: each step has a cost, and you may start on step 0 or step 1. Write what dp[i] means and the transition.",
        hint: "dp[i] is the lowest cost to stand on step i. You came from step i-1 or step i-2.",
      },
      {
        prompt: "Word Break: can a string be cut into words from a dictionary?",
        hint: "dp[i] is true if the first i letters can be cut into words. Try every j < i where dp[j] is true and s[j:i] is a word.",
      },
      {
        prompt:
          "Turn the memoised `fib` into a bottom-up loop with two variables. Which step reduced the memory?",
        hint: "What does fib(n) depend on? Only the last two results, so older ones can be forgotten.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  "week-8": {
    id: "week-8",
    title: "Dynamic Programming: Two Dimensions",
    subtitle: "Tables with two indices: grids, and comparing two strings.",
    minutes: 45,
    outcomes: [
      "Describe a state with two numbers and fill the table in the right order",
      "Count paths in a grid",
      "Solve Longest Common Subsequence and Longest Increasing Subsequence",
      "Debug a DP by printing a small table",
    ],
    sections: [
      {
        id: "two-indices",
        title: "When one number is not enough",
        blocks: [
          p(
            "In the last chapter the state was one number: a step, a house or an amount. Some problems need two numbers to describe a small version of the problem. A place in a grid needs a row and a column. Comparing two strings needs to know how far you are in each string. The recipe stays the same: state, base cases, transition, order, answer. The table just has two dimensions, like a spreadsheet."
          ),
          p(
            "In Go, a 2D table is a slice of slices, and you must create each row."
          ),
          code(
            `
dp := make([][]int, m+1)
for i := range dp {
	dp[i] = make([]int, n+1)
}`,
            "m+1 rows and n+1 columns, so there is room for the 'empty' base case at position 0."
          ),
        ],
      },
      {
        id: "grid-paths",
        title: "Grid paths",
        blocks: [
          p(
            "A robot starts at the top-left corner of a grid with m rows and n columns. It can only move right or down. How many different paths lead to the bottom-right corner?"
          ),
          list([
            "State: dp[i][j] is the number of ways to reach the cell in row i, column j.",
            "Base cases: every cell in the first row and the first column has exactly one way (straight along the edge).",
            "Transition: you came either from above or from the left, so dp[i][j] = dp[i-1][j] + dp[i][j-1].",
            "Order: row by row, left to right. Answer: dp[m-1][n-1].",
          ]),
          code(
            `
func uniquePaths(m, n int) int {
	dp := make([][]int, m)
	for i := range dp {
		dp[i] = make([]int, n)
		for j := range dp[i] {
			if i == 0 || j == 0 {
				dp[i][j] = 1 // the edge: only one way
			} else {
				dp[i][j] = dp[i-1][j] + dp[i][j-1]
			}
		}
	}
	return dp[m-1][n-1]
}`,
            "O(m × n) time and space."
          ),
          trace(
            "m = 3, n = 4",
            ["", "col 0", "col 1", "col 2", "col 3"],
            [
              ["row 0", "1", "1", "1", "1"],
              ["row 1", "1", "2", "3", "4"],
              ["row 2", "1", "3", "6", "10"],
            ]
          ),
          p(
            "There are 10 paths. Each cell is the cell above plus the cell to its left. Once the edges are set, the table fills itself."
          ),
        ],
      },
      {
        id: "lcs",
        title: "Comparing two strings: LCS",
        blocks: [
          p(
            "A subsequence keeps the letters in their original order but may skip some letters. A substring is different: its letters must touch each other. The Longest Common Subsequence (LCS) of two strings is the longest sequence of letters that appears in both, in order. For 'abcde' and 'ace', the answer is 'ace', which has length 3."
          ),
          list([
            "State: dp[i][j] is the LCS length of the first i letters of a and the first j letters of b.",
            "Base cases: dp[0][j] and dp[i][0] are 0, because an empty string has nothing in common with anything.",
            "If the current letters a[i-1] and b[j-1] are equal: they extend the best answer of the shorter strings, so dp[i][j] = dp[i-1][j-1] + 1.",
            "If they are different: drop a letter from one side and keep the better result, so dp[i][j] = max(dp[i-1][j], dp[i][j-1]).",
          ]),
          code(
            `
func longestCommonSubsequence(a, b string) int {
	m, n := len(a), len(b)
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
	}
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if a[i-1] == b[j-1] {
				dp[i][j] = dp[i-1][j-1] + 1
			} else {
				dp[i][j] = max(dp[i-1][j], dp[i][j-1])
			}
		}
	}
	return dp[m][n]
}`,
            "O(m × n) time and space. We use a[i-1] because row i is about the first i letters, so the i-th letter sits at position i-1."
          ),
          trace(
            'a = "abcde", b = "ace"',
            ["", '""', "a", "c", "e"],
            [
              ['""', "0", "0", "0", "0"],
              ["a", "0", "1", "1", "1"],
              ["b", "0", "1", "1", "1"],
              ["c", "0", "1", "2", "2"],
              ["d", "0", "1", "2", "2"],
              ["e", "0", "1", "2", "3"],
            ]
          ),
          tip(
            "Print the table when you are stuck",
            "For a small example, print the dp table and compare it with the table you made by hand. A wrong base case or a wrong loop order shows up right away."
          ),
        ],
      },
      {
        id: "lis",
        title: "Longest Increasing Subsequence",
        blocks: [
          p(
            "Find the length of the longest subsequence whose numbers go strictly up. This one only needs a one-dimensional table, but we put it here because it uses the same idea of comparing with everything that came before."
          ),
          list([
            "State: dp[i] is the length of the longest increasing subsequence that ends at nums[i].",
            "Base: every number alone is a subsequence of length 1.",
            "Transition: for every earlier position j with nums[j] < nums[i], we can extend it, so dp[i] = max(dp[i], dp[j] + 1).",
            "Answer: the biggest value in the whole table, because the best subsequence can end anywhere.",
          ]),
          code(
            `
func lengthOfLIS(nums []int) int {
	dp := make([]int, len(nums))
	best := 0
	for i := range nums {
		dp[i] = 1
		for j := 0; j < i; j++ {
			if nums[j] < nums[i] {
				dp[i] = max(dp[i], dp[j]+1)
			}
		}
		best = max(best, dp[i])
	}
	return best
}`,
            "O(n²) time, O(n) space. A binary search trick can make it O(n log n)."
          ),
          trace(
            "nums = [10, 9, 2, 5, 3, 7, 101, 18]",
            ["i", "nums[i]", "dp[i]", "Why"],
            [
              ["0", "10", "1", "alone"],
              ["1", "9", "1", "no smaller number before it"],
              ["2", "2", "1", "no smaller number before it"],
              ["3", "5", "2", "extends 2"],
              ["4", "3", "2", "extends 2"],
              ["5", "7", "3", "extends 5 (or 3)"],
              ["6", "101", "4", "extends 7"],
              ["7", "18", "4", "extends 7"],
            ]
          ),
          p(
            "The answer is 4, for example [2, 5, 7, 101]. Notice that the answer is the biggest value in the table, not the last value."
          ),
          warn(
            "Subsequence is not substring",
            "A substring must be made of letters that touch each other. A subsequence may skip letters. If you mix them up, the whole problem and its transition change."
          ),
        ],
      },
    ],
    takeaways: [
      "A 2D state is two numbers that describe a smaller version of the problem.",
      "Make the table one row and one column bigger, to hold the 'empty' base case.",
      "Fill the table in an order where the cells you need are already filled.",
      "LCS: equal letters extend the diagonal. Different letters take the better of up or left.",
      "Print a small table to debug.",
    ],
    exercises: [
      {
        prompt:
          "Unique Paths II: some cells are blocked. How does the transition change?",
        hint: "A blocked cell has 0 ways. Be careful with the first row and column after a block.",
      },
      {
        prompt:
          "Edit Distance: the fewest insert, delete and replace actions to turn one word into another.",
        hint: "dp[i][j] is the cost for the first i letters and first j letters. When the letters differ, take 1 + the best of the three neighbours.",
      },
      {
        prompt:
          "Why is the LCS answer at dp[m][n], but the LIS answer is the biggest value in the table?",
        hint: "What does each dp cell promise about where the subsequence ends?",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  "week-9": {
    id: "week-9",
    title: "Revision and Pattern Recognition",
    subtitle:
      "Turn what you learned into habits, so you can solve a problem you have never seen before.",
    minutes: 30,
    outcomes: [
      "Match the words of a problem to the pattern that is most likely to solve it",
      "Run a timed practice session and learn from it",
      "Keep a mistake log that really helps you improve",
      "Know what to learn next",
    ],
    sections: [
      {
        id: "recall",
        title: "Recognising versus remembering",
        blocks: [
          p(
            "When you read a solution and think 'yes, that makes sense', it feels like learning. But that is only recognising. In an interview or at work, you need to recall: start with an empty screen and a new problem, and build the solution yourself. This week is about practising recall."
          ),
          p(
            "The rule is simple. Close your notes. Pick a problem you solved before. Solve it again from nothing while explaining your thinking out loud. If you get stuck, do not copy the code. Go back to the chapter, find the idea you forgot, and try again."
          ),
        ],
      },
      {
        id: "patterns",
        title: "Which pattern is it?",
        blocks: [
          p(
            "Most problems hint at their pattern through the words they use. Use this table as a first guess, then check it with a small example."
          ),
          trace(
            "Problem words and the patterns they suggest",
            ["If you see", "Think of", "Go tools"],
            [
              [
                "Sorted array, find a pair, compare both ends",
                "Two pointers",
                "l and r positions",
              ],
              [
                "Longest or shortest piece with a condition",
                "Sliding window",
                "left, right, a map for counts",
              ],
              [
                "Have I seen this? How many times?",
                "Hash set or map",
                "map, struct{}",
              ],
              [
                "Matching nested things, undo, the most recent unfinished thing",
                "Stack",
                "slice with append",
              ],
              [
                "Level by level, fewest steps, nearest",
                "BFS",
                "slice queue with a head number",
              ],
              [
                "Explore every region, count groups, all paths",
                "DFS",
                "recursion, a visited mark",
              ],
              [
                "Top k, k-th biggest, always the best item next",
                "Heap",
                "container/heap",
              ],
              [
                "A yes/no check that flips once, smallest value that works",
                "Binary search",
                "lo, hi, mid, a check function",
              ],
              [
                "Overlapping ranges, scheduling",
                "Sort then sweep, greedy",
                "slices.SortFunc",
              ],
              [
                "Count ways, lowest cost, best value over many choices",
                "Dynamic programming",
                "a dp slice, a few variables",
              ],
              [
                "Linked list, loops, the middle",
                "Dummy node, slow and fast pointers",
                "ListNode",
              ],
              [
                "Tasks that must happen in order",
                "Topological sort",
                "in-degree counts, a queue",
              ],
            ]
          ),
          p(
            "If two patterns both seem possible, compare their costs with the input limit from chapter 0. Try first the pattern that is fast enough."
          ),
        ],
      },
      {
        id: "practice-loop",
        title: "A 25-minute practice loop",
        blocks: [
          olist([
            "Minutes 0 to 5: say the problem in your own words, write one example, and name the pattern you think fits, with its cost.",
            "Minutes 5 to 20: write the Go solution and a small table-driven test.",
            "Minutes 20 to 25: test the tricky cases, explain the solution out loud, and say the final cost.",
          ]),
          p(
            "If time runs out, that is useful information, not failure. Read the solution, then close it right away and write it again from memory. Try the same problem again after 3 days and after 7 days."
          ),
          tip(
            "Hints are data",
            "Every time you need a hint, write down which idea it was. After a few weeks, that list shows you exactly which pattern to study again."
          ),
        ],
      },
      {
        id: "mistake-log",
        title: "Keep a mistake log",
        blocks: [
          p(
            "After every problem, write three lines. It takes two minutes, and it is the most useful part of your practice."
          ),
          code(
            `
Problem: 560 Subarray Sum Equals K
Pattern: prefix sum + hash map, O(n) time, O(n) space
Mistake: forgot to start the map with {0: 1}, so groups starting at position 0 were missed`,
            "One entry. Keep all entries in one file."
          ),
          p(
            "Once a week, read the log again. You will see that your mistakes repeat: off-by-one in binary search, forgetting nil checks, marking visited too late. When you give a mistake a name, you can stop making it."
          ),
        ],
      },
      {
        id: "next",
        title: "Where to go next",
        blocks: [
          p(
            "You now know the core of most coding interviews. These topics build directly on what you learned."
          ),
          list([
            "Backtracking: DFS that builds an answer one choice at a time, and undoes a choice when it fails. Examples: subsets, permutations, N-Queens.",
            "Tries: a tree of letters for fast prefix search, used in autocomplete.",
            "Union-Find: keeps track of which nodes are connected as edges arrive. Great for groups and cycles.",
            "Dijkstra's algorithm: shortest paths when edges have different weights. It uses a heap.",
            "Bit manipulation: tricks with XOR, shifts and masks.",
            "Monotonic stack and deque: next bigger element, biggest value in a sliding window.",
          ]),
          p(
            "Learn each one the way you learned these: read the idea, trace a small example by hand, write it in Go with tests, and solve three problems."
          ),
        ],
      },
    ],
    takeaways: [
      "Recall is the real skill. Recognising only feels like learning.",
      "The words of a problem point to a pattern. Check it with the input limit.",
      "Use a timed loop and try the problem again after 3 and 7 days.",
      "Hints and mistakes are data. Write them down and read them weekly.",
    ],
    exercises: [
      {
        prompt:
          "Pick five problems from earlier weeks. For each one, write the pattern, the cost, and a 'signal' phrase from the problem, before you open the editor.",
        hint: "Use the signal table. If you cannot name the pattern in two minutes, read the first section of that chapter again.",
      },
      {
        prompt:
          "Do one 25-minute practice with a problem you have never seen, and write a mistake log entry.",
        hint: "Pick a Medium problem from a pattern where you feel only 70 percent sure.",
      },
    ],
  },
}
