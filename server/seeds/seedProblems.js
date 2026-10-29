const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: path.join(__dirname, "../.env") });

const Problem = require("../models/Problem");
const { curatedProblems } = require("./data/curatedProblems");

const problemsData = [
  {
    title: "Two Sum",
    slug: "two-sum",
    difficulty: "Easy",
    tags: ["Array", "Hash Table"],
    description: `# Two Sum

Given an array of integers \`nums\` and an integer \`target\`, return the **0-based indices** of the two numbers such that they add up to \`target\`.

You may assume that each input has **exactly one solution**, and you may not use the same element twice.

Output the two indices separated by a space in ascending order: \`i j\` where \`i < j\`.

### Input Format
- **Line 1:** An integer \`n\`, the length of the array.
- **Line 2:** \`n\` space-separated integers representing the array \`nums\`.
- **Line 3:** An integer \`target\`.

### Output Format
- Print two space-separated integers \`i j\` (\`i < j\`) to stdout.

### Examples
**Example 1:**
\`\`\`
Input:
4
2 7 11 15
9

Output:
0 1
Explanation: nums[0] + nums[1] == 9, so we return 0 1.
\`\`\`

**Example 2:**
\`\`\`
Input:
3
3 2 4
6

Output:
1 2
\`\`\`
`,
    constraints: [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9",
      "Only one valid answer exists.",
    ],
    timeLimitMs: 2000,
    memoryLimitKb: 128000,
    checkerType: "trimmed",
    starterCode: {
      python: `import sys

def two_sum():
    input_data = sys.stdin.read().split()
    if not input_data:
        return
    
    n = int(input_data[0])
    nums = [int(x) for x in input_data[1:n+1]]
    target = int(input_data[n+1])
    
    # Write your solution here
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            print(f"{seen[complement]} {i}")
            return
        seen[num] = i

if __name__ == '__main__':
    two_sum()
`,
      javascript: `const fs = require('fs');

function twoSum() {
    const input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);
    if (!input || input.length < 3) return;
    
    const n = parseInt(input[0], 10);
    const nums = input.slice(1, n + 1).map(Number);
    const target = parseInt(input[n + 1], 10);
    
    // Write your solution here
    const seen = new Map();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (seen.has(complement)) {
            console.log(\`\${seen.get(complement)} \${i}\`);
            return;
        }
        seen.set(nums[i], i);
    }
}

twoSum();
`,
      cpp: `#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    
    int n;
    if (!(cin >> n)) return 0;
    
    vector<int> nums(n);
    for (int i = 0; i < n; ++i) {
        cin >> nums[i];
    }
    int target;
    cin >> target;
    
    // Write your solution here
    unordered_map<int, int> seen;
    for (int i = 0; i < n; ++i) {
        int complement = target - nums[i];
        if (seen.count(complement)) {
            cout << seen[complement] << " " << i << "\\n";
            return 0;
        }
        seen[nums[i]] = i;
    }
    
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
        String[] parts = br.readLine().trim().split("\\\\s+");
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) {
            nums[i] = Integer.parseInt(parts[i]);
        }
        int target = Integer.parseInt(br.readLine().trim());
        
        // Write your solution here
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < n; i++) {
            int complement = target - nums[i];
            if (seen.containsKey(complement)) {
                System.out.println(seen.get(complement) + " " + i);
                return;
            }
            seen.put(nums[i], i);
        }
    }
}
`,
    },
    sampleTestCases: [
      {
        input: "4\n2 7 11 15\n9",
        expectedOutput: "0 1",
        explanation: "nums[0] + nums[1] = 2 + 7 = 9",
      },
      {
        input: "3\n3 2 4\n6",
        expectedOutput: "1 2",
        explanation: "nums[1] + nums[2] = 2 + 4 = 6",
      },
      {
        input: "2\n3 3\n6",
        expectedOutput: "0 1",
        explanation: "nums[0] + nums[1] = 3 + 3 = 6",
      },
    ],
    hiddenTestCases: [
      {
        input: "4\n-3 4 3 90\n0",
        expectedOutput: "0 2",
      },
      {
        input: "4\n0 4 3 0\n0",
        expectedOutput: "0 3",
      },
      {
        input: "5\n1000000000 -1000000000 5 10 20\n0",
        expectedOutput: "0 1",
      },
      {
        input: "5\n1 9 15 25 8\n9",
        expectedOutput: "0 4",
      },
      {
        input: "6\n1 5 10 20 30 40\n30",
        expectedOutput: "2 3",
      },
      {
        input: "4\n-10 7 12 3\n2",
        expectedOutput: "0 2",
      },
    ],
  },
  {
    title: "Valid Parentheses",
    slug: "valid-parentheses",
    difficulty: "Easy",
    tags: ["String", "Stack"],
    description: `# Valid Parentheses

Given a string \`s\` containing just the characters \`'('\`, \`')'\`, \`'{'\`, \`'}'\`, \`'['\` and \`']'\`, determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.

### Input Format
- A single line containing the string \`s\`.

### Output Format
- Print \`true\` if the string is valid, otherwise print \`false\`.

### Examples
**Example 1:**
\`\`\`
Input:
()

Output:
true
\`\`\`

**Example 2:**
\`\`\`
Input:
()[]{}

Output:
true
\`\`\`

**Example 3:**
\`\`\`
Input:
(]

Output:
false
\`\`\`
`,
    constraints: [
      "1 <= s.length <= 10^4",
      "s consists of parentheses only '()[]{}'.",
    ],
    timeLimitMs: 2000,
    memoryLimitKb: 128000,
    checkerType: "trimmed",
    starterCode: {
      python: `import sys

def is_valid():
    s = sys.stdin.read().strip()
    if not s:
        print("true")
        return
    
    stack = []
    mapping = {')': '(', '}': '{', ']': '['}
    
    for char in s:
        if char in mapping:
            top = stack.pop() if stack else '#'
            if mapping[char] != top:
                print("false")
                return
        else:
            stack.append(char)
            
    print("true" if not stack else "false")

if __name__ == '__main__':
    is_valid()
`,
      javascript: `const fs = require('fs');

function isValid() {
    const s = fs.readFileSync(0, 'utf-8').trim();
    if (!s) {
        console.log("true");
        return;
    }
    
    const stack = [];
    const mapping = { ')': '(', '}': '{', ']': '[' };
    
    for (const char of s) {
        if (mapping[char]) {
            const top = stack.length > 0 ? stack.pop() : '#';
            if (mapping[char] !== top) {
                console.log("false");
                return;
            }
        } else {
            stack.push(char);
        }
    }
    
    console.log(stack.length === 0 ? "true" : "false");
}

isValid();
`,
      cpp: `#include <iostream>
#include <string>
#include <stack>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    
    string s;
    if (!(cin >> s)) {
        cout << "true\\n";
        return 0;
    }
    
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '{' || c == '[') {
            st.push(c);
        } else {
            if (st.empty()) {
                cout << "false\\n";
                return 0;
            }
            char top = st.top();
            st.pop();
            if ((c == ')' && top != '(') ||
                (c == '}' && top != '{') ||
                (c == ']' && top != '[')) {
                cout << "false\\n";
                return 0;
            }
        }
    }
    
    cout << (st.empty() ? "true" : "false") << "\\n";
    return 0;
}
`,
      java: `import java.util.*;
import java.io.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine();
        if (s == null || s.trim().isEmpty()) {
            System.out.println("true");
            return;
        }
        s = s.trim();
        
        Deque<Character> stack = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (c == '(' || c == '{' || c == '[') {
                stack.push(c);
            } else {
                if (stack.isEmpty()) {
                    System.out.println("false");
                    return;
                }
                char top = stack.pop();
                if ((c == ')' && top != '(') ||
                    (c == '}' && top != '{') ||
                    (c == ']' && top != '[')) {
                    System.out.println("false");
                    return;
                }
            }
        }
        
        System.out.println(stack.isEmpty() ? "true" : "false");
    }
}
`,
    },
    sampleTestCases: [
      {
        input: "()",
        expectedOutput: "true",
        explanation: "Simple matched pair",
      },
      {
        input: "()[]{}",
        expectedOutput: "true",
        explanation: "Sequential valid brackets",
      },
      {
        input: "(]",
        expectedOutput: "false",
        explanation: "Mismatched bracket types",
      },
    ],
    hiddenTestCases: [
      {
        input: "{[()]}",
        expectedOutput: "true",
      },
      {
        input: "(",
        expectedOutput: "false",
      },
      {
        input: "]",
        expectedOutput: "false",
      },
      {
        input: "([)]",
        expectedOutput: "false",
      },
      {
        input: "((({{{[[[()]]]}}})))",
        expectedOutput: "true",
      },
      {
        input: "{[(])}",
        expectedOutput: "false",
      },
    ],
  },
  {
    title: "Longest Substring Without Repeating Characters",
    slug: "longest-substring-without-repeating-characters",
    difficulty: "Medium",
    tags: ["Hash Table", "String", "Sliding Window"],
    description: `# Longest Substring Without Repeating Characters

Given a string \`s\`, find the length of the **longest substring** without repeating characters.

### Input Format
- A single line containing the string \`s\`.

### Output Format
- Print a single integer representing the length of the longest unique substring.

### Examples
**Example 1:**
\`\`\`
Input:
abcabcbb

Output:
3
Explanation: The answer is "abc", with length 3.
\`\`\`

**Example 2:**
\`\`\`
Input:
bbbbb

Output:
1
Explanation: The answer is "b", with length 1.
\`\`\`

**Example 3:**
\`\`\`
Input:
pwwkew

Output:
3
Explanation: The answer is "wke", with length 3. Notice that "pwke" is a subsequence and not a substring.
\`\`\`
`,
    constraints: [
      "0 <= s.length <= 5 * 10^4",
      "s consists of English letters, digits, symbols and spaces.",
    ],
    timeLimitMs: 2000,
    memoryLimitKb: 128000,
    checkerType: "trimmed",
    starterCode: {
      python: `import sys

def length_of_longest_substring():
    line = sys.stdin.readline()
    if not line:
        print(0)
        return
    s = line.rstrip('\\r\\n')
    
    char_map = {}
    max_len = 0
    left = 0
    
    for right, char in enumerate(s):
        if char in char_map and char_map[char] >= left:
            left = char_map[char] + 1
        char_map[char] = right
        max_len = max(max_len, right - left + 1)
        
    print(max_len)

if __name__ == '__main__':
    length_of_longest_substring()
`,
      javascript: `const fs = require('fs');

function lengthOfLongestSubstring() {
    const raw = fs.readFileSync(0, 'utf-8');
    const s = raw.split(/\\r?\\n/)[0] || "";
    
    const charMap = new Map();
    let maxLen = 0;
    let left = 0;
    
    for (let right = 0; right < s.length; right++) {
        const char = s[right];
        if (charMap.has(char) && charMap.get(char) >= left) {
            left = charMap.get(char) + 1;
        }
        charMap.set(char, right);
        maxLen = Math.max(maxLen, right - left + 1);
    }
    
    console.log(maxLen);
}

lengthOfLongestSubstring();
`,
      cpp: `#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    
    string s;
    if (!getline(cin, s)) {
        cout << 0 << "\\n";
        return 0;
    }
    
    vector<int> charIndex(256, -1);
    int maxLen = 0;
    int left = 0;
    
    for (int right = 0; right < (int)s.length(); ++right) {
        unsigned char c = s[right];
        if (charIndex[c] >= left) {
            left = charIndex[c] + 1;
        }
        charIndex[c] = right;
        maxLen = max(maxLen, right - left + 1);
    }
    
    cout << maxLen << "\\n";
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
            System.out.println(0);
            return;
        }
        
        Map<Character, Integer> charMap = new HashMap<>();
        int maxLen = 0;
        int left = 0;
        
        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);
            if (charMap.containsKey(c) && charMap.get(c) >= left) {
                left = charMap.get(c) + 1;
            }
            charMap.put(c, right);
            maxLen = Math.max(maxLen, right - left + 1);
        }
        
        System.out.println(maxLen);
    }
}
`,
    },
    sampleTestCases: [
      {
        input: "abcabcbb",
        expectedOutput: "3",
        explanation: 'Longest unique substring is "abc" with length 3',
      },
      {
        input: "bbbbb",
        expectedOutput: "1",
        explanation: 'Longest unique substring is "b" with length 1',
      },
      {
        input: "pwwkew",
        expectedOutput: "3",
        explanation: 'Longest unique substring is "wke" with length 3',
      },
    ],
    hiddenTestCases: [
      {
        input: "abcdefg",
        expectedOutput: "7",
      },
      {
        input: "a",
        expectedOutput: "1",
      },
      {
        input: "dvdf",
        expectedOutput: "3",
      },
      {
        input: "tmmzuxt",
        expectedOutput: "5",
      },
      {
        input: "anviaj",
        expectedOutput: "5",
      },
      {
        input: "abababab",
        expectedOutput: "2",
      },
    ],
  },
];

async function seedProblems() {
  const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/ai-mock-interviewer";
  console.log(`Connecting to MongoDB at: ${mongoUri}...`);

  await mongoose.connect(mongoUri);
  console.log("Connected to MongoDB.");

  const allProblems = [...problemsData, ...curatedProblems];

  for (const prob of allProblems) {
    const existing = await Problem.findOne({ slug: prob.slug });
    if (existing) {
      Object.assign(existing, prob);
      await existing.save();
      console.log(`Updated problem: ${prob.title} (${prob.slug}) [${prob.difficulty}]`);
    } else {
      await Problem.create(prob);
      console.log(`Created problem: ${prob.title} (${prob.slug}) [${prob.difficulty}]`);
    }
  }

  console.log(`Seeding complete! ${allProblems.length} curated DSA problems seeded successfully.`);
  await mongoose.disconnect();
}

if (require.main === module) {
  seedProblems().catch((err) => {
    console.error("Error seeding problems:", err);
    process.exit(1);
  });
}

module.exports = { seedProblems, problemsData };
