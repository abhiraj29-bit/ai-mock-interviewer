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

Given an array of integers \`nums\` and an integer \`target\`, return the **indices of the two numbers** such that they add up to \`target\`.

You may assume that each input has **exactly one solution**, and you may not use the same element twice.

You can return the answer in any order.

### Examples
**Example 1:**
\`\`\`
Input: nums = [2,7,11,15], target = 9
Output: [0,1]
Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [3,2,4], target = 6
Output: [1,2]
\`\`\`

**Example 3:**
\`\`\`
Input: nums = [3,3], target = 6
Output: [0,1]
\`\`\`

### Constraints
- \`2 <= nums.length <= 10^4\`
- \`-10^9 <= nums[i] <= 10^9\`
- \`-10^9 <= target <= 10^9\`
- **Only one valid answer exists.**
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
      cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        
    }
};`,
      java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        
    }
}`,
      python: `class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        pass`,
      javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    
};`,
    },
    driverCode: {
      cpp: `#include <iostream>
#include <vector>
#include <unordered_map>
#include <string>
using namespace std;

// USER_CODE_HERE

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    int n;
    if (!(cin >> n)) return 0;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    int target;
    cin >> target;
    Solution sol;
    vector<int> res = sol.twoSum(nums, target);
    if (res.size() >= 2) {
        cout << res[0] << " " << res[1] << "\\n";
    }
    return 0;
}`,
      java: `import java.util.*;
import java.io.*;

// USER_CODE_HERE

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        if (line == null) return;
        int n = Integer.parseInt(line.trim());
        String[] parts = br.readLine().trim().split("\\\\s+");
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = Integer.parseInt(parts[i]);
        int target = Integer.parseInt(br.readLine().trim());
        Solution sol = new Solution();
        int[] res = sol.twoSum(nums, target);
        if (res != null && res.length >= 2) {
            System.out.println(res[0] + " " + res[1]);
        }
    }
}`,
      python: `import sys
from typing import List

# USER_CODE_HERE

if __name__ == '__main__':
    data = sys.stdin.read().split()
    if data:
        n = int(data[0])
        nums = [int(x) for x in data[1:n+1]]
        target = int(data[n+1])
        sol = Solution()
        res = sol.twoSum(nums, target)
        if res and len(res) >= 2:
            print(f"{res[0]} {res[1]}")
`,
      javascript: `const fs = require('fs');

// USER_CODE_HERE

const input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);
if (input.length >= 3) {
    const n = parseInt(input[0], 10);
    const nums = input.slice(1, n + 1).map(Number);
    const target = parseInt(input[n + 1], 10);
    const res = twoSum(nums, target);
    if (res && res.length >= 2) {
        console.log(\`\${res[0]} \${res[1]}\`);
    }
}`,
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

### Examples
**Example 1:**
\`\`\`
Input: s = "()"
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: s = "()[]{}"
Output: true
\`\`\`

**Example 3:**
\`\`\`
Input: s = "(]"
Output: false
\`\`\`

### Constraints
- \`1 <= s.length <= 10^4\`
- \`s\` consists of parentheses only \`'()[]{}'.\`
`,
    constraints: [
      "1 <= s.length <= 10^4",
      "s consists of parentheses only '()[]{}'.",
    ],
    timeLimitMs: 2000,
    memoryLimitKb: 128000,
    checkerType: "trimmed",
    starterCode: {
      cpp: `class Solution {
public:
    bool isValid(string s) {
        
    }
};`,
      java: `class Solution {
    public boolean isValid(String s) {
        
    }
}`,
      python: `class Solution:
    def isValid(self, s: str) -> bool:
        pass`,
      javascript: `/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function(s) {
    
};`,
    },
    driverCode: {
      cpp: `#include <iostream>
#include <string>
#include <stack>
using namespace std;

// USER_CODE_HERE

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    string s;
    if (cin >> s) {
        Solution sol;
        cout << (sol.isValid(s) ? "true" : "false") << "\\n";
    } else {
        cout << "true\\n";
    }
    return 0;
}`,
      java: `import java.util.*;
import java.io.*;

// USER_CODE_HERE

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine();
        s = (s == null) ? "" : s.trim();
        Solution sol = new Solution();
        System.out.println(sol.isValid(s) ? "true" : "false");
    }
}`,
      python: `import sys

# USER_CODE_HERE

if __name__ == '__main__':
    s = sys.stdin.read().strip()
    sol = Solution()
    print("true" if sol.isValid(s) else "false")
`,
      javascript: `const fs = require('fs');

// USER_CODE_HERE

const s = fs.readFileSync(0, 'utf-8').trim();
console.log(isValid(s) ? "true" : "false");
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

Given a string \`s\`, find the length of the **longest substring** without duplicate characters.

### Examples
**Example 1:**
\`\`\`
Input: s = "abcabcbb"
Output: 3
Explanation: The answer is "abc", with length 3.
\`\`\`

**Example 2:**
\`\`\`
Input: s = "bbbbb"
Output: 1
Explanation: The answer is "b", with length 1.
\`\`\`

**Example 3:**
\`\`\`
Input: s = "pwwkew"
Output: 3
Explanation: The answer is "wke", with length 3. Notice that "pwke" is a subsequence and not a substring.
\`\`\`

### Constraints
- \`0 <= s.length <= 5 * 10^4\`
- \`s\` consists of English letters, digits, symbols and spaces.
`,
    constraints: [
      "0 <= s.length <= 5 * 10^4",
      "s consists of English letters, digits, symbols and spaces.",
    ],
    timeLimitMs: 2000,
    memoryLimitKb: 128000,
    checkerType: "trimmed",
    starterCode: {
      cpp: `class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        
    }
};`,
      java: `class Solution {
    public int lengthOfLongestSubstring(String s) {
        
    }
}`,
      python: `class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        pass`,
      javascript: `/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
    
};`,
    },
    driverCode: {
      cpp: `#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <unordered_map>
using namespace std;

// USER_CODE_HERE

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    string s;
    if (getline(cin, s)) {
        Solution sol;
        cout << sol.lengthOfLongestSubstring(s) << "\\n";
    } else {
        cout << 0 << "\\n";
    }
    return 0;
}`,
      java: `import java.util.*;
import java.io.*;

// USER_CODE_HERE

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine();
        s = (s == null) ? "" : s;
        Solution sol = new Solution();
        System.out.println(sol.lengthOfLongestSubstring(s));
    }
}`,
      python: `import sys

# USER_CODE_HERE

if __name__ == '__main__':
    line = sys.stdin.readline()
    s = line.rstrip('\\r\\n') if line else ""
    sol = Solution()
    print(sol.lengthOfLongestSubstring(s))
`,
      javascript: `const fs = require('fs');

// USER_CODE_HERE

const raw = fs.readFileSync(0, 'utf-8');
const s = raw.split(/\\r?\\n/)[0] || "";
console.log(lengthOfLongestSubstring(s));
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
