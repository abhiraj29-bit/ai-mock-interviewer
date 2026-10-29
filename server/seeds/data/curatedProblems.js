/**
 * Curated standard DSA problems covering core interview topics:
 * - Arrays & Hashing
 * - Two Pointers
 * - Sliding Window
 * - Binary Search
 * - Stack
 * - Dynamic Programming
 */

const curatedProblems = [
  // ── 1. CONTAINS DUPLICATE (Easy) ──────────────────────────
  {
    title: "Contains Duplicate",
    slug: "contains-duplicate",
    difficulty: "Easy",
    tags: ["Array", "Hash Table", "Sorting"],
    description: `# Contains Duplicate

Given an integer array \`nums\`, return \`true\` if any value appears **at least twice** in the array, and return \`false\` if every element is distinct.

### Input Format
- **Line 1:** An integer \`n\`, the length of the array.
- **Line 2:** \`n\` space-separated integers representing \`nums\`.

### Output Format
- Print \`true\` if duplicate exists, otherwise \`false\`.

### Examples
**Example 1:**
\`\`\`
Input:
4
1 2 3 1

Output:
true
\`\`\`

**Example 2:**
\`\`\`
Input:
4
1 2 3 4

Output:
false
\`\`\`
`,
    constraints: ["1 <= nums.length <= 10^5", "-10^9 <= nums[i] <= 10^9"],
    timeLimitMs: 2000,
    memoryLimitKb: 128000,
    checkerType: "trimmed",
    starterCode: {
      python: `import sys

def contains_duplicate():
    input_data = sys.stdin.read().split()
    if not input_data:
        print("false")
        return
    n = int(input_data[0])
    nums = [int(x) for x in input_data[1:n+1]]
    
    # Write your solution here
    seen = set()
    for num in nums:
        if num in seen:
            print("true")
            return
        seen.add(num)
    print("false")

if __name__ == '__main__':
    contains_duplicate()
`,
      javascript: `const fs = require('fs');

function containsDuplicate() {
    const input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);
    if (!input || input.length < 2) {
        console.log("false");
        return;
    }
    const n = parseInt(input[0], 10);
    const nums = input.slice(1, n + 1).map(Number);
    
    // Write your solution here
    const seen = new Set();
    for (const num of nums) {
        if (seen.has(num)) {
            console.log("true");
            return;
        }
        seen.add(num);
    }
    console.log("false");
}

containsDuplicate();
`,
      cpp: `#include <iostream>
#include <vector>
#include <unordered_set>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    int n;
    if (!(cin >> n)) {
        cout << "false\\n";
        return 0;
    }
    unordered_set<int> seen;
    bool hasDuplicate = false;
    for (int i = 0; i < n; i++) {
        int val;
        cin >> val;
        if (seen.count(val)) {
            hasDuplicate = true;
        }
        seen.insert(val);
    }
    cout << (hasDuplicate ? "true" : "false") << "\\n";
    return 0;
}
`,
      java: `import java.util.*;
import java.io.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        if (line == null) {
            System.out.println("false");
            return;
        }
        int n = Integer.parseInt(line.trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        Set<Integer> seen = new HashSet<>();
        boolean found = false;
        for (int i = 0; i < n; i++) {
            int val = Integer.parseInt(st.nextToken());
            if (!seen.add(val)) {
                found = true;
            }
        }
        System.out.println(found ? "true" : "false");
    }
}
`,
    },
    sampleTestCases: [
      { input: "4\n1 2 3 1", expectedOutput: "true", explanation: "1 repeats" },
      { input: "4\n1 2 3 4", expectedOutput: "false", explanation: "All elements distinct" },
      { input: "10\n1 1 1 3 3 4 3 2 4 2", expectedOutput: "true", explanation: "Multiple duplicates" },
    ],
    hiddenTestCases: [
      { input: "1\n99", expectedOutput: "false" },
      { input: "2\n-1 -1", expectedOutput: "true" },
      { input: "5\n-5 -4 -3 -2 -1", expectedOutput: "false" },
      { input: "6\n0 100 200 0 300 400", expectedOutput: "true" },
      { input: "4\n1000000000 -1000000000 1000000000 5", expectedOutput: "true" },
    ],
  },

  // ── 2. VALID ANAGRAM (Easy) ───────────────────────────────
  {
    title: "Valid Anagram",
    slug: "valid-anagram",
    difficulty: "Easy",
    tags: ["Hash Table", "String", "Sorting"],
    description: `# Valid Anagram

Given two strings \`s\` and \`t\`, return \`true\` if \`t\` is an anagram of \`s\`, and \`false\` otherwise.

An **Anagram** is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.

### Input Format
- **Line 1:** String \`s\`.
- **Line 2:** String \`t\`.

### Output Format
- Print \`true\` if anagram, otherwise \`false\`.

### Examples
**Example 1:**
\`\`\`
Input:
anagram
nagaram

Output:
true
\`\`\`

**Example 2:**
\`\`\`
Input:
rat
car

Output:
false
\`\`\`
`,
    constraints: ["1 <= s.length, t.length <= 5 * 10^4", "s and t consist of lowercase English letters."],
    timeLimitMs: 2000,
    memoryLimitKb: 128000,
    checkerType: "trimmed",
    starterCode: {
      python: `import sys

def is_anagram():
    lines = sys.stdin.read().split()
    if len(lines) < 2:
        print("false")
        return
    s, t = lines[0], lines[1]
    
    # Write your solution here
    if len(s) != len(t):
        print("false")
        return
    
    count = {}
    for c in s:
        count[c] = count.get(c, 0) + 1
    for c in t:
        count[c] = count.get(c, 0) - 1
        if count[c] < 0:
            print("false")
            return
    print("true")

if __name__ == '__main__':
    is_anagram()
`,
      javascript: `const fs = require('fs');

function isAnagram() {
    const lines = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);
    if (lines.length < 2) {
        console.log("false");
        return;
    }
    const [s, t] = lines;
    if (s.length !== t.length) {
        console.log("false");
        return;
    }
    const map = new Map();
    for (const c of s) map.set(c, (map.get(c) || 0) + 1);
    for (const c of t) {
        const count = (map.get(c) || 0) - 1;
        if (count < 0) {
            console.log("false");
            return;
        }
        map.set(c, count);
    }
    console.log("true");
}

isAnagram();
`,
      cpp: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    string s, t;
    if (!(cin >> s >> t)) {
        cout << "false\\n";
        return 0;
    }
    if (s.length() != t.length()) {
        cout << "false\\n";
        return 0;
    }
    vector<int> counts(26, 0);
    for (char c : s) counts[c - 'a']++;
    for (char c : t) {
        if (--counts[c - 'a'] < 0) {
            cout << "false\\n";
            return 0;
        }
    }
    cout << "true\\n";
    return 0;
}
`,
      java: `import java.util.*;
import java.io.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine();
        String t = br.readLine();
        if (s == null || t == null) {
            System.out.println("false");
            return;
        }
        s = s.trim();
        t = t.trim();
        if (s.length() != t.length()) {
            System.out.println("false");
            return;
        }
        int[] counts = new int[26];
        for (char c : s.toCharArray()) counts[c - 'a']++;
        for (char c : t.toCharArray()) {
            if (--counts[c - 'a'] < 0) {
                System.out.println("false");
                return;
            }
        }
        System.out.println("true");
    }
}
`,
    },
    sampleTestCases: [
      { input: "anagram\nnagaram", expectedOutput: "true" },
      { input: "rat\ncar", expectedOutput: "false" },
      { input: "a\na", expectedOutput: "true" },
    ],
    hiddenTestCases: [
      { input: "a\nab", expectedOutput: "false" },
      { input: "listen\nsilent", expectedOutput: "true" },
      { input: "triangle\nintegral", expectedOutput: "true" },
      { input: "aabbcc\nabcabc", expectedOutput: "true" },
      { input: "aabbcc\naabbcd", expectedOutput: "false" },
    ],
  },

  // ── 3. BEST TIME TO BUY AND SELL STOCK (Easy) ─────────────
  {
    title: "Best Time to Buy and Sell Stock",
    slug: "best-time-to-buy-and-sell-stock",
    difficulty: "Easy",
    tags: ["Array", "Dynamic Programming"],
    description: `# Best Time to Buy and Sell Stock

You are given an array \`prices\` where \`prices[i]\` is the price of a given stock on the $i$-th day.

You want to maximize your profit by choosing a **single day** to buy one stock and choosing a **different day in the future** to sell that stock.

Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return \`0\`.

### Input Format
- **Line 1:** An integer \`n\`, the number of days.
- **Line 2:** \`n\` space-separated integers representing \`prices\`.

### Output Format
- Print a single integer representing the maximum profit.

### Examples
**Example 1:**
\`\`\`
Input:
6
7 1 5 3 6 4

Output:
5
Explanation: Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6 - 1 = 5.
\`\`\`

**Example 2:**
\`\`\`
Input:
5
7 6 4 3 1

Output:
0
Explanation: Prices decline every day, so no profit is possible.
\`\`\`
`,
    constraints: ["1 <= prices.length <= 10^5", "0 <= prices[i] <= 10^4"],
    timeLimitMs: 2000,
    memoryLimitKb: 128000,
    checkerType: "trimmed",
    starterCode: {
      python: `import sys

def max_profit():
    input_data = sys.stdin.read().split()
    if not input_data:
        print(0)
        return
    n = int(input_data[0])
    prices = [int(x) for x in input_data[1:n+1]]
    
    # Write your solution here
    min_price = float('inf')
    max_p = 0
    for price in prices:
        if price < min_price:
            min_price = price
        elif price - min_price > max_p:
            max_p = price - min_price
    print(max_p)

if __name__ == '__main__':
    max_profit()
`,
      javascript: `const fs = require('fs');

function maxProfit() {
    const input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);
    if (!input || input.length < 2) {
        console.log(0);
        return;
    }
    const n = parseInt(input[0], 10);
    const prices = input.slice(1, n + 1).map(Number);
    
    let minPrice = Infinity;
    let maxProfitVal = 0;
    for (const p of prices) {
        if (p < minPrice) minPrice = p;
        else if (p - minPrice > maxProfitVal) maxProfitVal = p - minPrice;
    }
    console.log(maxProfitVal);
}

maxProfit();
`,
      cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    int n;
    if (!(cin >> n) || n <= 1) {
        cout << 0 << "\\n";
        return 0;
    }
    int minPrice = 1e9, maxProfit = 0;
    for (int i = 0; i < n; i++) {
        int price;
        cin >> price;
        minPrice = min(minPrice, price);
        maxProfit = max(maxProfit, price - minPrice);
    }
    cout << maxProfit << "\\n";
    return 0;
}
`,
      java: `import java.util.*;
import java.io.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        if (line == null) {
            System.out.println(0);
            return;
        }
        int n = Integer.parseInt(line.trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int minPrice = Integer.MAX_VALUE;
        int maxProfit = 0;
        for (int i = 0; i < n; i++) {
            int price = Integer.parseInt(st.nextToken());
            if (price < minPrice) minPrice = price;
            else if (price - minPrice > maxProfit) maxProfit = price - minPrice;
        }
        System.out.println(maxProfit);
    }
}
`,
    },
    sampleTestCases: [
      { input: "6\n7 1 5 3 6 4", expectedOutput: "5" },
      { input: "5\n7 6 4 3 1", expectedOutput: "0" },
      { input: "2\n1 4", expectedOutput: "3" },
    ],
    hiddenTestCases: [
      { input: "1\n10", expectedOutput: "0" },
      { input: "5\n2 4 1 7 5", expectedOutput: "6" },
      { input: "6\n3 2 6 5 0 3", expectedOutput: "4" },
      { input: "4\n1 1 1 1", expectedOutput: "0" },
      { input: "5\n10 20 30 40 50", expectedOutput: "40" },
    ],
  },

  // ── 4. VALID PALINDROME (Easy) ────────────────────────────
  {
    title: "Valid Palindrome",
    slug: "valid-palindrome",
    difficulty: "Easy",
    tags: ["Two Pointers", "String"],
    description: `# Valid Palindrome

A phrase is a **palindrome** if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers.

Given a string \`s\`, return \`true\` if it is a palindrome, or \`false\` otherwise.

### Input Format
- A single line containing the string \`s\`.

### Output Format
- Print \`true\` if valid palindrome, otherwise \`false\`.

### Examples
**Example 1:**
\`\`\`
Input:
A man, a plan, a canal: Panama

Output:
true
Explanation: "amanaplanacanalpanama" is a palindrome.
\`\`\`

**Example 2:**
\`\`\`
Input:
race a car

Output:
false
Explanation: "raceacar" is not a palindrome.
\`\`\`
`,
    constraints: ["1 <= s.length <= 2 * 10^5", "s consists only of printable ASCII characters."],
    timeLimitMs: 2000,
    memoryLimitKb: 128000,
    checkerType: "trimmed",
    starterCode: {
      python: `import sys

def is_palindrome():
    s = sys.stdin.readline()
    if not s:
        print("true")
        return
    filtered = [c.lower() for c in s if c.isalnum()]
    print("true" if filtered == filtered[::-1] else "false")

if __name__ == '__main__':
    is_palindrome()
`,
      javascript: `const fs = require('fs');

function isPalindrome() {
    const s = fs.readFileSync(0, 'utf-8');
    const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');
    let left = 0, right = clean.length - 1;
    while (left < right) {
        if (clean[left] !== clean[right]) {
            console.log("false");
            return;
        }
        left++;
        right--;
    }
    console.log("true");
}

isPalindrome();
`,
      cpp: `#include <iostream>
#include <string>
#include <cctype>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    string s;
    if (!getline(cin, s)) {
        cout << "true\\n";
        return 0;
    }
    int left = 0, right = (int)s.length() - 1;
    while (left < right) {
        while (left < right && !isalnum((unsigned char)s[left])) left++;
        while (left < right && !isalnum((unsigned char)s[right])) right--;
        if (tolower((unsigned char)s[left]) != tolower((unsigned char)s[right])) {
            cout << "false\\n";
            return 0;
        }
        left++;
        right--;
    }
    cout << "true\\n";
    return 0;
}
`,
      java: `import java.util.*;
import java.io.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine();
        if (s == null) {
            System.out.println("true");
            return;
        }
        int left = 0, right = s.length() - 1;
        while (left < right) {
            while (left < right && !Character.isLetterOrDigit(s.charAt(left))) left++;
            while (left < right && !Character.isLetterOrDigit(s.charAt(right))) right--;
            if (Character.toLowerCase(s.charAt(left)) != Character.toLowerCase(s.charAt(right))) {
                System.out.println("false");
                return;
            }
            left++;
            right--;
        }
        System.out.println("true");
    }
}
`,
    },
    sampleTestCases: [
      { input: "A man, a plan, a canal: Panama", expectedOutput: "true" },
      { input: "race a car", expectedOutput: "false" },
      { input: " ", expectedOutput: "true" },
    ],
    hiddenTestCases: [
      { input: "0P", expectedOutput: "false" },
      { input: "ab_a", expectedOutput: "true" },
      { input: "12321", expectedOutput: "true" },
      { input: "No lemon, no melon", expectedOutput: "true" },
      { input: "Was it a car or a cat I saw?", expectedOutput: "true" },
    ],
  },

  // ── 5. BINARY SEARCH (Easy) ───────────────────────────────
  {
    title: "Binary Search",
    slug: "binary-search",
    difficulty: "Easy",
    tags: ["Array", "Binary Search"],
    description: `# Binary Search

Given an array of integers \`nums\` which is sorted in ascending order, and an integer \`target\`, write a function to search \`target\` in \`nums\`.

If \`target\` exists, return its **0-based index**. Otherwise, return \`-1\`.

You must write an algorithm with **O(log n)** runtime complexity.

### Input Format
- **Line 1:** An integer \`n\`, the length of \`nums\`.
- **Line 2:** \`n\` space-separated integers representing \`nums\`.
- **Line 3:** An integer \`target\`.

### Output Format
- Print the index of \`target\` or \`-1\`.

### Examples
**Example 1:**
\`\`\`
Input:
6
-1 0 3 5 9 12
9

Output:
4
\`\`\`

**Example 2:**
\`\`\`
Input:
6
-1 0 3 5 9 12
2

Output:
-1
\`\`\`
`,
    constraints: ["1 <= nums.length <= 10^4", "-10^4 < nums[i], target < 10^4", "All integers in nums are unique and sorted ascending."],
    timeLimitMs: 2000,
    memoryLimitKb: 128000,
    checkerType: "trimmed",
    starterCode: {
      python: `import sys

def binary_search():
    input_data = sys.stdin.read().split()
    if not input_data:
        print(-1)
        return
    n = int(input_data[0])
    nums = [int(x) for x in input_data[1:n+1]]
    target = int(input_data[n+1])
    
    left, right = 0, n - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            print(mid)
            return
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    print(-1)

if __name__ == '__main__':
    binary_search()
`,
      javascript: `const fs = require('fs');

function binarySearch() {
    const input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);
    if (!input || input.length < 3) {
        console.log(-1);
        return;
    }
    const n = parseInt(input[0], 10);
    const nums = input.slice(1, n + 1).map(Number);
    const target = parseInt(input[n + 1], 10);
    
    let left = 0, right = n - 1;
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (nums[mid] === target) {
            console.log(mid);
            return;
        }
        if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    console.log(-1);
}

binarySearch();
`,
      cpp: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    int n;
    if (!(cin >> n)) {
        cout << -1 << "\\n";
        return 0;
    }
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    int target;
    cin >> target;
    
    int left = 0, right = n - 1;
    int ans = -1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) {
            ans = mid;
            break;
        }
        if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    cout << ans << "\\n";
    return 0;
}
`,
      java: `import java.util.*;
import java.io.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        if (line == null) {
            System.out.println(-1);
            return;
        }
        int n = Integer.parseInt(line.trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = Integer.parseInt(st.nextToken());
        int target = Integer.parseInt(br.readLine().trim());
        
        int left = 0, right = n - 1;
        int ans = -1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) {
                ans = mid;
                break;
            }
            if (nums[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        System.out.println(ans);
    }
}
`,
    },
    sampleTestCases: [
      { input: "6\n-1 0 3 5 9 12\n9", expectedOutput: "4" },
      { input: "6\n-1 0 3 5 9 12\n2", expectedOutput: "-1" },
      { input: "1\n5\n5", expectedOutput: "0" },
    ],
    hiddenTestCases: [
      { input: "1\n5\n-5", expectedOutput: "-1" },
      { input: "2\n2 5\n5", expectedOutput: "1" },
      { input: "2\n2 5\n2", expectedOutput: "0" },
      { input: "5\n1 3 5 7 9\n1", expectedOutput: "0" },
      { input: "5\n1 3 5 7 9\n9", expectedOutput: "4" },
    ],
  },

  // ── 6. CLIMBING STAIRS (Easy) ─────────────────────────────
  {
    title: "Climbing Stairs",
    slug: "climbing-stairs",
    difficulty: "Easy",
    tags: ["Math", "Dynamic Programming", "Memoization"],
    description: `# Climbing Stairs

You are climbing a staircase. It takes \`n\` steps to reach the top.

Each time you can either climb **1** or **2** steps. In how many distinct ways can you climb to the top?

### Input Format
- A single integer \`n\`.

### Output Format
- Print a single integer representing the number of distinct ways.

### Examples
**Example 1:**
\`\`\`
Input:
2

Output:
2
Explanation: 1. 1 step + 1 step, 2. 2 steps
\`\`\`

**Example 2:**
\`\`\`
Input:
3

Output:
3
Explanation: 1. 1+1+1, 2. 1+2, 3. 2+1
\`\`\`
`,
    constraints: ["1 <= n <= 45"],
    timeLimitMs: 2000,
    memoryLimitKb: 128000,
    checkerType: "trimmed",
    starterCode: {
      python: `import sys

def climb_stairs():
    line = sys.stdin.readline()
    if not line:
        return
    n = int(line.strip())
    if n <= 2:
        print(n)
        return
    a, b = 1, 2
    for _ in range(3, n + 1):
        a, b = b, a + b
    print(b)

if __name__ == '__main__':
    climb_stairs()
`,
      javascript: `const fs = require('fs');

function climbStairs() {
    const raw = fs.readFileSync(0, 'utf-8').trim();
    if (!raw) return;
    const n = parseInt(raw, 10);
    if (n <= 2) {
        console.log(n);
        return;
    }
    let a = 1, b = 2;
    for (let i = 3; i <= n; i++) {
        const next = a + b;
        a = b;
        b = next;
    }
    console.log(b);
}

climbStairs();
`,
      cpp: `#include <iostream>
using namespace std;

int main() {
    int n;
    if (!(cin >> n)) return 0;
    if (n <= 2) {
        cout << n << "\\n";
        return 0;
    }
    int a = 1, b = 2;
    for (int i = 3; i <= n; i++) {
        int next = a + b;
        a = b;
        b = next;
    }
    cout << b << "\\n";
    return 0;
}
`,
      java: `import java.util.*;
import java.io.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        if (line == null) return;
        int n = Integer.parseInt(line.trim());
        if (n <= 2) {
            System.out.println(n);
            return;
        }
        int a = 1, b = 2;
        for (int i = 3; i <= n; i++) {
            int next = a + b;
            a = b;
            b = next;
        }
        System.out.println(b);
    }
}
`,
    },
    sampleTestCases: [
      { input: "2", expectedOutput: "2" },
      { input: "3", expectedOutput: "3" },
      { input: "4", expectedOutput: "5" },
    ],
    hiddenTestCases: [
      { input: "1", expectedOutput: "1" },
      { input: "5", expectedOutput: "8" },
      { input: "10", expectedOutput: "89" },
      { input: "20", expectedOutput: "10946" },
      { input: "35", expectedOutput: "14930352" },
    ],
  },

  // ── 7. MAXIMUM SUBARRAY (Medium) ──────────────────────────
  {
    title: "Maximum Subarray",
    slug: "maximum-subarray",
    difficulty: "Medium",
    tags: ["Array", "Divide and Conquer", "Dynamic Programming"],
    description: `# Maximum Subarray

Given an integer array \`nums\`, find the subarray with the largest sum, and return **its sum** (Kadane's Algorithm).

### Input Format
- **Line 1:** An integer \`n\`, the length of \`nums\`.
- **Line 2:** \`n\` space-separated integers representing \`nums\`.

### Output Format
- Print a single integer representing the maximum subarray sum.

### Examples
**Example 1:**
\`\`\`
Input:
9
-2 1 -3 4 -1 2 1 -5 4

Output:
6
Explanation: The subarray [4, -1, 2, 1] has the largest sum 6.
\`\`\`

**Example 2:**
\`\`\`
Input:
1
1

Output:
1
\`\`\`

**Example 3:**
\`\`\`
Input:
5
5 4 -1 7 8

Output:
23
\`\`\`
`,
    constraints: ["1 <= nums.length <= 10^5", "-10^4 <= nums[i] <= 10^4"],
    timeLimitMs: 2000,
    memoryLimitKb: 128000,
    checkerType: "trimmed",
    starterCode: {
      python: `import sys

def max_sub_array():
    input_data = sys.stdin.read().split()
    if not input_data:
        return
    n = int(input_data[0])
    nums = [int(x) for x in input_data[1:n+1]]
    
    max_sum = nums[0]
    curr_sum = nums[0]
    for num in nums[1:]:
        curr_sum = max(num, curr_sum + num)
        max_sum = max(max_sum, curr_sum)
    print(max_sum)

if __name__ == '__main__':
    max_sub_array()
`,
      javascript: `const fs = require('fs');

function maxSubArray() {
    const input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);
    if (!input || input.length < 2) return;
    const n = parseInt(input[0], 10);
    const nums = input.slice(1, n + 1).map(Number);
    
    let maxSum = nums[0];
    let currSum = nums[0];
    for (let i = 1; i < n; i++) {
        currSum = Math.max(nums[i], currSum + nums[i]);
        maxSum = Math.max(maxSum, currSum);
    }
    console.log(maxSum);
}

maxSubArray();
`,
      cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    int n;
    if (!(cin >> n)) return 0;
    long long maxSum = -1e18, currSum = 0;
    for (int i = 0; i < n; i++) {
        long long val;
        cin >> val;
        currSum = max(val, currSum + val);
        maxSum = max(maxSum, currSum);
    }
    cout << maxSum << "\\n";
    return 0;
}
`,
      java: `import java.util.*;
import java.io.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        if (line == null) return;
        int n = Integer.parseInt(line.trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        long maxSum = Long.MIN_VALUE, currSum = 0;
        for (int i = 0; i < n; i++) {
            long val = Long.parseLong(st.nextToken());
            currSum = Math.max(val, currSum + val);
            maxSum = Math.max(maxSum, currSum);
        }
        System.out.println(maxSum);
    }
}
`,
    },
    sampleTestCases: [
      { input: "9\n-2 1 -3 4 -1 2 1 -5 4", expectedOutput: "6" },
      { input: "1\n1", expectedOutput: "1" },
      { input: "5\n5 4 -1 7 8", expectedOutput: "23" },
    ],
    hiddenTestCases: [
      { input: "3\n-3 -2 -1", expectedOutput: "-1" },
      { input: "5\n-1 -2 -3 -4 -5", expectedOutput: "-1" },
      { input: "4\n10 -20 30 40", expectedOutput: "70" },
      { input: "6\n-2 -3 4 -1 -2 1", expectedOutput: "4" },
      { input: "5\n1 2 3 4 5", expectedOutput: "15" },
    ],
  },

  // ── 8. CONTAINER WITH MOST WATER (Medium) ──────────────────
  {
    title: "Container With Most Water",
    slug: "container-with-most-water",
    difficulty: "Medium",
    tags: ["Array", "Two Pointers", "Greedy"],
    description: `# Container With Most Water

You are given an integer array \`height\` of length \`n\`. There are \`n\` vertical lines drawn such that the two endpoints of the $i$-th line are \`(i, 0)\` and \`(i, height[i])\`.

Find two lines that together with the x-axis form a container, such that the container contains the most water.

Return the maximum amount of water a container can store.

### Input Format
- **Line 1:** An integer \`n\`.
- **Line 2:** \`n\` space-separated integers representing \`height\`.

### Output Format
- Print a single integer representing the maximum area.

### Examples
**Example 1:**
\`\`\`
Input:
9
1 8 6 2 5 4 8 3 7

Output:
49
Explanation: The max area is between index 1 (height 8) and index 8 (height 7), width = 7, min height = 7, area = 49.
\`\`\`

**Example 2:**
\`\`\`
Input:
2
1 1

Output:
1
\`\`\`
`,
    constraints: ["n == height.length", "2 <= n <= 10^5", "0 <= height[i] <= 10^4"],
    timeLimitMs: 2000,
    memoryLimitKb: 128000,
    checkerType: "trimmed",
    starterCode: {
      python: `import sys

def max_area():
    input_data = sys.stdin.read().split()
    if not input_data:
        return
    n = int(input_data[0])
    height = [int(x) for x in input_data[1:n+1]]
    
    left, right = 0, n - 1
    max_water = 0
    while left < right:
        h = min(height[left], height[right])
        max_water = max(max_water, h * (right - left))
        if height[left] < height[right]:
            left += 1
        else:
            right -= 1
    print(max_water)

if __name__ == '__main__':
    max_area()
`,
      javascript: `const fs = require('fs');

function maxArea() {
    const input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);
    if (!input || input.length < 3) return;
    const n = parseInt(input[0], 10);
    const height = input.slice(1, n + 1).map(Number);
    
    let left = 0, right = n - 1;
    let maxWater = 0;
    while (left < right) {
        const h = Math.min(height[left], height[right]);
        maxWater = Math.max(maxWater, h * (right - left));
        if (height[left] < height[right]) left++;
        else right--;
    }
    console.log(maxWater);
}

maxArea();
`,
      cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    int n;
    if (!(cin >> n)) return 0;
    vector<int> height(n);
    for (int i = 0; i < n; i++) cin >> height[i];
    
    int left = 0, right = n - 1;
    long long maxWater = 0;
    while (left < right) {
        long long h = min(height[left], height[right]);
        maxWater = max(maxWater, h * (right - left));
        if (height[left] < height[right]) left++;
        else right--;
    }
    cout << maxWater << "\\n";
    return 0;
}
`,
      java: `import java.util.*;
import java.io.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        if (line == null) return;
        int n = Integer.parseInt(line.trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] height = new int[n];
        for (int i = 0; i < n; i++) height[i] = Integer.parseInt(st.nextToken());
        
        int left = 0, right = n - 1;
        long maxWater = 0;
        while (left < right) {
            long h = Math.min(height[left], height[right]);
            maxWater = Math.max(maxWater, h * (right - left));
            if (height[left] < height[right]) left++;
            else right--;
        }
        System.out.println(maxWater);
    }
}
`,
    },
    sampleTestCases: [
      { input: "9\n1 8 6 2 5 4 8 3 7", expectedOutput: "49" },
      { input: "2\n1 1", expectedOutput: "1" },
      { input: "4\n4 3 2 1 4", expectedOutput: "16" },
    ],
    hiddenTestCases: [
      { input: "5\n1 2 4 3 1", expectedOutput: "4" },
      { input: "3\n1 2 1", expectedOutput: "2" },
      { input: "6\n1 100 1 1 100 1", expectedOutput: "300" },
      { input: "2\n10 100", expectedOutput: "10" },
      { input: "5\n5 5 5 5 5", expectedOutput: "20" },
    ],
  },

  // ── 9. PRODUCT OF ARRAY EXCEPT SELF (Medium) ──────────────
  {
    title: "Product of Array Except Self",
    slug: "product-of-array-except-self",
    difficulty: "Medium",
    tags: ["Array", "Prefix Sum"],
    description: `# Product of Array Except Self

Given an integer array \`nums\`, return an array \`answer\` such that \`answer[i]\` is equal to the product of all the elements of \`nums\` except \`nums[i]\`.

The product of any prefix or suffix of \`nums\` is guaranteed to fit in a **32-bit** integer.

You must write an algorithm that runs in **O(n)** time and without using the division operation.

### Input Format
- **Line 1:** An integer \`n\`.
- **Line 2:** \`n\` space-separated integers representing \`nums\`.

### Output Format
- Print \`n\` space-separated integers representing the result.

### Examples
**Example 1:**
\`\`\`
Input:
4
1 2 3 4

Output:
24 12 8 6
\`\`\`

**Example 2:**
\`\`\`
Input:
5
-1 1 0 -3 3

Output:
0 0 9 0 0
\`\`\`
`,
    constraints: ["2 <= nums.length <= 10^5", "-30 <= nums[i] <= 30"],
    timeLimitMs: 2000,
    memoryLimitKb: 128000,
    checkerType: "trimmed",
    starterCode: {
      python: `import sys

def product_except_self():
    input_data = sys.stdin.read().split()
    if not input_data:
        return
    n = int(input_data[0])
    nums = [int(x) for x in input_data[1:n+1]]
    
    res = [1] * n
    prefix = 1
    for i in range(n):
        res[i] = prefix
        prefix *= nums[i]
    postfix = 1
    for i in range(n - 1, -1, -1):
        res[i] *= postfix
        postfix *= nums[i]
    print(*(res))

if __name__ == '__main__':
    product_except_self()
`,
      javascript: `const fs = require('fs');

function productExceptSelf() {
    const input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);
    if (!input || input.length < 2) return;
    const n = parseInt(input[0], 10);
    const nums = input.slice(1, n + 1).map(Number);
    
    const res = new Array(n).fill(1);
    let prefix = 1;
    for (let i = 0; i < n; i++) {
        res[i] = prefix;
        prefix *= nums[i];
    }
    let postfix = 1;
    for (let i = n - 1; i >= 0; i--) {
        res[i] *= postfix;
        postfix *= nums[i];
    }
    console.log(res.join(" "));
}

productExceptSelf();
`,
      cpp: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    int n;
    if (!(cin >> n)) return 0;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    
    vector<int> res(n, 1);
    int prefix = 1;
    for (int i = 0; i < n; i++) {
        res[i] = prefix;
        prefix *= nums[i];
    }
    int postfix = 1;
    for (int i = n - 1; i >= 0; i--) {
        res[i] *= postfix;
        postfix *= nums[i];
    }
    for (int i = 0; i < n; i++) {
        cout << res[i] << (i == n - 1 ? "" : " ");
    }
    cout << "\\n";
    return 0;
}
`,
      java: `import java.util.*;
import java.io.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        if (line == null) return;
        int n = Integer.parseInt(line.trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = Integer.parseInt(st.nextToken());
        
        int[] res = new int[n];
        int prefix = 1;
        for (int i = 0; i < n; i++) {
            res[i] = prefix;
            prefix *= nums[i];
        }
        int postfix = 1;
        for (int i = n - 1; i >= 0; i--) {
            res[i] *= postfix;
            postfix *= nums[i];
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            sb.append(res[i]).append(i == n - 1 ? "" : " ");
        }
        System.out.println(sb.toString());
    }
}
`,
    },
    sampleTestCases: [
      { input: "4\n1 2 3 4", expectedOutput: "24 12 8 6" },
      { input: "5\n-1 1 0 -3 3", expectedOutput: "0 0 9 0 0" },
      { input: "2\n5 2", expectedOutput: "2 5" },
    ],
    hiddenTestCases: [
      { input: "3\n0 0 2", expectedOutput: "0 0 0" },
      { input: "4\n2 3 5 0", expectedOutput: "0 0 0 30" },
      { input: "4\n-1 -1 -1 -1", expectedOutput: "-1 -1 -1 -1" },
      { input: "4\n1 -1 1 -1", expectedOutput: "-1 1 -1 1" },
      { input: "5\n2 2 2 2 2", expectedOutput: "16 16 16 16 16" },
    ],
  },

  // ── 10. COIN CHANGE (Medium) ──────────────────────────────
  {
    title: "Coin Change",
    slug: "coin-change",
    difficulty: "Medium",
    tags: ["Array", "Dynamic Programming", "Breadth-First Search"],
    description: `# Coin Change

You are given an integer array \`coins\` representing coins of different denominations and an integer \`amount\` representing a total amount of money.

Return the **fewest number of coins** that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return \`-1\`.

You may assume that you have an infinite number of each kind of coin.

### Input Format
- **Line 1:** An integer \`n\`, the number of coin denominations.
- **Line 2:** \`n\` space-separated integers representing \`coins\`.
- **Line 3:** An integer \`amount\`.

### Output Format
- Print a single integer representing the minimum coins or \`-1\`.

### Examples
**Example 1:**
\`\`\`
Input:
3
1 2 5
11

Output:
3
Explanation: 11 = 5 + 5 + 1
\`\`\`

**Example 2:**
\`\`\`
Input:
1
2
3

Output:
-1
\`\`\`

**Example 3:**
\`\`\`
Input:
1
1
0

Output:
0
\`\`\`
`,
    constraints: ["1 <= coins.length <= 12", "1 <= coins[i] <= 2^31 - 1", "0 <= amount <= 10^4"],
    timeLimitMs: 2000,
    memoryLimitKb: 128000,
    checkerType: "trimmed",
    starterCode: {
      python: `import sys

def coin_change():
    input_data = sys.stdin.read().split()
    if not input_data:
        return
    n = int(input_data[0])
    coins = [int(x) for x in input_data[1:n+1]]
    amount = int(input_data[n+1])
    
    dp = [amount + 1] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if a - c >= 0:
                dp[a] = min(dp[a], 1 + dp[a - c])
    print(dp[amount] if dp[amount] != amount + 1 else -1)

if __name__ == '__main__':
    coin_change()
`,
      javascript: `const fs = require('fs');

function coinChange() {
    const input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);
    if (!input || input.length < 3) return;
    const n = parseInt(input[0], 10);
    const coins = input.slice(1, n + 1).map(Number);
    const amount = parseInt(input[n + 1], 10);
    
    const dp = new Array(amount + 1).fill(amount + 1);
    dp[0] = 0;
    for (let a = 1; a <= amount; a++) {
        for (const c of coins) {
            if (a - c >= 0) {
                dp[a] = Math.min(dp[a], 1 + dp[a - c]);
            }
        }
    }
    console.log(dp[amount] > amount ? -1 : dp[amount]);
}

coinChange();
`,
      cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    int n;
    if (!(cin >> n)) return 0;
    vector<int> coins(n);
    for (int i = 0; i < n; i++) cin >> coins[i];
    int amount;
    cin >> amount;
    
    vector<int> dp(amount + 1, amount + 1);
    dp[0] = 0;
    for (int a = 1; a <= amount; a++) {
        for (int c : coins) {
            if (a - c >= 0) {
                dp[a] = min(dp[a], 1 + dp[a - c]);
            }
        }
    }
    cout << (dp[amount] > amount ? -1 : dp[amount]) << "\\n";
    return 0;
}
`,
      java: `import java.util.*;
import java.io.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        if (line == null) return;
        int n = Integer.parseInt(line.trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] coins = new int[n];
        for (int i = 0; i < n; i++) coins[i] = Integer.parseInt(st.nextToken());
        int amount = Integer.parseInt(br.readLine().trim());
        
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1);
        dp[0] = 0;
        for (int a = 1; a <= amount; a++) {
            for (int c : coins) {
                if (a - c >= 0) {
                    dp[a] = Math.min(dp[a], 1 + dp[a - c]);
                }
            }
        }
        System.out.println(dp[amount] > amount ? -1 : dp[amount]);
    }
}
`,
    },
    sampleTestCases: [
      { input: "3\n1 2 5\n11", expectedOutput: "3" },
      { input: "1\n2\n3", expectedOutput: "-1" },
      { input: "1\n1\n0", expectedOutput: "0" },
    ],
    hiddenTestCases: [
      { input: "1\n1\n2", expectedOutput: "2" },
      { input: "2\n2 5\n12", expectedOutput: "3" },
      { input: "3\n1 5 10\n18", expectedOutput: "5" },
      { input: "3\n2 4 6\n7", expectedOutput: "-1" },
      { input: "4\n1 3 5 7\n19", expectedOutput: "3" },
    ],
  },

  // ── 11. TRAPPING RAIN WATER (Hard) ────────────────────────
  {
    title: "Trapping Rain Water",
    slug: "trapping-rain-water",
    difficulty: "Hard",
    tags: ["Array", "Two Pointers", "Dynamic Programming", "Stack"],
    description: `# Trapping Rain Water

Given \`n\` non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.

### Input Format
- **Line 1:** An integer \`n\`.
- **Line 2:** \`n\` space-separated integers representing the elevation map \`height\`.

### Output Format
- Print a single integer representing the total amount of water trapped.

### Examples
**Example 1:**
\`\`\`
Input:
12
0 1 0 2 1 0 1 3 2 1 2 1

Output:
6
Explanation: The above elevation map can trap 6 units of rain water.
\`\`\`

**Example 2:**
\`\`\`
Input:
6
4 2 0 3 2 5

Output:
9
\`\`\`
`,
    constraints: ["n == height.length", "1 <= n <= 2 * 10^4", "0 <= height[i] <= 10^5"],
    timeLimitMs: 2000,
    memoryLimitKb: 128000,
    checkerType: "trimmed",
    starterCode: {
      python: `import sys

def trap_rain_water():
    input_data = sys.stdin.read().split()
    if not input_data:
        print(0)
        return
    n = int(input_data[0])
    height = [int(x) for x in input_data[1:n+1]]
    if n < 3:
        print(0)
        return
    
    left, right = 0, n - 1
    left_max, right_max = height[left], height[right]
    water = 0
    while left < right:
        if left_max < right_max:
            left += 1
            left_max = max(left_max, height[left])
            water += left_max - height[left]
        else:
            right -= 1
            right_max = max(right_max, height[right])
            water += right_max - height[right]
    print(water)

if __name__ == '__main__':
    trap_rain_water()
`,
      javascript: `const fs = require('fs');

function trap() {
    const input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);
    if (!input || input.length < 3) {
        console.log(0);
        return;
    }
    const n = parseInt(input[0], 10);
    const height = input.slice(1, n + 1).map(Number);
    
    let left = 0, right = n - 1;
    let leftMax = height[left], rightMax = height[right];
    let water = 0;
    while (left < right) {
        if (leftMax < rightMax) {
            left++;
            leftMax = Math.max(leftMax, height[left]);
            water += leftMax - height[left];
        } else {
            right--;
            rightMax = Math.max(rightMax, height[right]);
            water += rightMax - height[right];
        }
    }
    console.log(water);
}

trap();
`,
      cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    int n;
    if (!(cin >> n) || n < 3) {
        cout << 0 << "\\n";
        return 0;
    }
    vector<int> height(n);
    for (int i = 0; i < n; i++) cin >> height[i];
    
    int left = 0, right = n - 1;
    int leftMax = height[left], rightMax = height[right];
    long long water = 0;
    while (left < right) {
        if (leftMax < rightMax) {
            left++;
            leftMax = max(leftMax, height[left]);
            water += leftMax - height[left];
        } else {
            right--;
            rightMax = max(rightMax, height[right]);
            water += rightMax - height[right];
        }
    }
    cout << water << "\\n";
    return 0;
}
`,
      java: `import java.util.*;
import java.io.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        if (line == null) {
            System.out.println(0);
            return;
        }
        int n = Integer.parseInt(line.trim());
        if (n < 3) {
            System.out.println(0);
            return;
        }
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] height = new int[n];
        for (int i = 0; i < n; i++) height[i] = Integer.parseInt(st.nextToken());
        
        int left = 0, right = n - 1;
        int leftMax = height[left], rightMax = height[right];
        long water = 0;
        while (left < right) {
            if (leftMax < rightMax) {
                left++;
                leftMax = Math.max(leftMax, height[left]);
                water += leftMax - height[left];
            } else {
                right--;
                rightMax = Math.max(rightMax, height[right]);
                water += rightMax - height[right];
            }
        }
        System.out.println(water);
    }
}
`,
    },
    sampleTestCases: [
      { input: "12\n0 1 0 2 1 0 1 3 2 1 2 1", expectedOutput: "6" },
      { input: "6\n4 2 0 3 2 5", expectedOutput: "9" },
      { input: "3\n2 0 2", expectedOutput: "2" },
    ],
    hiddenTestCases: [
      { input: "1\n5", expectedOutput: "0" },
      { input: "4\n3 2 1 0", expectedOutput: "0" },
      { input: "4\n0 1 2 3", expectedOutput: "0" },
      { input: "5\n5 1 2 1 5", expectedOutput: "11" },
      { input: "7\n3 0 2 0 4 0 3", expectedOutput: "10" },
    ],
  },

  // ── 12. SEARCH IN ROTATED SORTED ARRAY (Medium) ───────────
  {
    title: "Search in Rotated Sorted Array",
    slug: "search-in-rotated-sorted-array",
    difficulty: "Medium",
    tags: ["Array", "Binary Search"],
    description: `# Search in Rotated Sorted Array

There is an integer array \`nums\` sorted in ascending order (with distinct values).

Prior to being passed to your function, \`nums\` is possibly rotated at an unknown pivot index \`k\` (\`1 <= k < nums.length\`).

Given the array \`nums\` after the possible rotation and an integer \`target\`, return the index of \`target\` if it is in \`nums\`, or \`-1\` if it is not in \`nums\`.

You must write an algorithm with **O(log n)** runtime complexity.

### Input Format
- **Line 1:** An integer \`n\`.
- **Line 2:** \`n\` space-separated integers representing \`nums\`.
- **Line 3:** An integer \`target\`.

### Output Format
- Print a single integer representing the index or \`-1\`.

### Examples
**Example 1:**
\`\`\`
Input:
7
4 5 6 7 0 1 2
0

Output:
4
\`\`\`

**Example 2:**
\`\`\`
Input:
7
4 5 6 7 0 1 2
3

Output:
-1
\`\`\`
`,
    constraints: ["1 <= nums.length <= 5000", "-10^4 <= nums[i] <= 10^4", "All values of nums are unique."],
    timeLimitMs: 2000,
    memoryLimitKb: 128000,
    checkerType: "trimmed",
    starterCode: {
      python: `import sys

def search_rotated():
    data = sys.stdin.read().split()
    if not data:
        print(-1)
        return
    n = int(data[0])
    nums = [int(x) for x in data[1:n+1]]
    target = int(data[n+1])
    
    left, right = 0, n - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            print(mid)
            return
        if nums[left] <= nums[mid]:
            if nums[left] <= target < nums[mid]:
                right = mid - 1
            else:
                left = mid + 1
        else:
            if nums[mid] < target <= nums[right]:
                left = mid + 1
            else:
                right = mid - 1
    print(-1)

if __name__ == '__main__':
    search_rotated()
`,
      javascript: `const fs = require('fs');

function searchRotated() {
    const input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);
    if (!input || input.length < 3) {
        console.log(-1);
        return;
    }
    const n = parseInt(input[0], 10);
    const nums = input.slice(1, n + 1).map(Number);
    const target = parseInt(input[n + 1], 10);
    
    let left = 0, right = n - 1;
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (nums[mid] === target) {
            console.log(mid);
            return;
        }
        if (nums[left] <= nums[mid]) {
            if (nums[left] <= target && target < nums[mid]) right = mid - 1;
            else left = mid + 1;
        } else {
            if (nums[mid] < target && target <= nums[right]) left = mid + 1;
            else right = mid - 1;
        }
    }
    console.log(-1);
}

searchRotated();
`,
      cpp: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    int n;
    if (!(cin >> n)) return 0;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    int target;
    cin >> target;
    
    int left = 0, right = n - 1, ans = -1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) {
            ans = mid;
            break;
        }
        if (nums[left] <= nums[mid]) {
            if (nums[left] <= target && target < nums[mid]) right = mid - 1;
            else left = mid + 1;
        } else {
            if (nums[mid] < target && target <= nums[right]) left = mid + 1;
            else right = mid - 1;
        }
    }
    cout << ans << "\\n";
    return 0;
}
`,
      java: `import java.util.*;
import java.io.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        if (line == null) return;
        int n = Integer.parseInt(line.trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = Integer.parseInt(st.nextToken());
        int target = Integer.parseInt(br.readLine().trim());
        
        int left = 0, right = n - 1, ans = -1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) {
                ans = mid;
                break;
            }
            if (nums[left] <= nums[mid]) {
                if (nums[left] <= target && target < nums[mid]) right = mid - 1;
                else left = mid + 1;
            } else {
                if (nums[mid] < target && target <= nums[right]) left = mid + 1;
                else right = mid - 1;
            }
        }
        System.out.println(ans);
    }
}
`,
    },
    sampleTestCases: [
      { input: "7\n4 5 6 7 0 1 2\n0", expectedOutput: "4" },
      { input: "7\n4 5 6 7 0 1 2\n3", expectedOutput: "-1" },
      { input: "1\n1\n0", expectedOutput: "-1" },
    ],
    hiddenTestCases: [
      { input: "1\n1\n1", expectedOutput: "0" },
      { input: "2\n3 1\n1", expectedOutput: "1" },
      { input: "3\n5 1 3\n5", expectedOutput: "0" },
      { input: "4\n4 5 6 1\n6", expectedOutput: "2" },
      { input: "5\n8 9 2 3 4\n9", expectedOutput: "1" },
    ],
  },

  // ── 13. DAILY TEMPERATURES (Medium) ───────────────────────
  {
    title: "Daily Temperatures",
    slug: "daily-temperatures",
    difficulty: "Medium",
    tags: ["Array", "Stack", "Monotonic Stack"],
    description: `# Daily Temperatures

Given an array of integers \`temperatures\` representing daily temperatures, return an array \`answer\` such that \`answer[i]\` is the number of days you have to wait after the $i$-th day to get a warmer temperature.

If there is no future day for which this is possible, keep \`answer[i] == 0\` instead.

### Input Format
- **Line 1:** An integer \`n\`.
- **Line 2:** \`n\` space-separated integers representing \`temperatures\`.

### Output Format
- Print \`n\` space-separated integers representing \`answer\`.

### Examples
**Example 1:**
\`\`\`
Input:
8
73 74 75 71 69 72 76 73

Output:
1 1 4 2 1 1 0 0
\`\`\`

**Example 2:**
\`\`\`
Input:
4
30 40 50 60

Output:
1 1 1 0
\`\`\`
`,
    constraints: ["1 <= temperatures.length <= 10^5", "30 <= temperatures[i] <= 100"],
    timeLimitMs: 2000,
    memoryLimitKb: 128000,
    checkerType: "trimmed",
    starterCode: {
      python: `import sys

def daily_temperatures():
    data = sys.stdin.read().split()
    if not data:
        return
    n = int(data[0])
    temps = [int(x) for x in data[1:n+1]]
    
    res = [0] * n
    stack = []
    for i, t in enumerate(temps):
        while stack and temps[stack[-1]] < t:
            prev = stack.pop()
            res[prev] = i - prev
        stack.append(i)
    print(*(res))

if __name__ == '__main__':
    daily_temperatures()
`,
      javascript: `const fs = require('fs');

function dailyTemperatures() {
    const input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);
    if (!input || input.length < 2) return;
    const n = parseInt(input[0], 10);
    const temps = input.slice(1, n + 1).map(Number);
    
    const res = new Array(n).fill(0);
    const stack = [];
    for (let i = 0; i < n; i++) {
        while (stack.length > 0 && temps[stack[stack.length - 1]] < temps[i]) {
            const prev = stack.pop();
            res[prev] = i - prev;
        }
        stack.push(i);
    }
    console.log(res.join(" "));
}

dailyTemperatures();
`,
      cpp: `#include <iostream>
#include <vector>
#include <stack>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    int n;
    if (!(cin >> n)) return 0;
    vector<int> temps(n);
    for (int i = 0; i < n; i++) cin >> temps[i];
    
    vector<int> res(n, 0);
    stack<int> st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && temps[st.top()] < temps[i]) {
            int prev = st.top();
            st.pop();
            res[prev] = i - prev;
        }
        st.push(i);
    }
    for (int i = 0; i < n; i++) {
        cout << res[i] << (i == n - 1 ? "" : " ");
    }
    cout << "\\n";
    return 0;
}
`,
      java: `import java.util.*;
import java.io.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        if (line == null) return;
        int n = Integer.parseInt(line.trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] temps = new int[n];
        for (int i = 0; i < n; i++) temps[i] = Integer.parseInt(st.nextToken());
        
        int[] res = new int[n];
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!stack.isEmpty() && temps[stack.peek()] < temps[i]) {
                int prev = stack.pop();
                res[prev] = i - prev;
            }
            stack.push(i);
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            sb.append(res[i]).append(i == n - 1 ? "" : " ");
        }
        System.out.println(sb.toString());
    }
}
`,
    },
    sampleTestCases: [
      { input: "8\n73 74 75 71 69 72 76 73", expectedOutput: "1 1 4 2 1 1 0 0" },
      { input: "4\n30 40 50 60", expectedOutput: "1 1 1 0" },
      { input: "3\n30 60 90", expectedOutput: "1 1 0" },
    ],
    hiddenTestCases: [
      { input: "1\n50", expectedOutput: "0" },
      { input: "5\n80 70 60 50 40", expectedOutput: "0 0 0 0 0" },
      { input: "5\n40 50 40 50 60", expectedOutput: "1 3 1 1 0" },
      { input: "4\n89 62 70 100", expectedOutput: "3 1 1 0" },
      { input: "6\n50 50 50 50 50 51", expectedOutput: "5 4 3 2 1 0" },
    ],
  },

  // ── 14. HOUSE ROBBER (Medium) ─────────────────────────────
  {
    title: "House Robber",
    slug: "house-robber",
    difficulty: "Medium",
    tags: ["Array", "Dynamic Programming"],
    description: `# House Robber

You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed.

Adjacent houses have security systems connected, and it will automatically contact the police if **two adjacent houses were broken into on the same night**.

Given an integer array \`nums\` representing the amount of money of each house, return the maximum amount of money you can rob tonight **without alerting the police**.

### Input Format
- **Line 1:** An integer \`n\`.
- **Line 2:** \`n\` space-separated integers representing \`nums\`.

### Output Format
- Print a single integer representing the maximum profit.

### Examples
**Example 1:**
\`\`\`
Input:
4
1 2 3 1

Output:
4
Explanation: Rob house 1 (money = 1) and house 3 (money = 3), total = 4.
\`\`\`

**Example 2:**
\`\`\`
Input:
5
2 7 9 3 1

Output:
12
Explanation: Rob house 1 (money = 2), house 3 (money = 9) and house 5 (money = 1), total = 12.
\`\`\`
`,
    constraints: ["1 <= nums.length <= 100", "0 <= nums[i] <= 400"],
    timeLimitMs: 2000,
    memoryLimitKb: 128000,
    checkerType: "trimmed",
    starterCode: {
      python: `import sys

def rob():
    data = sys.stdin.read().split()
    if not data:
        print(0)
        return
    n = int(data[0])
    nums = [int(x) for x in data[1:n+1]]
    
    rob1, rob2 = 0, 0
    for num in nums:
        temp = max(num + rob1, rob2)
        rob1 = rob2
        rob2 = temp
    print(rob2)

if __name__ == '__main__':
    rob()
`,
      javascript: `const fs = require('fs');

function rob() {
    const input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);
    if (!input || input.length < 2) {
        console.log(0);
        return;
    }
    const n = parseInt(input[0], 10);
    const nums = input.slice(1, n + 1).map(Number);
    
    let rob1 = 0, rob2 = 0;
    for (const num of nums) {
        const temp = Math.max(num + rob1, rob2);
        rob1 = rob2;
        rob2 = temp;
    }
    console.log(rob2);
}

rob();
`,
      cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    if (!(cin >> n)) return 0;
    int rob1 = 0, rob2 = 0;
    for (int i = 0; i < n; i++) {
        int val;
        cin >> val;
        int temp = max(val + rob1, rob2);
        rob1 = rob2;
        rob2 = temp;
    }
    cout << rob2 << "\\n";
    return 0;
}
`,
      java: `import java.util.*;
import java.io.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        if (line == null) return;
        int n = Integer.parseInt(line.trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int rob1 = 0, rob2 = 0;
        for (int i = 0; i < n; i++) {
            int val = Integer.parseInt(st.nextToken());
            int temp = Math.max(val + rob1, rob2);
            rob1 = rob2;
            rob2 = temp;
        }
        System.out.println(rob2);
    }
}
`,
    },
    sampleTestCases: [
      { input: "4\n1 2 3 1", expectedOutput: "4" },
      { input: "5\n2 7 9 3 1", expectedOutput: "12" },
      { input: "1\n50", expectedOutput: "50" },
    ],
    hiddenTestCases: [
      { input: "2\n1 2", expectedOutput: "2" },
      { input: "2\n2 1", expectedOutput: "2" },
      { input: "5\n2 1 1 2 9", expectedOutput: "12" },
      { input: "6\n10 1 1 10 1 1", expectedOutput: "20" },
      { input: "4\n0 0 0 0", expectedOutput: "0" },
    ],
  },

  // ── 15. JUMP GAME (Medium) ────────────────────────────────
  {
    title: "Jump Game",
    slug: "jump-game",
    difficulty: "Medium",
    tags: ["Array", "Dynamic Programming", "Greedy"],
    description: `# Jump Game

You are given an integer array \`nums\`. You are initially positioned at the array's **first index**, and each element in the array represents your maximum jump length at that position.

Return \`true\` if you can reach the last index, or \`false\` otherwise.

### Input Format
- **Line 1:** An integer \`n\`.
- **Line 2:** \`n\` space-separated integers representing \`nums\`.

### Output Format
- Print \`true\` if the last index is reachable, otherwise \`false\`.

### Examples
**Example 1:**
\`\`\`
Input:
5
2 3 1 1 4

Output:
true
Explanation: Jump 1 step from index 0 to 1, then 3 steps to the last index.
\`\`\`

**Example 2:**
\`\`\`
Input:
5
3 2 1 0 4

Output:
false
Explanation: You will always arrive at index 3 no matter what. Its maximum jump length is 0.
\`\`\`
`,
    constraints: ["1 <= nums.length <= 10^4", "0 <= nums[i] <= 10^5"],
    timeLimitMs: 2000,
    memoryLimitKb: 128000,
    checkerType: "trimmed",
    starterCode: {
      python: `import sys

def can_jump():
    data = sys.stdin.read().split()
    if not data:
        print("false")
        return
    n = int(data[0])
    nums = [int(x) for x in data[1:n+1]]
    
    goal = n - 1
    for i in range(n - 1, -1, -1):
        if i + nums[i] >= goal:
            goal = i
    print("true" if goal == 0 else "false")

if __name__ == '__main__':
    can_jump()
`,
      javascript: `const fs = require('fs');

function canJump() {
    const input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);
    if (!input || input.length < 2) {
        console.log("false");
        return;
    }
    const n = parseInt(input[0], 10);
    const nums = input.slice(1, n + 1).map(Number);
    
    let goal = n - 1;
    for (let i = n - 1; i >= 0; i--) {
        if (i + nums[i] >= goal) {
            goal = i;
        }
    }
    console.log(goal === 0 ? "true" : "false");
}

canJump();
`,
      cpp: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    if (!(cin >> n)) return 0;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    
    int goal = n - 1;
    for (int i = n - 1; i >= 0; i--) {
        if (i + nums[i] >= goal) goal = i;
    }
    cout << (goal == 0 ? "true" : "false") << "\\n";
    return 0;
}
`,
      java: `import java.util.*;
import java.io.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        if (line == null) return;
        int n = Integer.parseInt(line.trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = Integer.parseInt(st.nextToken());
        
        int goal = n - 1;
        for (int i = n - 1; i >= 0; i--) {
            if (i + nums[i] >= goal) goal = i;
        }
        System.out.println(goal == 0 ? "true" : "false");
    }
}
`,
    },
    sampleTestCases: [
      { input: "5\n2 3 1 1 4", expectedOutput: "true" },
      { input: "5\n3 2 1 0 4", expectedOutput: "false" },
      { input: "1\n0", expectedOutput: "true" },
    ],
    hiddenTestCases: [
      { input: "2\n2 0", expectedOutput: "true" },
      { input: "2\n0 1", expectedOutput: "false" },
      { input: "3\n1 0 2", expectedOutput: "false" },
      { input: "5\n1 1 1 1 1", expectedOutput: "true" },
      { input: "6\n2 0 0 0 0 0", expectedOutput: "false" },
    ],
  },

  // ── 16. FIRST MISSING POSITIVE (Hard) ──────────────────────
  {
    title: "First Missing Positive",
    slug: "first-missing-positive",
    difficulty: "Hard",
    tags: ["Array", "Hash Table"],
    description: `# First Missing Positive

Given an unsorted integer array \`nums\`, return the smallest positive integer that is **not present** in \`nums\`.

You must implement an algorithm that runs in **O(n)** time and uses **O(1)** auxiliary space.

### Input Format
- **Line 1:** An integer \`n\`.
- **Line 2:** \`n\` space-separated integers representing \`nums\`.

### Output Format
- Print a single integer representing the first missing positive.

### Examples
**Example 1:**
\`\`\`
Input:
3
1 2 0

Output:
3
Explanation: The numbers in the range [1,2] are all in the array.
\`\`\`

**Example 2:**
\`\`\`
Input:
4
3 4 -1 1

Output:
2
\`\`\`

**Example 3:**
\`\`\`
Input:
5
7 8 9 11 12

Output:
1
\`\`\`
`,
    constraints: ["1 <= nums.length <= 10^5", "-2^31 <= nums[i] <= 2^31 - 1"],
    timeLimitMs: 2000,
    memoryLimitKb: 128000,
    checkerType: "trimmed",
    starterCode: {
      python: `import sys

def first_missing_positive():
    data = sys.stdin.read().split()
    if not data:
        print(1)
        return
    n = int(data[0])
    nums = [int(x) for x in data[1:n+1]]
    
    for i in range(n):
        while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i]:
            correct_idx = nums[i] - 1
            nums[i], nums[correct_idx] = nums[correct_idx], nums[i]
            
    for i in range(n):
        if nums[i] != i + 1:
            print(i + 1)
            return
    print(n + 1)

if __name__ == '__main__':
    first_missing_positive()
`,
      javascript: `const fs = require('fs');

function firstMissingPositive() {
    const input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);
    if (!input || input.length < 2) {
        console.log(1);
        return;
    }
    const n = parseInt(input[0], 10);
    const nums = input.slice(1, n + 1).map(Number);
    
    for (let i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] !== nums[i]) {
            const temp = nums[nums[i] - 1];
            nums[nums[i] - 1] = nums[i];
            nums[i] = temp;
        }
    }
    for (let i = 0; i < n; i++) {
        if (nums[i] !== i + 1) {
            console.log(i + 1);
            return;
        }
    }
    console.log(n + 1);
}

firstMissingPositive();
`,
      cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    int n;
    if (!(cin >> n)) return 0;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    
    for (int i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            swap(nums[i], nums[nums[i] - 1]);
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) {
            cout << i + 1 << "\\n";
            return 0;
        }
    }
    cout << n + 1 << "\\n";
    return 0;
}
`,
      java: `import java.util.*;
import java.io.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        if (line == null) return;
        int n = Integer.parseInt(line.trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = Integer.parseInt(st.nextToken());
        
        for (int i = 0; i < n; i++) {
            while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
                int temp = nums[nums[i] - 1];
                nums[nums[i] - 1] = nums[i];
                nums[i] = temp;
            }
        }
        for (int i = 0; i < n; i++) {
            if (nums[i] != i + 1) {
                System.out.println(i + 1);
                return;
            }
        }
        System.out.println(n + 1);
    }
}
`,
    },
    sampleTestCases: [
      { input: "3\n1 2 0", expectedOutput: "3" },
      { input: "4\n3 4 -1 1", expectedOutput: "2" },
      { input: "5\n7 8 9 11 12", expectedOutput: "1" },
    ],
    hiddenTestCases: [
      { input: "1\n1", expectedOutput: "2" },
      { input: "1\n2", expectedOutput: "1" },
      { input: "4\n1 1 1 1", expectedOutput: "2" },
      { input: "5\n-1 -2 0 1 2", expectedOutput: "3" },
      { input: "5\n1 2 3 4 5", expectedOutput: "6" },
    ],
  },

  // ── 17. SLIDING WINDOW MAXIMUM (Hard) ──────────────────────
  {
    title: "Sliding Window Maximum",
    slug: "sliding-window-maximum",
    difficulty: "Hard",
    tags: ["Array", "Queue", "Sliding Window", "Monotonic Queue"],
    description: `# Sliding Window Maximum

You are given an array of integers \`nums\`, there is a sliding window of size \`k\` which is moving from the very left of the array to the very right.

You can only see the \`k\` numbers in the window. Each time the sliding window moves right by one position.

Return the max sliding window values.

### Input Format
- **Line 1:** An integer \`n\`.
- **Line 2:** \`n\` space-separated integers representing \`nums\`.
- **Line 3:** An integer \`k\`.

### Output Format
- Print space-separated integers representing the max in each sliding window.

### Examples
**Example 1:**
\`\`\`
Input:
8
1 3 -1 -3 5 3 6 7
3

Output:
3 3 5 5 6 7
\`\`\`

**Example 2:**
\`\`\`
Input:
1
1
1

Output:
1
\`\`\`
`,
    constraints: ["1 <= nums.length <= 10^5", "-10^4 <= nums[i] <= 10^4", "1 <= k <= nums.length"],
    timeLimitMs: 2000,
    memoryLimitKb: 128000,
    checkerType: "trimmed",
    starterCode: {
      python: `import sys
from collections import deque

def max_sliding_window():
    data = sys.stdin.read().split()
    if not data:
        return
    n = int(data[0])
    nums = [int(x) for x in data[1:n+1]]
    k = int(data[n+1])
    
    q = deque()
    res = []
    for i in range(n):
        while q and q[0] < i - k + 1:
            q.popleft()
        while q and nums[q[-1]] < nums[i]:
            q.pop()
        q.append(i)
        if i >= k - 1:
            res.append(nums[q[0]])
    print(*(res))

if __name__ == '__main__':
    max_sliding_window()
`,
      javascript: `const fs = require('fs');

function maxSlidingWindow() {
    const input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);
    if (!input || input.length < 3) return;
    const n = parseInt(input[0], 10);
    const nums = input.slice(1, n + 1).map(Number);
    const k = parseInt(input[n + 1], 10);
    
    const q = [];
    const res = [];
    for (let i = 0; i < n; i++) {
        while (q.length > 0 && q[0] < i - k + 1) q.shift();
        while (q.length > 0 && nums[q[q.length - 1]] < nums[i]) q.pop();
        q.push(i);
        if (i >= k - 1) res.push(nums[q[0]]);
    }
    console.log(res.join(" "));
}

maxSlidingWindow();
`,
      cpp: `#include <iostream>
#include <vector>
#include <deque>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    int n;
    if (!(cin >> n)) return 0;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    int k;
    cin >> k;
    
    deque<int> q;
    vector<int> res;
    for (int i = 0; i < n; i++) {
        while (!q.empty() && q.front() < i - k + 1) q.pop_front();
        while (!q.empty() && nums[q.back()] < nums[i]) q.pop_back();
        q.push_back(i);
        if (i >= k - 1) res.push_back(nums[q.front()]);
    }
    for (int i = 0; i < (int)res.size(); i++) {
        cout << res[i] << (i == (int)res.size() - 1 ? "" : " ");
    }
    cout << "\\n";
    return 0;
}
`,
      java: `import java.util.*;
import java.io.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        if (line == null) return;
        int n = Integer.parseInt(line.trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = Integer.parseInt(st.nextToken());
        int k = Integer.parseInt(br.readLine().trim());
        
        Deque<Integer> q = new ArrayDeque<>();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            while (!q.isEmpty() && q.peekFirst() < i - k + 1) q.pollFirst();
            while (!q.isEmpty() && nums[q.peekLast()] < nums[i]) q.pollLast();
            q.offerLast(i);
            if (i >= k - 1) {
                sb.append(nums[q.peekFirst()]).append(i == n - 1 ? "" : " ");
            }
        }
        System.out.println(sb.toString().trim());
    }
}
`,
    },
    sampleTestCases: [
      { input: "8\n1 3 -1 -3 5 3 6 7\n3", expectedOutput: "3 3 5 5 6 7" },
      { input: "1\n1\n1", expectedOutput: "1" },
      { input: "4\n9 11 8 5\n2", expectedOutput: "11 11 8" },
    ],
    hiddenTestCases: [
      { input: "2\n1 -1\n1", expectedOutput: "1 -1" },
      { input: "4\n7 2 4 1\n4", expectedOutput: "7" },
      { input: "5\n1 2 3 4 5\n3", expectedOutput: "3 4 5" },
      { input: "5\n5 4 3 2 1\n3", expectedOutput: "5 4 3" },
      { input: "6\n1 3 1 2 0 5\n3", expectedOutput: "3 3 2 5" },
    ],
  },
];

module.exports = { curatedProblems };
