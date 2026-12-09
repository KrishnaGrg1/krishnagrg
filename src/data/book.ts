/**
 * The book: one chapter per week, written to be read top to bottom.
 * Chapter ids match week ids in ./dsa.ts ("week-0" ... "week-9").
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
const olist = (items: string[]): Block => ({ type: "list", items, ordered: true })

export const chapters: Record<string, Chapter> = {
  /* ------------------------------------------------------------------ */
  "week-0": {
    id: "week-0",
    title: "Thinking in Big-O",
    subtitle:
      "How to compare two solutions without a stopwatch, and a routine you can use on every problem.",
    minutes: 25,
    outcomes: [
      "Explain what O(1), O(log n), O(n), O(n log n) and O(n²) mean in plain words",
      "Look at a loop and say how its cost grows",
      "Use the input size in a problem to guess which complexity is expected",
      "Follow a six-step routine and write a table-driven test in Go",
    ],
    sections: [
      {
        id: "why-measure",
        title: "Why we need a way to measure",
        blocks: [
          p("An algorithm is a precise list of steps that turns an input into an output. Most problems can be solved by many different algorithms, and the interesting question is which one is better."),
          p("Picture a phone book with 1,000,000 names and you want one name. Plan A: start on page one and read every name until you find it. In the worst case that is 1,000,000 checks. Plan B: open the book in the middle, see whether your name comes before or after, throw away the half that cannot contain it, and repeat. That takes about 20 checks."),
          p("Both plans are correct. Plan B does roughly fifty thousand times less work. Double the size of the book and Plan A doubles its work, while Plan B adds a single extra check. That difference in how the work grows is what we want to describe."),
          p("We cannot use seconds for this. Seconds depend on your laptop, the language, and what else is running. So we count how the number of steps grows as the input size, which we call n, grows. This is Big-O notation."),
          idea("Big-O describes growth, not speed", "It answers one question: if the input gets 10 times bigger, how much more work do I do? Ten times more? A hundred times more? Barely any more?"),
        ],
      },
      {
        id: "reading-big-o",
        title: "Reading Big-O",
        blocks: [
          p("Here are the growth rates you will meet again and again, from cheapest to most expensive."),
          list([
            "O(1), constant: the work does not depend on n. Reading `nums[0]` or looking up a key in a map.",
            "O(log n), logarithmic: the work is cut in half each step. Binary search.",
            "O(n), linear: one pass over the input. Summing a slice.",
            "O(n log n): sorting well. Usually 'do something O(log n) for each of n items'.",
            "O(n²), quadratic: for every item, look at every other item. Two nested loops.",
            "O(2ⁿ), exponential: try every subset of the input. Only fine for tiny n.",
          ]),
          p("Each one is easy to spot in code. Read the four small functions below."),
          code(
            `
// O(1): one step, no matter how long nums is.
func first(nums []int) int {
	return nums[0]
}

// O(n): the loop body runs once per element.
func sum(nums []int) int {
	total := 0
	for _, n := range nums {
		total += n
	}
	return total
}

// O(n²): for each i, the inner loop visits up to n other elements.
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

// O(log n): n is halved every iteration.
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
          p("To see why these differences matter, look at how many steps each rate needs as n grows."),
          trace(
            "Steps needed as n grows",
            ["n", "log n", "n", "n log n", "n²"],
            [
              ["10", "3", "10", "33", "100"],
              ["1,000", "10", "1,000", "10,000", "1,000,000"],
              ["1,000,000", "20", "1,000,000", "20,000,000", "1,000,000,000,000"],
            ]
          ),
          p("At a million items, an O(n log n) algorithm needs about twenty million steps, which a computer finishes in a blink. An O(n²) algorithm needs a trillion, which takes minutes or hours. This is why interviewers care."),
          h("Four rules for simplifying"),
          olist([
            "Drop constants. Two operations per element is still O(n), because doubling the input still doubles the work.",
            "Keep only the biggest term. O(n² + n) is just O(n²), because for large n the n² part dominates.",
            "Steps one after another add. A loop over n followed by a loop over n is O(n + n) = O(n).",
            "Steps inside steps multiply. A loop over n that contains a loop over n is O(n × n) = O(n²).",
          ]),
          warn("Big-O is not about lines of code", "A single line like `slices.Sort(nums)` hides an O(n log n) algorithm. A ten-line function with one loop is O(n). Always ask what the repeated work is and how many times it repeats."),
        ],
      },
      {
        id: "space",
        title: "Space complexity: the memory side",
        blocks: [
          p("Time complexity counts steps. Space complexity counts extra memory your algorithm needs as n grows. We usually do not count the input itself, only the new things you create: a new slice, a map, or recursive calls waiting on the call stack."),
          p("The two often trade against each other. Suppose you want to know whether a slice contains a duplicate. The brute-force way compares every pair, which is O(n²) time and O(1) extra space. Or you can remember every value you have seen in a map, which is O(n) time and O(n) extra space."),
          code(
            `
func hasDuplicate(nums []int) bool {
	seen := make(map[int]bool, len(nums))
	for _, n := range nums {
		if seen[n] {
			return true
		}
		seen[n] = true
	}
	return false
}`,
            "O(n) time, O(n) extra space. We bought speed with memory."
          ),
          tip("Recursion uses memory too", "A recursive function that goes n calls deep uses O(n) stack space, even if it never creates a slice or map. Keep this in mind from the tree chapter onward."),
        ],
      },
      {
        id: "constraints",
        title: "Let the constraints tell you the answer",
        blocks: [
          p("Every problem states how large n can be. That number is a hint about the complexity the problem setter expects. A computer does very roughly 100 million simple operations per second, and these problems are designed to finish in about a second."),
          trace(
            "From input size to target complexity",
            ["If n is up to", "Aim for", "Typical idea"],
            [
              ["10", "O(n!)", "try every ordering"],
              ["20", "O(2ⁿ)", "try every subset (backtracking)"],
              ["500", "O(n³)", "three nested loops"],
              ["5,000", "O(n²)", "nested loops, 2D dynamic programming"],
              ["100,000 to 1,000,000", "O(n log n) or O(n)", "sorting, heaps, hash maps, two pointers, sliding window"],
              ["1,000,000,000", "O(log n) or O(1)", "binary search or a formula"],
            ]
          ),
          p("So if a problem says n can be 100,000 and your first idea is two nested loops, you already know it will be too slow and you should look for a pattern that does one pass."),
        ],
      },
      {
        id: "routine",
        title: "A routine for every problem",
        blocks: [
          p("Good problem solvers are not faster thinkers. They follow a routine, so they never stare at a blank editor. Use these six steps on every problem in this book."),
          olist([
            "Restate the problem in your own words and read the constraints. What is n? What are the value ranges? Can the input be empty?",
            "Work one small example by hand, on paper, and write down what you did.",
            "Write the brute force in your head and state its complexity. It is always fine to start slow.",
            "Ask what repeated work the brute force does, then find the pattern that removes it.",
            "Write the Go code, then test it with edge cases: empty, one element, all equal, the largest case.",
            "State the final time and space complexity out loud, and write three lines of notes.",
          ]),
          p("In Go, the usual way to test is a table-driven test. You list inputs and expected outputs in a slice of structs and loop over them. Adding an edge case costs one line."),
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
            "Save as main_test.go next to your solution and run go test."
          ),
        ],
      },
    ],
    takeaways: [
      "Big-O describes how work grows with input size, not how many seconds it takes.",
      "Nested loops multiply, sequential loops add, constants and small terms are dropped.",
      "Memory is a cost too. Maps and extra slices often turn O(n²) time into O(n) time for O(n) space.",
      "The constraints in a problem hint at the target complexity.",
      "Follow the routine: restate, example, brute force, find the repeated work, code, test.",
    ],
    exercises: [
      {
        prompt: "What is the time complexity of a loop over n items that, inside the loop, runs a second loop that always runs exactly 5 times?",
        hint: "Multiply n by 5, then apply the rule about constants.",
      },
      {
        prompt: "A problem says n can be 200,000. Is an O(n²) solution acceptable? What about O(n log n)?",
        hint: "Compute 200,000² and compare with 100 million operations per second.",
      },
      {
        prompt: "Write a table-driven test for a function `max(nums []int) int` that includes at least one case you think could break it.",
        hint: "What should it do for a slice of all negative numbers? For an empty slice?",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  "week-1": {
    id: "week-1",
    title: "Arrays, Two Pointers and Sliding Window",
    subtitle:
      "How Go slices really work, and three patterns that turn O(n²) scans into one pass.",
    minutes: 40,
    outcomes: [
      "Explain len, cap and why two slices can share memory",
      "Solve sorted-array problems with two pointers and justify why no answer is skipped",
      "Write fixed and variable sliding windows",
      "Use Kadane's algorithm for the maximum subarray",
    ],
    sections: [
      {
        id: "slices",
        title: "Arrays and slices in Go",
        blocks: [
          p("An array in Go has a fixed length that is part of its type: `[3]int` and `[4]int` are different types. You rarely use arrays directly. Instead you use a slice, written `[]int`, which can grow and shrink."),
          p("A slice is a small header with three fields: a pointer to a backing array, a length, and a capacity. `len(s)` is how many elements you can use. `cap(s)` is how many fit in the backing array starting from the slice's first element, before Go has to allocate a bigger array."),
          idea("A slice is a window onto an array", "Taking a sub-slice like `nums[1:3]` does not copy anything. It creates a new window onto the same backing array, so writing through one window changes what the other sees."),
          code(
            `
nums := []int{10, 20, 30, 40}
view := nums[1:3]      // window over 20 and 30

fmt.Println(len(view)) // 2
view[0] = 99
fmt.Println(nums)      // [10 99 30 40]  nums changed too`,
            "Sub-slices share memory."
          ),
          p("The same sharing causes a classic surprise with `append`. If there is spare capacity, append writes into the existing array instead of allocating a new one."),
          code(
            `
a := make([]int, 3, 10) // len 3, cap 10
b := append(a, 1)
c := append(a, 2)
fmt.Println(b[3], c[3]) // 2 2  both wrote into the same slot`,
            "b and c are two slices over one backing array."
          ),
          p("When you need an independent copy, make one on purpose with `slices.Clone(nums)` or `copy`."),
          warn("Always assign the result of append", "Write `nums = append(nums, x)`. Append may return a different slice if it had to reallocate, so ignoring the return value loses your element."),
        ],
      },
      {
        id: "two-pointers",
        title: "Two pointers",
        blocks: [
          p("The brute-force way to find two numbers that add up to a target in a sorted slice is to try every pair, which is O(n²). But the slice is sorted, and that fact is information we are wasting."),
          p("Put one pointer `l` at the start (the smallest value) and one pointer `r` at the end (the largest). Look at the sum. If it is too small, the only way to make it bigger is to move `l` right, to a larger number. If it is too big, move `r` left. Every step throws away at least one pointer position forever, so there are at most n steps."),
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
			l++
		default:
			r--
		}
	}
	return -1, -1, false
}`,
            "O(n) time, O(1) space."
          ),
          trace(
            "nums = [1, 3, 4, 6, 8, 11], target = 10",
            ["l", "r", "nums[l] + nums[r]", "Decision"],
            [
              ["0", "5", "1 + 11 = 12", "too big, move r left"],
              ["0", "4", "1 + 8 = 9", "too small, move l right"],
              ["1", "4", "3 + 8 = 11", "too big, move r left"],
              ["1", "3", "3 + 6 = 9", "too small, move l right"],
              ["2", "3", "4 + 6 = 10", "found"],
            ]
          ),
          h("Why it never skips the answer"),
          p("Suppose the sum at `l` and `r` is too small. `nums[r]` is the largest value still in play, so pairing `nums[l]` with any other remaining value gives an even smaller sum. That means `nums[l]` cannot be part of any answer, and moving `l` is safe. The same argument works for `r`. When you can state this kind of reasoning, you have an invariant, and you can trust the code."),
          p("Two pointers also reverse things in place, where the pointers swap and walk toward each other."),
          code(
            `
func reverse(s []byte) {
	for l, r := 0, len(s)-1; l < r; l, r = l+1, r-1 {
		s[l], s[r] = s[r], s[l]
	}
}`
          ),
          tip("When to think of it", "A sorted array, a pair or triple that must satisfy a condition, or something palindrome-like where you compare both ends. If the array is not sorted you can sort it first for O(n log n), unless the answer needs the original indices."),
        ],
      },
      {
        id: "sliding-window",
        title: "Sliding window",
        blocks: [
          p("A sliding window is a range of the slice, from index `left` to `right`, that moves forward. You add one element on the right, remove elements from the left when needed, and keep a running answer. The key is that you never recompute the window from scratch."),
          h("Fixed-size window"),
          p("Task: find the largest sum of any k consecutive numbers. Brute force sums k numbers for each start, which is O(n × k). Instead, when the window slides one step, one number enters and one number leaves, so the new sum is the old sum plus the entering value minus the leaving value."),
          code(
            `
func maxSumK(nums []int, k int) int {
	if k <= 0 || k > len(nums) {
		return 0
	}
	window := 0
	for i := 0; i < k; i++ {
		window += nums[i]
	}
	best := window
	for i := k; i < len(nums); i++ {
		window += nums[i] - nums[i-k]
		best = max(best, window)
	}
	return best
}`,
            "O(n) time, O(1) space. max is built into Go 1.21+."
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
          h("Variable-size window"),
          p("Sometimes the window size is what you are optimizing. Task: the length of the longest substring with no repeated characters. Expand `right` one character at a time. If the new character already appears inside the window, jump `left` just past its previous position, which makes the window valid again."),
          code(
            `
func lengthOfLongestSubstring(s string) int {
	last := map[byte]int{} // character -> most recent index
	left, best := 0, 0
	for right := 0; right < len(s); right++ {
		if idx, ok := last[s[right]]; ok && idx >= left {
			left = idx + 1
		}
		last[s[right]] = right
		best = max(best, right-left+1)
	}
	return best
}`,
            "O(n) time. This version treats the string as bytes, which is fine for ASCII."
          ),
          p("Even though there is a pointer that moves inside a loop, each pointer only ever moves forward, so the total work is at most 2n steps and the answer is O(n)."),
          idea("The window needs an invariant", "Before you write a window, finish this sentence: 'the window is valid when ...'. For the example above, it is valid when no character repeats. Everything you do with `left` exists to restore that sentence."),
        ],
      },
      {
        id: "kadane",
        title: "Kadane's algorithm: best running total",
        blocks: [
          p("Task: given numbers that may be negative, find the contiguous subarray with the largest sum. Brute force checks every start and end, which is O(n²) or worse."),
          p("Walk left to right and keep `cur`, the best sum of a subarray that ends at the current position. At each number you have two choices: extend the previous subarray, or throw it away and start fresh at this number. You extend only if the previous sum helps, so `cur = max(n, cur + n)`. Track the best `cur` you ever see."),
          code(
            `
func maxSubArray(nums []int) int {
	best, cur := nums[0], nums[0]
	for _, n := range nums[1:] {
		cur = max(n, cur+n)
		best = max(best, cur)
	}
	return best
}`,
            "O(n) time, O(1) space. Assumes nums is not empty."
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
          p("The best subarray is [4, -1, 2, 1] with sum 6. Notice the pattern: we carry one small piece of state forward and decide at each step. This idea returns in dynamic programming."),
        ],
      },
    ],
    takeaways: [
      "A slice is a window over a backing array. Sub-slices share memory, so clone when you need independence.",
      "Two pointers work when moving one pointer provably cannot skip the answer. Write that reason down.",
      "A sliding window keeps a running value and updates it instead of recomputing.",
      "Each pointer moves forward only, so windows are O(n) even with an inner loop.",
      "Kadane's algorithm keeps one running state: extend or start fresh.",
    ],
    exercises: [
      {
        prompt: "Write `removeDuplicates(nums []int) int` that removes duplicates from a sorted slice in place and returns the new length, using one slow and one fast pointer.",
        hint: "The slow pointer marks where the next unique value goes. The fast pointer scans ahead.",
      },
      {
        prompt: "Find the container with the most water: given heights, pick two lines that hold the most water between them.",
        hint: "Start with the widest pair. Which pointer should you move, and why does moving the taller line never help?",
      },
      {
        prompt: "Why does the sliding window for the longest unique substring check `idx >= left`?",
        hint: "A character can appear in the map from an old window that has already been left behind.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  "week-2": {
    id: "week-2",
    title: "Hash Maps and Sets",
    subtitle:
      "Remember what you have seen so a repeated search becomes a single lookup.",
    minutes: 35,
    outcomes: [
      "Choose the right key and value for a map before writing code",
      "Use the comma-ok form to tell 'missing' apart from 'zero'",
      "Build sets and frequency counters in Go",
      "Use prefix sums with a map to count subarrays",
    ],
    sections: [
      {
        id: "maps",
        title: "What a hash map buys you",
        blocks: [
          p("A map stores pairs: a key and the value you remember for it. Its superpower is that finding, adding or removing a key takes about one step on average, no matter how many keys are stored. That is O(1) average time."),
          p("This changes how you solve problems. Whenever your brute force looks like 'for each element, scan the rest of the input to find something', ask whether you can instead remember something about earlier elements and look it up in one step. That swaps an inner loop for a map lookup and typically takes you from O(n²) to O(n) at the price of O(n) memory."),
          idea("Decide the key and the value first", "Before writing any code, say out loud: 'The key is the thing I will ask about. The value is what I remember about it.' For Two Sum the key is a number I might need later, and the value is its index."),
          h("The comma-ok check"),
          p("In Go, reading a missing key does not fail. It gives you the zero value of the value type, which is 0 for ints. That is handy for counting, but it makes 'the key is missing' look like 'the key holds 0'. The two-value form tells them apart."),
          code(
            `
ages := map[string]int{"asha": 0}

v := ages["ravi"]          // 0, but ravi is not in the map
v, ok := ages["ravi"]      // v == 0, ok == false
v, ok = ages["asha"]       // v == 0, ok == true

if _, exists := ages["asha"]; exists {
	// the key is present
}`
          ),
        ],
      },
      {
        id: "two-sum",
        title: "The model problem: Two Sum",
        blocks: [
          p("Given a slice and a target, return the indices of two numbers that add to the target. The brute force tries every pair in O(n²)."),
          p("Look at one number `n`. The partner it needs is `target - n`. If we have already seen that partner, we are done. So as we scan, we store every number with its index. For each new number, we ask the map whether its partner is there."),
          code(
            `
func twoSum(nums []int, target int) []int {
	seen := map[int]int{} // value -> index
	for i, n := range nums {
		if j, ok := seen[target-n]; ok {
			return []int{j, i}
		}
		seen[n] = i
	}
	return nil
}`,
            "O(n) time, O(n) space."
          ),
          trace(
            "nums = [2, 7, 11, 15], target = 9",
            ["i", "n", "Partner needed", "In map?", "Map afterwards"],
            [
              ["0", "2", "7", "no", "{2: 0}"],
              ["1", "7", "2", "yes, at index 0", "return [0, 1]"],
            ]
          ),
          warn("Check before you store", "We look up the partner before inserting the current number. If we inserted first, a number could pair with itself, for example target 6 and a single 3."),
        ],
      },
      {
        id: "sets-and-counts",
        title: "Sets and frequency maps",
        blocks: [
          p("Two shapes of map appear constantly, and both have names."),
          list([
            "A set answers 'have I seen this?'. In Go use `map[T]struct{}` (empty struct takes no memory) or `map[T]bool` if you prefer readability.",
            "A frequency map answers 'how many times?'. The value is a count, and `freq[x]++` works even for the first time because a missing key starts at 0.",
          ]),
          code(
            `
// Set: does the slice contain a duplicate?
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

// Frequency: are two lowercase words anagrams?
func isAnagram(s, t string) bool {
	if len(s) != len(t) {
		return false
	}
	var count [26]int
	for i := 0; i < len(s); i++ {
		count[s[i]-'a']++
		count[t[i]-'a']--
	}
	for _, c := range count {
		if c != 0 {
			return false
		}
	}
	return true
}`,
            "For a small fixed alphabet, an array of counters is faster and simpler than a map."
          ),
          p("Arrays in Go can be used as map keys because they are comparable. That gives a neat way to group words that are anagrams of each other: count the letters, and use the count array as the key."),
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
          p("Task: count the contiguous subarrays whose sum equals k. A prefix sum is the total of all numbers from the start up to a position. The sum of the subarray between two positions is the difference of two prefix sums."),
          p("So while scanning, if the current prefix is `prefix`, any earlier prefix equal to `prefix - k` marks the start of a subarray that sums to `k`. We keep a frequency map of earlier prefixes, and the number of matches is the count of such starts."),
          code(
            `
func subarraySum(nums []int, k int) int {
	count, prefix := 0, 0
	seen := map[int]int{0: 1} // the empty prefix has sum 0
	for _, n := range nums {
		prefix += n
		count += seen[prefix-k]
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
              ["2", "3", "0: one (the empty prefix)", "1  ([1, 2])"],
              ["3", "6", "3: one", "2  ([3])"],
            ]
          ),
          p("Seeding the map with `{0: 1}` is the detail beginners forget. It represents the empty prefix, which is what lets a subarray that starts at index 0 be counted."),
        ],
      },
      {
        id: "pitfalls",
        title: "Traps to know",
        blocks: [
          list([
            "Writing to a nil map panics. Create maps with `make(map[K]V)` or a literal before writing.",
            "Iteration order is random on purpose. If the output order matters, collect the keys and sort them.",
            "Keys must be comparable: ints, strings, structs and arrays work, slices and maps do not.",
            "A map costs memory. It is the right tool when it avoids a repeated scan, not a default.",
          ]),
        ],
      },
    ],
    takeaways: [
      "A map remembers earlier work so later work is one lookup instead of one scan.",
      "State the key and value before coding.",
      "Use comma-ok whenever zero could be a real stored value.",
      "Sets answer 'seen it?', frequency maps answer 'how many?', and prefix sums plus a map count subarrays.",
      "Look up before you insert when a number could pair with itself.",
    ],
    exercises: [
      {
        prompt: "Find the first non-repeating character in a string and return its index, or -1.",
        hint: "Build a frequency map in the first pass, then scan again to find the first character with count 1.",
      },
      {
        prompt: "Return the length of the longest consecutive sequence in an unsorted slice in O(n).",
        hint: "Put everything in a set. Only start counting from numbers whose predecessor `n-1` is not in the set.",
      },
      {
        prompt: "Why does `subarraySum` need `seen := map[int]int{0: 1}`? Test it with nums = [3], k = 3.",
        hint: "Trace the code with and without the seed value.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  "week-3": {
    id: "week-3",
    title: "Stacks, Queues and Linked Lists",
    subtitle:
      "Three structures defined by the order in which things come out.",
    minutes: 40,
    outcomes: [
      "Choose between a stack and a queue from the removal order a problem needs",
      "Implement both on top of a Go slice",
      "Reverse and merge linked lists without losing nodes",
      "Detect a cycle with slow and fast pointers",
    ],
    sections: [
      {
        id: "stack",
        title: "Stacks: last in, first out",
        blocks: [
          p("A stack is like a pile of plates. You add to the top, and you can only take from the top, so the plate you added last is the first one out. The two operations are push and pop, and both are O(1)."),
          p("In Go a slice is a perfectly good stack. Pushing is `append`, and popping is re-slicing to drop the last element."),
          code(
            `
stack := []int{}
stack = append(stack, 1)            // push 1
stack = append(stack, 2)            // push 2
top := stack[len(stack)-1]          // peek: 2
stack = stack[:len(stack)-1]        // pop`
          ),
          p("A stack is the right tool when the thing you need to deal with next is the thing you saw most recently and have not finished yet. The classic example is matching brackets: the next closing bracket must match the latest opening bracket still open."),
          code(
            `
func isValid(s string) bool {
	pairs := map[byte]byte{')': '(', ']': '[', '}': '{'}
	stack := make([]byte, 0, len(s))
	for i := 0; i < len(s); i++ {
		c := s[i]
		if open, isCloser := pairs[c]; isCloser {
			if len(stack) == 0 || stack[len(stack)-1] != open {
				return false
			}
			stack = stack[:len(stack)-1]
		} else {
			stack = append(stack, c)
		}
	}
	return len(stack) == 0
}`,
            "O(n) time, O(n) space."
          ),
          trace(
            "s = \"([)]\"",
            ["Char", "Action", "Stack"],
            [
              ["(", "push", "["],
              ["[", "push", "[ (, ["],
              [")", "top is [, which does not match (, so return false", "invalid"],
            ].map((r) => (r.length === 3 ? r : r))
          ),
          warn("Check emptiness before you look", "Reading `stack[len(stack)-1]` on an empty stack panics. Check `len(stack) == 0` first, and at the end make sure the stack is empty, or you will accept '((('."),
        ],
      },
      {
        id: "queue",
        title: "Queues: first in, first out",
        blocks: [
          p("A queue is a line at a shop. New people join the back and the person who has waited longest leaves from the front. The first thing in is the first thing out. Queues are the engine of breadth-first search, which you will use in the graph chapter."),
          p("A simple Go queue is a slice plus a `head` index. Instead of cutting elements off the front, which can keep old data alive, you just advance the index."),
          code(
            `
queue := []int{start}
for head := 0; head < len(queue); head++ {
	node := queue[head]
	// process node, then add new work to the back:
	// queue = append(queue, next)
}`,
            "The loop condition is re-checked every iteration, so appended items are visited too."
          ),
          tip("How to choose", "Ask which item you need next. The newest unfinished item means a stack. The oldest waiting item means a queue. Undo, nested structure and backtracking are stacks. Level by level processing and shortest steps are queues."),
        ],
      },
      {
        id: "linked-lists",
        title: "Linked lists and the pointer dance",
        blocks: [
          p("A linked list stores each value in a node together with a pointer to the next node. The nodes can be anywhere in memory. You cannot jump to the k-th node, you have to walk k steps from the head, so access is O(k). In exchange, if you already hold a pointer to a place, rewiring the links there takes O(1)."),
          code(
            `
type ListNode struct {
	Val  int
	Next *ListNode
}`
          ),
          p("Almost every linked-list bug is a pointer you overwrote before saving what it pointed to. Reversal shows the discipline needed. Use three bookmarks: `prev` (the part already reversed), `curr` (the node being fixed), and `next` (saved before you change anything)."),
          code(
            `
func reverseList(head *ListNode) *ListNode {
	var prev *ListNode
	curr := head
	for curr != nil {
		next := curr.Next // 1. save the rest of the list
		curr.Next = prev  // 2. point backwards
		prev = curr       // 3. advance prev
		curr = next       // 4. advance curr
	}
	return prev
}`,
            "O(n) time, O(1) space."
          ),
          trace(
            "List 1 → 2 → 3",
            ["Step", "prev", "curr", "Result of rewiring"],
            [
              ["start", "nil", "1", ""],
              ["1", "1", "2", "1 → nil"],
              ["2", "2", "3", "2 → 1 → nil"],
              ["3", "3", "nil", "3 → 2 → 1 → nil, return prev"],
            ]
          ),
          h("The dummy node trick"),
          p("When you build a new list, the first node is a special case because there is no previous node to attach it to. A dummy node removes the special case: attach everything after the dummy and return `dummy.Next` at the end."),
          code(
            `
func mergeTwoLists(a, b *ListNode) *ListNode {
	dummy := &ListNode{}
	tail := dummy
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
		tail.Next = a
	} else {
		tail.Next = b
	}
	return dummy.Next
}`,
            "Merges two sorted lists in O(n + m) time and O(1) extra space."
          ),
          h("Slow and fast pointers"),
          p("To detect a cycle, move one pointer one step at a time and another two steps at a time. If there is a loop, the fast one eventually laps the slow one and they meet, like two runners on a track. If there is no loop, the fast one reaches the end."),
          code(
            `
func hasCycle(head *ListNode) bool {
	slow, fast := head, head
	for fast != nil && fast.Next != nil {
		slow = slow.Next
		fast = fast.Next.Next
		if slow == fast {
			return true
		}
	}
	return false
}`,
            "O(n) time, O(1) space. The same idea finds the middle of a list."
          ),
          warn("Always handle nil", "An empty list is `head == nil`. Check for it, and test with one and two nodes. Every `x.Next.Next` needs a check that `x` and `x.Next` are not nil first."),
        ],
      },
    ],
    takeaways: [
      "Stack: newest unfinished item first. Queue: oldest waiting item first.",
      "A Go slice is enough for both. Use a head index for a queue.",
      "In linked lists, save the next pointer before you change a link.",
      "A dummy node removes the empty-list special case when building a list.",
      "Slow and fast pointers find cycles and middles in O(1) space.",
    ],
    exercises: [
      {
        prompt: "Implement a `MinStack` with push, pop and getMin all in O(1).",
        hint: "Store, with each element, the smallest value at or below it. Or keep a second stack of minimums.",
      },
      {
        prompt: "Find the middle node of a linked list using slow and fast pointers.",
        hint: "When `fast` reaches the end, where is `slow`? Try lists with an odd and an even number of nodes.",
      },
      {
        prompt: "Remove the n-th node from the end of a list in one pass.",
        hint: "Start two pointers with a gap of n nodes between them, and use a dummy node in case the head is removed.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  "week-4": {
    id: "week-4",
    title: "Trees and Heaps",
    subtitle:
      "Recursion on branching structures, level-by-level traversal, and a container that always knows its smallest item.",
    minutes: 45,
    outcomes: [
      "Write recursive tree functions from a clear statement of what they return",
      "Produce pre-order, in-order, post-order and level-order traversals",
      "Use the binary search tree property to validate or search a tree",
      "Solve top-k problems with Go's container/heap",
    ],
    sections: [
      {
        id: "trees",
        title: "Trees and recursive thinking",
        blocks: [
          p("A tree is a structure where each node has some children and there are no cycles. In a binary tree every node has at most two children, called left and right."),
          code(
            `
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}`
          ),
          p("Trees are naturally recursive: the left child is itself the root of a smaller tree, and so is the right child. That suggests a recipe for nearly every tree problem."),
          olist([
            "Decide exactly what your function returns for a tree rooted at `node`.",
            "Handle the base case: `node == nil`.",
            "Trust the function to be correct on the left and right subtrees.",
            "Combine those two answers with the current node to produce your answer.",
          ]),
          p("Take the depth of a tree. For nil the depth is 0. For any other node, it is one more than the deeper of its two subtrees."),
          code(
            `
func maxDepth(node *TreeNode) int {
	if node == nil {
		return 0
	}
	return 1 + max(maxDepth(node.Left), maxDepth(node.Right))
}`,
            "O(n) time because every node is visited once. O(h) stack space, where h is the height."
          ),
          trace(
            "Tree: 1 has children 2 and 3",
            ["Call", "Returns"],
            [
              ["maxDepth(nil)", "0"],
              ["maxDepth(2)", "1 + max(0, 0) = 1"],
              ["maxDepth(3)", "1 + max(0, 0) = 1"],
              ["maxDepth(1)", "1 + max(1, 1) = 2"],
            ]
          ),
          idea("Write down what the function returns", "Most tree bugs come from not being clear on this. 'maxDepth returns the number of nodes on the longest path from this node down to a leaf.' Once that sentence is written, the code almost writes itself."),
          p("The height h of a tree matters for cost. A balanced tree has height about log n. A tree that is a long chain has height n, and then recursion can use O(n) stack space."),
        ],
      },
      {
        id: "dfs-traversals",
        title: "Depth-first traversals",
        blocks: [
          p("A traversal visits every node once. In depth-first traversal you go all the way down one branch before returning. The three standard orders differ only in when you handle the current node compared with its children."),
          list([
            "Pre-order: node, left, right. Useful to copy a tree.",
            "In-order: left, node, right. On a binary search tree this yields values in sorted order.",
            "Post-order: left, right, node. Useful when a node needs its children's results first, like computing sizes.",
          ]),
          code(
            `
func inorder(node *TreeNode, out *[]int) {
	if node == nil {
		return
	}
	inorder(node.Left, out)
	*out = append(*out, node.Val)
	inorder(node.Right, out)
}`,
            "Move the append line before or after the two calls to get pre-order or post-order."
          ),
          trace(
            "Tree: 1 → left 2 (which has left child 4), right 3",
            ["Order", "Visited"],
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
          p("Level-order visits all nodes at depth 0, then all at depth 1, and so on. This is breadth-first search, and it uses a queue. The trick for grouping by level is to record the queue's size at the start of each round. Exactly that many nodes belong to the current level."),
          code(
            `
func levelOrder(root *TreeNode) [][]int {
	if root == nil {
		return nil
	}
	var result [][]int
	queue := []*TreeNode{root}
	for len(queue) > 0 {
		size := len(queue)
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
            "O(n) time, O(w) space where w is the widest level."
          ),
          tip("DFS or BFS?", "Use depth-first for questions about paths, heights and combining subtree answers. Use breadth-first when the question is about levels, the nearest node, or the fewest steps."),
        ],
      },
      {
        id: "bst",
        title: "Binary search trees",
        blocks: [
          p("A binary search tree (BST) has one extra rule: for every node, everything in its left subtree is smaller and everything in its right subtree is larger. That rule lets you search by discarding half the tree at each step: go left if the target is smaller, right if it is larger. On a balanced tree that is O(log n)."),
          p("A common mistake when validating a BST is to compare each node only with its own children. That misses cases where a deep node breaks a rule set by a distant ancestor. The right way is to pass down the allowed range for each node."),
          code(
            `
func isValidBST(root *TreeNode) bool {
	return valid(root, math.MinInt, math.MaxInt)
}

// valid reports whether every value in the subtree lies strictly in (lo, hi).
func valid(n *TreeNode, lo, hi int) bool {
	if n == nil {
		return true
	}
	if n.Val <= lo || n.Val >= hi {
		return false
	}
	return valid(n.Left, lo, n.Val) && valid(n.Right, n.Val, hi)
}`,
            "Going left tightens the upper bound; going right tightens the lower bound."
          ),
        ],
      },
      {
        id: "heaps",
        title: "Heaps and top-k",
        blocks: [
          p("A heap is a container where the smallest item (a min-heap) or the largest item (a max-heap) is always instantly available. Reading it is O(1). Adding or removing is O(log n). It is perfect when you repeatedly need 'the best remaining item' but do not need everything sorted."),
          p("Go gives you the algorithm in `container/heap`, and you supply the data type by implementing five methods."),
          code(
            `
import "container/heap"

type IntHeap []int

func (h IntHeap) Len() int           { return len(h) }
func (h IntHeap) Less(i, j int) bool { return h[i] < h[j] } // min-heap
func (h IntHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }

func (h *IntHeap) Push(x any) { *h = append(*h, x.(int)) }
func (h *IntHeap) Pop() any {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[:n-1]
	return x
}`,
            "Change Less to h[i] > h[j] for a max-heap. Always call heap.Push and heap.Pop, not the methods directly."
          ),
          h("The top-k pattern"),
          p("To find the k-th largest value, keep a min-heap that holds at most k values. Every time it grows past k, pop the smallest. What remains are the k largest values seen, and the smallest among them, sitting at the top, is the k-th largest."),
          code(
            `
func findKthLargest(nums []int, k int) int {
	h := &IntHeap{}
	for _, n := range nums {
		heap.Push(h, n)
		if h.Len() > k {
			heap.Pop(h)
		}
	}
	return (*h)[0]
}`,
            "O(n log k) time, O(k) space. Much better than sorting when k is small."
          ),
          trace(
            "nums = [3, 2, 1, 5, 6, 4], k = 2",
            ["Added", "Heap after pop", "Note"],
            [
              ["3", "[3]", ""],
              ["2", "[2, 3]", ""],
              ["1", "[2, 3]", "size 3 > 2, popped 1"],
              ["5", "[3, 5]", "popped 2"],
              ["6", "[5, 6]", "popped 3"],
              ["4", "[5, 6]", "popped 4. Top is 5, the 2nd largest"],
            ]
          ),
          warn("Min-heap for largest, max-heap for smallest", "It feels backwards. The heap holds your k current winners, and the top is the weakest winner, which is the one you must be able to remove quickly when a better candidate arrives."),
        ],
      },
    ],
    takeaways: [
      "State what your recursive function returns, handle nil, trust the subtrees, then combine.",
      "Pre, in and post-order differ only in when the node is handled.",
      "Level-order uses a queue and the size-at-start-of-round trick.",
      "Validate a BST with ranges, not just parent comparisons.",
      "A heap of size k gives top-k in O(n log k).",
    ],
    exercises: [
      {
        prompt: "Write `invertTree` that swaps left and right children everywhere.",
        hint: "Swap the two children of the current node, then recurse on both.",
      },
      {
        prompt: "Return the values you would see standing on the right side of a binary tree, top to bottom.",
        hint: "In level-order, which node in each level is last?",
      },
      {
        prompt: "Return the k points closest to the origin, using a heap.",
        hint: "Use squared distance, and keep a max-heap of size k so you can drop the farthest.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  "week-5": {
    id: "week-5",
    title: "Graphs, DFS and BFS",
    subtitle:
      "Nodes, edges and grids, and how to explore them without going in circles.",
    minutes: 45,
    outcomes: [
      "Represent a graph as an adjacency list",
      "See a grid as a graph and write the neighbour loop",
      "Write DFS to count components and BFS to find shortest paths",
      "Explain when to mark a node visited",
    ],
    sections: [
      {
        id: "what-is-a-graph",
        title: "What a graph is",
        blocks: [
          p("A graph is a set of nodes (also called vertices) and edges that connect pairs of nodes. Cities and roads, people and friendships, web pages and links, tasks and their dependencies are all graphs. Edges can be undirected (a friendship goes both ways) or directed (a link points one way), and they can carry weights such as distances."),
          p("The most common representation is the adjacency list: for each node, a list of the nodes it connects to. Here is how you build one for an undirected graph with nodes numbered 0 to n-1."),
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
          p("The graph may be disconnected, meaning some nodes cannot reach others. Each separate piece is called a connected component. Your traversal has to start from every unvisited node, not just node 0."),
          idea("A grid is a graph you do not have to build", "In a 2D grid every cell is a node, and its edges are the moves to its up, down, left and right neighbours. You never build a list. You just loop over four direction offsets and check the bounds."),
          code(
            `
dirs := [][2]int{{1, 0}, {-1, 0}, {0, 1}, {0, -1}}
for _, d := range dirs {
	nr, nc := r+d[0], c+d[1]
	if nr < 0 || nc < 0 || nr >= rows || nc >= cols {
		continue // outside the grid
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
          p("DFS walks down one path as far as it can, then backs up and tries the next option, like exploring a maze by always taking the next unexplored corridor. It is usually written with recursion. The one thing that keeps it from looping forever is the visited marker: never enter a node you have already entered."),
          p("The classic use is counting connected components. Here it is for the Number of Islands problem, where a grid of '1' (land) and '0' (water) contains islands, and an island is a group of connected land cells. We start a DFS from each unvisited land cell, and the DFS 'sinks' the whole island by turning it into water."),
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
			return
		}
		grid[r][c] = '0' // mark visited by sinking the cell
		dfs(r+1, c)
		dfs(r-1, c)
		dfs(r, c+1)
		dfs(r, c-1)
	}

	count := 0
	for r := 0; r < rows; r++ {
		for c := 0; c < cols; c++ {
			if grid[r][c] == '1' {
				count++
				dfs(r, c)
			}
		}
	}
	return count
}`,
            "O(rows × cols) time, because each cell is entered at most once, and O(rows × cols) stack in the worst case."
          ),
          warn("Declare recursive closures in two steps", "In Go, `dfs := func(...) { dfs(...) }` does not compile because dfs is not defined yet inside its own body. Write `var dfs func(r, c int)` first and then assign it."),
          warn("Mark visited on entry", "Mark the cell as soon as you arrive, before recursing into neighbours. If you wait until after, two neighbours can enter each other forever."),
        ],
      },
      {
        id: "bfs",
        title: "Breadth-first search and shortest paths",
        blocks: [
          p("BFS explores in rings: first the start node, then everything one step away, then everything two steps away, and so on. It uses a queue. Because it reaches nodes in order of distance, the first time BFS reaches a node is by a shortest route, as long as every edge counts as one step."),
          p("Here BFS finds the fewest steps from the top-left to the bottom-right of a grid where 0 is open and 1 is a wall. The `dist` table does two jobs: it records the distance, and a value of -1 means 'not visited yet'."),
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
			dist[i][j] = -1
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
				continue
			}
			dist[nr][nc] = dist[r][c] + 1 // mark when added, not when popped
			queue = append(queue, [2]int{nr, nc})
		}
	}
	return -1
}`,
            "O(rows × cols) time and space."
          ),
          idea("Mark visited when you add to the queue", "If you mark a node only when you take it out, the same node can be added many times by different neighbours. Marking on entry to the queue keeps each node in it at most once, and it keeps the recorded distance the shortest one."),
          trace(
            "DFS or BFS: which one?",
            ["The question asks for", "Use", "Why"],
            [
              ["Number of regions, components, flood fill", "DFS (or BFS)", "You only need to visit everything once"],
              ["Fewest steps, shortest path, nearest", "BFS", "It reaches nodes in order of distance"],
              ["Does a path exist, explore all options", "DFS", "Simple recursion, backtracking friendly"],
              ["Order tasks with dependencies", "BFS on in-degrees, or DFS", "Topological sort, covered in practice problems"],
            ]
          ),
        ],
      },
    ],
    takeaways: [
      "A graph is nodes plus edges. Store it as an adjacency list, or treat a grid as an implicit graph.",
      "Graphs can be disconnected, so start a traversal from every unvisited node.",
      "DFS follows a path deeply and is natural with recursion. BFS goes in rings and uses a queue.",
      "BFS gives shortest paths when every edge costs one step.",
      "Mark visited on entry, never later.",
    ],
    exercises: [
      {
        prompt: "Flood fill: change a connected region of one colour to another starting from a given cell.",
        hint: "It is the DFS in Number of Islands, but you change to the new colour instead of to water.",
      },
      {
        prompt: "Rotting Oranges: in a grid of fresh and rotten oranges, how many minutes until all are rotten?",
        hint: "Start BFS from all rotten oranges at once, put them in the queue first, and count levels.",
      },
      {
        prompt: "Course Schedule: given prerequisite pairs, can all courses be finished?",
        hint: "It is a directed graph. Repeatedly take nodes with no incoming edges (in-degree 0). If you cannot take them all, there is a cycle.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  "week-6": {
    id: "week-6",
    title: "Binary Search, Sorting and Greedy",
    subtitle:
      "Halving the search space, searching over answers instead of arrays, and making one safe choice at a time.",
    minutes: 45,
    outcomes: [
      "Write a binary search with a loop invariant you can explain",
      "Find the first position that satisfies a condition",
      "Binary search on the answer using a yes/no check",
      "Sort then sweep for interval problems, and judge when greedy is safe",
    ],
    sections: [
      {
        id: "binary-search",
        title: "Binary search",
        blocks: [
          p("Binary search finds a value in a sorted slice by repeatedly looking at the middle and discarding the half that cannot contain the answer. Each step halves the remaining range, so a million items need about 20 steps, which is O(log n)."),
          p("Keep two indices, `lo` and `hi`, that bound where the answer might still be. Compute the middle, compare, and move one bound past the middle."),
          code(
            `
func search(nums []int, target int) int {
	lo, hi := 0, len(nums)-1
	for lo <= hi {
		mid := lo + (hi-lo)/2 // avoids overflow in other languages too
		switch {
		case nums[mid] == target:
			return mid
		case nums[mid] < target:
			lo = mid + 1
		default:
			hi = mid - 1
		}
	}
	return -1
}`,
            "Invariant: if target is in the slice, it is within nums[lo..hi]."
          ),
          trace(
            "nums = [1, 3, 5, 7, 9], target = 7",
            ["lo", "hi", "mid", "nums[mid]", "Decision"],
            [
              ["0", "4", "2", "5", "5 < 7, so lo = 3"],
              ["3", "4", "3", "7", "found at index 3"],
            ]
          ),
          warn("The usual bugs", "An infinite loop happens when neither bound moves past `mid`. Off-by-one errors happen when you mix the `lo <= hi` style with `hi = mid` updates. Choose one style and keep its invariant in mind."),
          h("Finding a boundary"),
          p("Often you want the first position where something becomes true, such as the first index with `nums[i] >= target`. With `hi` starting one past the end and the loop `lo < hi`, you never discard a possible answer, and `lo` ends exactly on the boundary."),
          code(
            `
// lowerBound returns the first index i with nums[i] >= target,
// or len(nums) if there is none.
func lowerBound(nums []int, target int) int {
	lo, hi := 0, len(nums)
	for lo < hi {
		mid := lo + (hi-lo)/2
		if nums[mid] < target {
			lo = mid + 1
		} else {
			hi = mid // mid might be the answer, so keep it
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
          p("Here is the idea that makes binary search powerful. You do not need a sorted array. You need a yes/no question about a candidate answer where the results are monotonic: all the 'no' answers come first, then all the 'yes' answers. Then you can binary search over the candidate answers themselves."),
          p("Take Koko Eating Bananas: there are piles of bananas, and Koko must finish them all within h hours, eating at a speed of k bananas per hour from one pile at a time. What is the smallest k that works? If speed k works, any faster speed works too, which is exactly the monotonic shape. So we search for the smallest k that passes the check."),
          code(
            `
func minEatingSpeed(piles []int, h int) int {
	lo, hi := 1, slices.Max(piles) // eating the biggest pile in 1 hour always works
	for lo < hi {
		mid := lo + (hi-lo)/2
		if canFinish(piles, mid, h) {
			hi = mid // mid works, but a smaller speed might too
		} else {
			lo = mid + 1
		}
	}
	return lo
}

func canFinish(piles []int, speed, h int) bool {
	hours := 0
	for _, p := range piles {
		hours += (p + speed - 1) / speed // integer ceiling division
	}
	return hours <= h
}`,
            "O(n log m) where m is the largest pile."
          ),
          trace(
            "piles = [3, 6, 7, 11], h = 8",
            ["lo", "hi", "mid", "Hours needed", "Result"],
            [
              ["1", "11", "6", "1+1+2+2 = 6", "ok, hi = 6"],
              ["1", "6", "3", "1+2+3+4 = 10", "too slow, lo = 4"],
              ["4", "6", "5", "1+2+2+3 = 8", "ok, hi = 5"],
              ["4", "5", "4", "1+2+2+3 = 8", "ok, hi = 4"],
              ["4", "4", "", "", "answer 4"],
            ]
          ),
          idea("Spot it by the wording", "Phrases like 'minimum speed', 'smallest capacity', 'largest possible minimum', or 'earliest day' often mean binary search on the answer. Write the check function first. The search loop is always the same."),
        ],
      },
      {
        id: "sort-sweep",
        title: "Sort, then sweep",
        blocks: [
          p("Sorting costs O(n log n) and often turns a tangled problem into a simple left-to-right pass. Interval problems are the standard example. If the intervals are sorted by start, any overlap can only be with the one most recently handled."),
          code(
            `
func merge(intervals [][]int) [][]int {
	if len(intervals) == 0 {
		return nil
	}
	slices.SortFunc(intervals, func(a, b []int) int {
		return a[0] - b[0]
	})
	merged := [][]int{intervals[0]}
	for _, iv := range intervals[1:] {
		last := merged[len(merged)-1]
		if iv[0] <= last[1] {
			last[1] = max(last[1], iv[1]) // overlap: extend the last interval
		} else {
			merged = append(merged, iv)
		}
	}
	return merged
}`,
            "O(n log n) time. Note that sorting mutates the caller's slice."
          ),
          trace(
            "[[1, 3], [2, 6], [8, 10]]",
            ["Interval", "Compare with last merged", "merged"],
            [
              ["[1, 3]", "first one", "[[1, 3]]"],
              ["[2, 6]", "2 <= 3, overlap, end becomes 6", "[[1, 6]]"],
              ["[8, 10]", "8 > 6, gap, new interval", "[[1, 6], [8, 10]]"],
            ]
          ),
        ],
      },
      {
        id: "greedy",
        title: "Greedy: one safe choice at a time",
        blocks: [
          p("A greedy algorithm builds an answer by always making the choice that looks best right now and never looking back. It is fast and simple, but it is only correct when you can argue that the local choice cannot hurt the final result. That argument is called an exchange argument: take any best solution, swap in the greedy choice, and show it is no worse."),
          p("Example: remove the fewest intervals so that none overlap. Sort by end time. Always keep the interval that ends earliest, because it leaves the most room for the rest. Any other choice for the first interval ends later or at the same time, so swapping it for the earliest-ending one cannot create a new overlap."),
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
	end := intervals[0][1]
	for _, iv := range intervals[1:] {
		if iv[0] < end {
			removed++ // overlaps the one we kept: drop it
		} else {
			end = iv[1]
		}
	}
	return removed
}`
          ),
          warn("Greedy is a claim that needs a reason", "Making change with coins 1, 3, 4 for amount 6: greedy takes 4 + 1 + 1 (three coins), but 3 + 3 (two coins) is better. When you cannot justify the local choice, use dynamic programming, which is the next chapter."),
        ],
      },
    ],
    takeaways: [
      "Binary search halves the range, and an invariant keeps the loop honest.",
      "You can binary search any monotonic yes/no check, not just sorted arrays.",
      "Write the check function first, then the search loop.",
      "Sort, then sweep, simplifies intervals and many pairing problems.",
      "Greedy needs an exchange argument. Otherwise reach for dynamic programming.",
    ],
    exercises: [
      {
        prompt: "Find the first and last position of a target in a sorted slice with repeats.",
        hint: "Use `lowerBound(target)` for the first, and `lowerBound(target+1) - 1` for the last.",
      },
      {
        prompt: "Split an array into m parts to minimise the largest part sum (Split Array Largest Sum).",
        hint: "Binary search the largest sum. The check function greedily counts how many parts you need for a given limit.",
      },
      {
        prompt: "Explain in two sentences why sorting intervals by start works for merging but sorting by end works for removing overlaps.",
        hint: "What question does each algorithm ask about the interval it is looking at?",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  "week-7": {
    id: "week-7",
    title: "Dynamic Programming: One Dimension",
    subtitle:
      "Recursion that remembers, and a recipe for defining states and transitions.",
    minutes: 45,
    outcomes: [
      "Recognise overlapping subproblems",
      "Define a dp state in one precise sentence",
      "Convert memoised recursion into a bottom-up loop",
      "Reduce memory with rolling variables",
    ],
    sections: [
      {
        id: "overlap",
        title: "Why plain recursion is wasteful",
        blocks: [
          p("The Fibonacci numbers are defined by fib(n) = fib(n-1) + fib(n-2). Writing that directly as recursion is correct, but look at how much work it repeats: fib(5) calls fib(4) and fib(3), and fib(4) calls fib(3) again. The number of calls roughly doubles with each step, which is O(2ⁿ)."),
          p("The problem is that the same subproblem is solved over and over. Dynamic programming (DP) fixes this by solving each distinct subproblem once and storing the answer. The first way to do it is memoisation: keep ordinary recursion, but check a map before computing."),
          code(
            `
func fib(n int, memo map[int]int) int {
	if n <= 1 {
		return n
	}
	if v, ok := memo[n]; ok {
		return v
	}
	memo[n] = fib(n-1, memo) + fib(n-2, memo)
	return memo[n]
}`,
            "O(n) time: each value of n is computed once."
          ),
          idea("DP is for problems with two properties", "Overlapping subproblems (the same smaller question appears many times) and optimal substructure (the answer to the big question is built from answers to smaller ones). If a problem lacks the first property, plain recursion is already fine."),
        ],
      },
      {
        id: "recipe",
        title: "The recipe",
        blocks: [
          p("The second way is tabulation: fill a table from the smallest cases upward with a loop, so no recursion is needed. Both are the same idea. Use this recipe for either."),
          olist([
            "State: finish the sentence 'dp[i] means ...' precisely. This is the hardest and most important step.",
            "Base cases: the smallest values of i whose answers you know without thinking.",
            "Transition: how dp[i] is built from smaller states, the heart of the solution.",
            "Order: fill the table so every state you need is already computed.",
            "Answer: which cell is the final answer, usually dp[n].",
          ]),
          p("Try it on Climbing Stairs. You can climb 1 or 2 steps at a time. How many different ways can you reach step n?"),
          list([
            "State: dp[i] is the number of ways to reach step i.",
            "Base cases: dp[0] = 1 (one way to stand still), dp[1] = 1.",
            "Transition: the last move was either 1 step from i-1 or 2 steps from i-2, so dp[i] = dp[i-1] + dp[i-2].",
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
          p("Since dp[i] only needs the previous two values, you do not need the whole table. Keep two variables and roll them forward. This reduces space to O(1)."),
          code(
            `
func climbStairs(n int) int {
	prev2, prev1 := 1, 1
	for i := 2; i <= n; i++ {
		prev2, prev1 = prev1, prev1+prev2
	}
	return prev1
}`,
            "Tuple assignment evaluates the right side first, so both values use the old numbers."
          ),
        ],
      },
      {
        id: "take-or-skip",
        title: "Take or skip: House Robber",
        blocks: [
          p("You walk along a street of houses with money, and you cannot rob two adjacent houses. What is the most you can take? At each house you have a choice. Skip it, and keep the best you had up to the previous house. Or take it, add its money, and combine with the best up to two houses back."),
          list([
            "State: dp[i] is the best total using the first i houses.",
            "Transition: dp[i] = max(dp[i-1], dp[i-2] + nums[i-1]).",
          ]),
          code(
            `
func rob(nums []int) int {
	prev2, prev1 := 0, 0 // best up to two houses ago, and one house ago
	for _, n := range nums {
		prev2, prev1 = prev1, max(prev1, prev2+n)
	}
	return prev1
}`,
            "O(n) time, O(1) space."
          ),
          trace(
            "nums = [2, 7, 9, 3]",
            ["House", "Skip (prev1)", "Take (prev2 + n)", "New best"],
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
        title: "Unbounded choices: Coin Change",
        blocks: [
          p("Given coin values and an amount, find the fewest coins that make the amount, or -1 if impossible. We saw that greedy can fail here, so we use DP."),
          list([
            "State: dp[a] is the fewest coins needed to make amount a.",
            "Base case: dp[0] = 0. Every other cell starts as 'impossible', a big number such as amount + 1.",
            "Transition: for each coin c that is at most a, dp[a] = min(dp[a], dp[a-c] + 1).",
          ]),
          code(
            `
func coinChange(coins []int, amount int) int {
	dp := make([]int, amount+1)
	for a := 1; a <= amount; a++ {
		dp[a] = amount + 1 // larger than any real answer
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
          p("For example dp[11] = 3 because 11 = 5 + 5 + 1. Trust the table: each cell only used cells to its left, which were already filled."),
          warn("A vague state gives a wrong transition", "If you cannot say exactly what dp[i] means, stop and rewrite the sentence. Most DP bugs are not coding errors, they are state definitions that do not match the transition."),
        ],
      },
    ],
    takeaways: [
      "DP is recursion plus remembering, for problems where the same subproblems repeat.",
      "Always write: dp[i] means ..., base cases, transition, order, answer.",
      "Memoisation (top-down) and tabulation (bottom-up) are the same idea.",
      "If dp[i] only needs a few previous cells, roll variables to save space.",
      "Greedy can fail where DP succeeds. Coin Change is the standard example.",
    ],
    exercises: [
      {
        prompt: "Min Cost Climbing Stairs: each step has a cost and you may start at step 0 or 1. Define dp[i] and write the transition.",
        hint: "dp[i] is the minimum cost to stand on step i. You arrived from i-1 or i-2.",
      },
      {
        prompt: "Word Break: can a string be split into dictionary words?",
        hint: "dp[i] is true if the first i characters can be split. Try every j < i where dp[j] is true and s[j:i] is a word.",
      },
      {
        prompt: "Convert the memoised `fib` into a bottom-up loop with two variables. Which step reduced the memory?",
        hint: "What did fib(n) depend on? Only the last two results, so older ones can be thrown away.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  "week-8": {
    id: "week-8",
    title: "Dynamic Programming: Two Dimensions",
    subtitle:
      "Tables with two indices: grids, subsequences, and comparing two strings.",
    minutes: 45,
    outcomes: [
      "Define a state with two indices and fill the table in dependency order",
      "Solve grid path counting",
      "Solve Longest Common Subsequence and Longest Increasing Subsequence",
      "Debug a DP by printing a small table",
    ],
    sections: [
      {
        id: "two-indices",
        title: "When one index is not enough",
        blocks: [
          p("In the last chapter, the state was a single number: a step, a house, an amount. Some problems need two numbers to describe a subproblem. A position in a grid has a row and a column. Comparing two strings needs how far you are into each. The recipe is unchanged: define the state, base cases, transition, order and answer. The table simply has two dimensions."),
          p("In Go, a 2D table is a slice of slices, and each row must be allocated."),
          code(
            `
dp := make([][]int, m+1)
for i := range dp {
	dp[i] = make([]int, n+1)
}`,
            "m+1 rows and n+1 columns, leaving room for the 'empty' base case at index 0."
          ),
        ],
      },
      {
        id: "grid-paths",
        title: "Grid paths",
        blocks: [
          p("A robot starts at the top-left of an m by n grid and may only move right or down. How many different paths reach the bottom-right?"),
          list([
            "State: dp[i][j] is the number of ways to reach cell (i, j).",
            "Base cases: the first row and first column have exactly one way each (straight along the edge).",
            "Transition: you arrived from above or from the left, so dp[i][j] = dp[i-1][j] + dp[i][j-1].",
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
				dp[i][j] = 1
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
          p("There are 10 paths. Each cell is the sum of the cell above and the cell to its left, so the table fills itself once the edges are set."),
        ],
      },
      {
        id: "lcs",
        title: "Comparing two strings: LCS",
        blocks: [
          p("A subsequence keeps the original order but may skip characters, unlike a substring which must be contiguous. The Longest Common Subsequence (LCS) of two strings is the longest sequence that appears in both, in order. For 'abcde' and 'ace' it is 'ace', length 3."),
          list([
            "State: dp[i][j] is the LCS length of the first i characters of a and the first j characters of b.",
            "Base cases: dp[0][j] and dp[i][0] are 0, because an empty string has nothing in common.",
            "Transition if the current characters a[i-1] and b[j-1] are equal: they extend the best answer without both of them, dp[i][j] = dp[i-1][j-1] + 1.",
            "Transition otherwise: drop a character from one side and keep the better result, dp[i][j] = max(dp[i-1][j], dp[i][j-1]).",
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
            "O(m × n) time and space. Index i-1 is used because dp row i is about the first i characters."
          ),
          trace(
            "a = \"abcde\", b = \"ace\"",
            ["", "\"\"", "a", "c", "e"],
            [
              ["\"\"", "0", "0", "0", "0"],
              ["a", "0", "1", "1", "1"],
              ["b", "0", "1", "1", "1"],
              ["c", "0", "1", "2", "2"],
              ["d", "0", "1", "2", "2"],
              ["e", "0", "1", "2", "3"],
            ]
          ),
          tip("Print the table when stuck", "For a small example, print the dp table and compare it with one you work out by hand. A wrong base case or wrong loop order jumps out immediately."),
        ],
      },
      {
        id: "lis",
        title: "Longest Increasing Subsequence",
        blocks: [
          p("Find the length of the longest strictly increasing subsequence of a slice. This one only needs a one-dimensional table, but it belongs here because it uses the same 'compare with everything earlier' structure."),
          list([
            "State: dp[i] is the length of the longest increasing subsequence that ends at nums[i].",
            "Base: every element alone is a subsequence of length 1.",
            "Transition: for every earlier j with nums[j] < nums[i], we can extend it, so dp[i] = max(dp[i], dp[j] + 1).",
            "Answer: the maximum over all dp[i], because the best subsequence can end anywhere.",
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
            "O(n²) time, O(n) space. A binary search technique reaches O(n log n)."
          ),
          trace(
            "nums = [10, 9, 2, 5, 3, 7, 101, 18]",
            ["i", "nums[i]", "dp[i]", "Why"],
            [
              ["0", "10", "1", "alone"],
              ["1", "9", "1", "nothing smaller before it"],
              ["2", "2", "1", "nothing smaller before it"],
              ["3", "5", "2", "extends 2"],
              ["4", "3", "2", "extends 2"],
              ["5", "7", "3", "extends 5 (or 3)"],
              ["6", "101", "4", "extends 7"],
              ["7", "18", "4", "extends 7"],
            ]
          ),
          p("The answer is 4, for example [2, 5, 7, 101]. Notice that the answer is the largest value in the table, not the last one."),
          warn("Subsequence is not substring", "A substring must be contiguous. A subsequence may skip elements. Mixing them up changes the whole problem and its transition."),
        ],
      },
    ],
    takeaways: [
      "A 2D state is two indices describing a smaller version of the problem.",
      "Allocate a table with an extra row and column for the empty base case.",
      "Fill the table in an order where the cells you need are already done.",
      "LCS: equal characters extend the diagonal, otherwise take the better of up or left.",
      "Print a small table to debug.",
    ],
    exercises: [
      {
        prompt: "Unique Paths II: some cells are blocked. How does the transition change?",
        hint: "A blocked cell has 0 ways. Be careful with the first row and column after a block.",
      },
      {
        prompt: "Edit Distance: the minimum insert, delete and replace operations to turn one word into another.",
        hint: "dp[i][j] is the cost for the first i and j characters. When characters differ, take 1 + the best of the three neighbours.",
      },
      {
        prompt: "In LCS, why does the answer live at dp[m][n] but in LIS at the maximum of the table?",
        hint: "What does each dp cell promise about where the subsequence ends?",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  "week-9": {
    id: "week-9",
    title: "Revision and Pattern Recognition",
    subtitle:
      "Turn nine chapters of techniques into reflexes you can use on a problem you have never seen.",
    minutes: 30,
    outcomes: [
      "Map the wording of a problem to the pattern most likely to solve it",
      "Run a timed practice session and learn from it",
      "Keep a mistake log that actually improves you",
      "Know what to learn next",
    ],
    sections: [
      {
        id: "recall",
        title: "Recognition versus recall",
        blocks: [
          p("Reading a solution and nodding along feels like learning, but it is only recognition. The skill you need in an interview or in real work is recall: starting from a blank page with a new problem and building the solution yourself. Revision week is about practising recall."),
          p("The rule is simple. Close your notes, pick a problem you solved before, and re-solve it from scratch while explaining your reasoning aloud. If you are stuck, do not copy code. Go back to the chapter, find the idea you forgot, and try again."),
        ],
      },
      {
        id: "patterns",
        title: "Which pattern is it?",
        blocks: [
          p("Most problems give away their pattern in how they are worded. Use this table as a first guess, then verify with a small example."),
          trace(
            "Problem signals and patterns",
            ["If you see", "Think", "Go tools"],
            [
              ["Sorted array, find a pair, compare both ends", "Two pointers", "l, r indices"],
              ["Longest or shortest subarray/substring with a condition", "Sliding window", "left, right, map for counts"],
              ["Have I seen this? How many times?", "Hash set or map", "map, struct{}"],
              ["Matching nested things, undo, most recent unfinished", "Stack", "slice with append"],
              ["Level by level, fewest steps, nearest", "BFS", "slice queue with head index"],
              ["Explore every region, count components, all paths", "DFS", "recursion, visited marker"],
              ["Top k, k-th largest, repeatedly the best item", "Heap", "container/heap"],
              ["Sorted or monotonic yes/no, minimum that works", "Binary search", "lo, hi, mid, check function"],
              ["Overlapping ranges, scheduling", "Sort then sweep, greedy", "slices.SortFunc"],
              ["Count ways, min cost, best value over choices", "Dynamic programming", "dp slice, rolling variables"],
              ["Linked list, cycles, middle", "Dummy node, slow and fast pointers", "ListNode"],
            ]
          ),
          p("If two patterns seem possible, compare their costs using the constraints from chapter 0. The pattern that fits within the target complexity is the one to try first."),
        ],
      },
      {
        id: "practice-loop",
        title: "A 25-minute practice loop",
        blocks: [
          olist([
            "Minutes 0 to 5: restate the problem, write one example, name the likely pattern and its complexity.",
            "Minutes 5 to 20: write the Go solution and a small table-driven test.",
            "Minutes 20 to 25: test the edge cases, explain the solution aloud, and write the final complexity.",
          ]),
          p("If time runs out, that is useful information, not failure. Look at the solution, then immediately close it and write the solution again from memory. Schedule the same problem again after 3 days and after 7 days."),
          tip("Hints are data", "Whenever you need a hint, write down which idea it was. After a few weeks that list tells you exactly which pattern to review."),
        ],
      },
      {
        id: "mistake-log",
        title: "Keep a mistake log",
        blocks: [
          p("After every problem, write three lines. They take two minutes and are the most valuable part of your practice."),
          code(
            `
Problem: 560 Subarray Sum Equals K
Pattern: prefix sum + hash map, O(n) time, O(n) space
Mistake: forgot to seed the map with {0: 1}, so subarrays starting at index 0 were missed`,
            "One entry. Keep them in a single file in your repo."
          ),
          p("Once a week, reread the log. You will notice that your mistakes repeat: off-by-one in binary search, forgetting nil checks, marking visited too late. Naming a mistake pattern is how you stop making it."),
        ],
      },
      {
        id: "next",
        title: "Where to go next",
        blocks: [
          p("You now know the core of most coding interviews. These topics build directly on what you learned."),
          list([
            "Backtracking: DFS that builds choices one at a time and undoes them. Subsets, permutations, N-Queens.",
            "Tries: a tree of characters for fast prefix lookups, used in autocomplete.",
            "Union-Find: tracks which nodes are connected as edges arrive, great for components and cycle detection.",
            "Dijkstra's algorithm: shortest paths when edges have weights, built with a heap.",
            "Bit manipulation: tricks with XOR, shifts and masks.",
            "Monotonic stack and deque: next greater element, sliding window maximum.",
          ]),
          p("Learn each the same way you learned these: read the idea, trace a small example by hand, write it in Go with tests, and solve three problems."),
        ],
      },
    ],
    takeaways: [
      "Recall is the skill. Recognition only feels like it.",
      "Problem wording points at patterns. Verify with the constraints.",
      "Use a timed loop and revisit after 3 and 7 days.",
      "Hints and mistakes are data. Log them and reread weekly.",
    ],
    exercises: [
      {
        prompt: "Pick five problems from earlier weeks. For each, write the pattern, complexity and a 'signal' phrase before opening the editor.",
        hint: "Use the signal table. If you cannot name the pattern in two minutes, reread that chapter's first section.",
      },
      {
        prompt: "Do one 25-minute mock with a problem you have never seen, and write your mistake log entry.",
        hint: "Pick a problem labelled Medium from a pattern you feel only 70 percent sure about.",
      },
    ],
  },
}