// 14 Curated Hard Problems
const hardProblems = [
  {
    "title": "3Sum",
    "slug": "3sum",
    "difficulty": "Hard",
    "tags": [
      "Array",
      "Two Pointers",
      "Sorting"
    ],
    "description": "# 3Sum\n\nGiven an integer array nums, return all the triplets `[nums[i], nums[j], nums[k]]` such that `i != j`, `i != k`, and `j != k`, and `nums[i] + nums[j] + nums[k] == 0`.\n\nNotice that the solution set must not contain duplicate triplets.\n",
    "constraints": [
      "3 <= nums.length <= 3000",
      "-10^5 <= nums[i] <= 10^5"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    vector<vector<int>> threeSum(vector<int>& nums) {\n        \n    }\n};",
      "java": "class Solution {\n    public List<List<Integer>> threeSum(int[] nums) {\n        \n    }\n}",
      "python": "class Solution:\n    def threeSum(self, nums: List[int]) -> List[List[int]]:\n        pass",
      "javascript": "/**\n * @param {number[]} nums\n * @return {number[][]}\n */\nvar threeSum = function(nums) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    Solution sol;\n    vector<vector<int>> res = sol.threeSum(nums);\n    for (auto& row : res) sort(row.begin(), row.end());\n    sort(res.begin(), res.end());\n    cout << res.size() << \"\\n\";\n    for (auto& row : res) {\n        cout << row[0] << \" \" << row[1] << \" \" << row[2] << \"\\n\";\n    }\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        Solution sol = new Solution();\n        List<List<Integer>> res = sol.threeSum(nums);\n        System.out.println(res.size());\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        nums = [int(x) for x in data[1:n+1]]\n        sol = Solution()\n        res = sol.threeSum(nums)\n        res = sorted([sorted(r) for r in res])\n        print(len(res))\n        for r in res:\n            print(*(r))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const nums = input.slice(1, n + 1).map(Number);\n    const res = threeSum(nums);\n    console.log(res.length);\n}"
    },
    "sampleTestCases": [
      {
        "input": "6\n-1 0 1 2 -1 -4",
        "expectedOutput": "2\n-1 -1 2\n-1 0 1"
      },
      {
        "input": "3\n0 1 1",
        "expectedOutput": "0"
      },
      {
        "input": "3\n0 0 0",
        "expectedOutput": "1\n0 0 0"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "4\n1 2 -2 -1",
        "expectedOutput": "0"
      },
      {
        "input": "5\n-2 0 1 1 2",
        "expectedOutput": "2\n-2 0 2\n-2 1 1"
      }
    ]
  },
  {
    "title": "Median of Two Sorted Arrays",
    "slug": "median-of-two-sorted-arrays",
    "difficulty": "Hard",
    "tags": [
      "Array",
      "Binary Search",
      "Divide and Conquer"
    ],
    "description": "# Median of Two Sorted Arrays\n\nGiven two sorted arrays `nums1` and `nums2` of size `m` and `n` respectively, return the median of the two sorted arrays.\n\nThe overall run time complexity should be `O(log (m+n))`.\n",
    "constraints": [
      "nums1.length == m",
      "nums2.length == n",
      "0 <= m <= 1000",
      "0 <= n <= 1000",
      "1 <= m + n <= 2000"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {\n        \n    }\n};",
      "java": "class Solution {\n    public double findMedianSortedArrays(int[] nums1, int[] nums2) {\n        \n    }\n}",
      "python": "class Solution:\n    def findMedianSortedArrays(self, nums1: List[int], nums2: List[int]) -> float:\n        pass",
      "javascript": "/**\n * @param {number[]} nums1\n * @param {number[]} nums2\n * @return {number}\n */\nvar findMedianSortedArrays = function(nums1, nums2) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\n#include <iomanip>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int m, n;\n    if (!(cin >> m)) return 0;\n    vector<int> nums1(m);\n    for (int i = 0; i < m; i++) cin >> nums1[i];\n    if (!(cin >> n)) return 0;\n    vector<int> nums2(n);\n    for (int i = 0; i < n; i++) cin >> nums2[i];\n    Solution sol;\n    cout << fixed << setprecision(5) << sol.findMedianSortedArrays(nums1, nums2) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int m = sc.nextInt();\n        int[] nums1 = new int[m];\n        for (int i = 0; i < m; i++) nums1[i] = sc.nextInt();\n        int n = sc.nextInt();\n        int[] nums2 = new int[n];\n        for (int i = 0; i < n; i++) nums2[i] = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.printf(Locale.US, \"%.5f\\n\", sol.findMedianSortedArrays(nums1, nums2));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        m = int(data[0])\n        nums1 = [int(x) for x in data[1:m+1]]\n        n = int(data[m+1])\n        nums2 = [int(x) for x in data[m+2:m+2+n]]\n        sol = Solution()\n        print(f\"{sol.findMedianSortedArrays(nums1, nums2):.5f}\")\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const m = parseInt(input[0], 10);\n    const nums1 = input.slice(1, m + 1).map(Number);\n    const n = parseInt(input[m + 1], 10);\n    const nums2 = input.slice(m + 2, m + 2 + n).map(Number);\n    console.log(findMedianSortedArrays(nums1, nums2).toFixed(5));\n}"
    },
    "sampleTestCases": [
      {
        "input": "2\n1 3\n1\n2",
        "expectedOutput": "2.00000"
      },
      {
        "input": "2\n1 2\n2\n3 4",
        "expectedOutput": "2.50000"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "0\n1\n1",
        "expectedOutput": "1.00000"
      },
      {
        "input": "2\n0 0\n2\n0 0",
        "expectedOutput": "0.00000"
      }
    ]
  },
  {
    "title": "Minimum Window Substring",
    "slug": "minimum-window-substring",
    "difficulty": "Hard",
    "tags": [
      "Hash Table",
      "String",
      "Sliding Window"
    ],
    "description": "# Minimum Window Substring\n\nGiven two strings `s` and `t` of lengths `m` and `n` respectively, return the minimum window substring of `s` such that every character in `t` (including duplicates) is included in the window. If there is no such substring, return the empty string `\"\"`.\n",
    "constraints": [
      "m == s.length",
      "n == t.length",
      "1 <= m, n <= 10^5"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    string minWindow(string s, string t) {\n        \n    }\n};",
      "java": "class Solution {\n    public String minWindow(String s, String t) {\n        \n    }\n}",
      "python": "class Solution:\n    def minWindow(self, s: str, t: str) -> str:\n        pass",
      "javascript": "/**\n * @param {string} s\n * @param {string} t\n * @return {string}\n */\nvar minWindow = function(s, t) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    string s, t;\n    if (!(cin >> s >> t)) return 0;\n    Solution sol;\n    string res = sol.minWindow(s, t);\n    cout << (res.empty() ? \"\\\"\\\"\" : res) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNext()) return;\n        String s = sc.next();\n        String t = sc.next();\n        Solution sol = new Solution();\n        String res = sol.minWindow(s, t);\n        System.out.println(res.isEmpty() ? \"\\\"\\\"\" : res);\n    }\n}",
      "python": "import sys\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if len(data) >= 2:\n        s, t = data[0], data[1]\n        sol = Solution()\n        res = sol.minWindow(s, t)\n        print('\"\"' if res == \"\" else res)\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length >= 2) {\n    const res = minWindow(input[0], input[1]);\n    console.log(res === \"\" ? '\"\"' : res);\n}"
    },
    "sampleTestCases": [
      {
        "input": "ADOBECODEBANC ABC",
        "expectedOutput": "BANC"
      },
      {
        "input": "a a",
        "expectedOutput": "a"
      },
      {
        "input": "a aa",
        "expectedOutput": "\"\""
      }
    ],
    "hiddenTestCases": [
      {
        "input": "ab a",
        "expectedOutput": "a"
      },
      {
        "input": "bdab b",
        "expectedOutput": "b"
      }
    ]
  },
  {
    "title": "Trapping Rain Water",
    "slug": "trapping-rain-water",
    "difficulty": "Hard",
    "tags": [
      "Array",
      "Two Pointers",
      "Dynamic Programming",
      "Stack",
      "Monotonic Stack"
    ],
    "description": "# Trapping Rain Water\n\nGiven `n` non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.\n",
    "constraints": [
      "n == height.length",
      "1 <= n <= 2 * 10^4",
      "0 <= height[i] <= 10^5"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int trap(vector<int>& height) {\n        \n    }\n};",
      "java": "class Solution {\n    public int trap(int[] height) {\n        \n    }\n}",
      "python": "class Solution:\n    def trap(self, height: List[int]) -> int:\n        pass",
      "javascript": "/**\n * @param {number[]} height\n * @return {number}\n */\nvar trap = function(height) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> height(n);\n    for (int i = 0; i < n; i++) cin >> height[i];\n    Solution sol;\n    cout << sol.trap(height) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] height = new int[n];\n        for (int i = 0; i < n; i++) height[i] = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.println(sol.trap(height));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        height = [int(x) for x in data[1:n+1]]\n        sol = Solution()\n        print(sol.trap(height))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const height = input.slice(1, n + 1).map(Number);\n    console.log(trap(height));\n}"
    },
    "sampleTestCases": [
      {
        "input": "12\n0 1 0 2 1 0 1 3 2 1 2 1",
        "expectedOutput": "6"
      },
      {
        "input": "6\n4 2 0 3 2 5",
        "expectedOutput": "9"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n1",
        "expectedOutput": "0"
      },
      {
        "input": "3\n2 0 2",
        "expectedOutput": "2"
      },
      {
        "input": "5\n5 4 1 2 5",
        "expectedOutput": "11"
      }
    ]
  },
  {
    "title": "Sliding Window Maximum",
    "slug": "sliding-window-maximum",
    "difficulty": "Hard",
    "tags": [
      "Array",
      "Queue",
      "Sliding Window",
      "Monotonic Queue"
    ],
    "description": "# Sliding Window Maximum\n\nYou are given an array of integers `nums`, there is a sliding window of size `k` which is moving from the very left of the array to the very right. Return the max sliding window.\n",
    "constraints": [
      "1 <= nums.length <= 10^5",
      "-10^4 <= nums[i] <= 10^4",
      "1 <= k <= nums.length"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    vector<int> maxSlidingWindow(vector<int>& nums, int k) {\n        \n    }\n};",
      "java": "class Solution {\n    public int[] maxSlidingWindow(int[] nums, int k) {\n        \n    }\n}",
      "python": "class Solution:\n    def maxSlidingWindow(self, nums: List[int], k: int) -> List[int]:\n        pass",
      "javascript": "/**\n * @param {number[]} nums\n * @param {number} k\n * @return {number[]}\n */\nvar maxSlidingWindow = function(nums, k) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    int k;\n    cin >> k;\n    Solution sol;\n    vector<int> res = sol.maxSlidingWindow(nums, k);\n    for (int i = 0; i < (int)res.size(); i++) cout << res[i] << (i == (int)res.size() - 1 ? \"\" : \" \");\n    cout << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int k = sc.nextInt();\n        Solution sol = new Solution();\n        int[] res = sol.maxSlidingWindow(nums, k);\n        for (int i = 0; i < res.length; i++) System.out.print(res[i] + (i == res.length - 1 ? \"\" : \" \"));\n        System.out.println();\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        nums = [int(x) for x in data[1:n+1]]\n        k = int(data[n+1])\n        sol = Solution()\n        print(*(sol.maxSlidingWindow(nums, k)))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const nums = input.slice(1, n + 1).map(Number);\n    const k = parseInt(input[n + 1], 10);\n    console.log(maxSlidingWindow(nums, k).join(' '));\n}"
    },
    "sampleTestCases": [
      {
        "input": "8\n1 3 -1 -3 5 3 6 7\n3",
        "expectedOutput": "3 3 5 5 6 7"
      },
      {
        "input": "1\n1\n1",
        "expectedOutput": "1"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "4\n9 11 8 5\n2",
        "expectedOutput": "11 11 8"
      },
      {
        "input": "2\n1 -1\n1",
        "expectedOutput": "1 -1"
      }
    ]
  },
  {
    "title": "Candy",
    "slug": "candy",
    "difficulty": "Hard",
    "tags": [
      "Array",
      "Greedy"
    ],
    "description": "# Candy\n\nThere are `n` children standing in a line. Each child is assigned a rating value given in `ratings`.\n\nYou are giving candies to these children subjected to:\n1. Each child must have at least one candy.\n2. Children with a higher rating get more candies than their neighbors.\n\nReturn the minimum number of candies you need to have to distribute the candies to the children.\n",
    "constraints": [
      "n == ratings.length",
      "1 <= n <= 2 * 10^4",
      "0 <= ratings[i] <= 2 * 10^4"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int candy(vector<int>& ratings) {\n        \n    }\n};",
      "java": "class Solution {\n    public int candy(int[] ratings) {\n        \n    }\n}",
      "python": "class Solution:\n    def candy(self, ratings: List[int]) -> int:\n        pass",
      "javascript": "/**\n * @param {number[]} ratings\n * @return {number}\n */\nvar candy = function(ratings) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> ratings(n);\n    for (int i = 0; i < n; i++) cin >> ratings[i];\n    Solution sol;\n    cout << sol.candy(ratings) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] ratings = new int[n];\n        for (int i = 0; i < n; i++) ratings[i] = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.println(sol.candy(ratings));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        ratings = [int(x) for x in data[1:n+1]]\n        sol = Solution()\n        print(sol.candy(ratings))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const ratings = input.slice(1, n + 1).map(Number);\n    console.log(candy(ratings));\n}"
    },
    "sampleTestCases": [
      {
        "input": "3\n1 0 2",
        "expectedOutput": "5"
      },
      {
        "input": "3\n1 2 2",
        "expectedOutput": "4"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n10",
        "expectedOutput": "1"
      },
      {
        "input": "5\n1 3 2 2 1",
        "expectedOutput": "7"
      }
    ]
  },
  {
    "title": "First Missing Positive",
    "slug": "first-missing-positive",
    "difficulty": "Hard",
    "tags": [
      "Array",
      "Hash Table"
    ],
    "description": "# First Missing Positive\n\nGiven an unsorted integer array `nums`, return the smallest positive integer that is not present in `nums`.\n\nYou must implement an algorithm that runs in `O(n)` time and uses `O(1)` auxiliary space.\n",
    "constraints": [
      "1 <= nums.length <= 10^5",
      "-2^31 <= nums[i] <= 2^31 - 1"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int firstMissingPositive(vector<int>& nums) {\n        \n    }\n};",
      "java": "class Solution {\n    public int firstMissingPositive(int[] nums) {\n        \n    }\n}",
      "python": "class Solution:\n    def firstMissingPositive(self, nums: List[int]) -> int:\n        pass",
      "javascript": "/**\n * @param {number[]} nums\n * @return {number}\n */\nvar firstMissingPositive = function(nums) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    Solution sol;\n    cout << sol.firstMissingPositive(nums) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.println(sol.firstMissingPositive(nums));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        nums = [int(x) for x in data[1:n+1]]\n        sol = Solution()\n        print(sol.firstMissingPositive(nums))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const nums = input.slice(1, n + 1).map(Number);\n    console.log(firstMissingPositive(nums));\n}"
    },
    "sampleTestCases": [
      {
        "input": "3\n1 2 0",
        "expectedOutput": "3"
      },
      {
        "input": "4\n3 4 -1 1",
        "expectedOutput": "2"
      },
      {
        "input": "5\n7 8 9 11 12",
        "expectedOutput": "1"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n1",
        "expectedOutput": "2"
      },
      {
        "input": "2\n2 1",
        "expectedOutput": "3"
      }
    ]
  },
  {
    "title": "Largest Rectangle in Histogram",
    "slug": "largest-rectangle-in-histogram",
    "difficulty": "Hard",
    "tags": [
      "Array",
      "Stack",
      "Monotonic Stack"
    ],
    "description": "# Largest Rectangle in Histogram\n\nGiven an array of integers `heights` representing the histogram's bar height where the width of each bar is 1, return the area of the largest rectangle in the histogram.\n",
    "constraints": [
      "1 <= heights.length <= 10^5",
      "0 <= heights[i] <= 10^4"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int largestRectangleArea(vector<int>& heights) {\n        \n    }\n};",
      "java": "class Solution {\n    public int largestRectangleArea(int[] heights) {\n        \n    }\n}",
      "python": "class Solution:\n    def largestRectangleArea(self, heights: List[int]) -> int:\n        pass",
      "javascript": "/**\n * @param {number[]} heights\n * @return {number}\n */\nvar largestRectangleArea = function(heights) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> heights(n);\n    for (int i = 0; i < n; i++) cin >> heights[i];\n    Solution sol;\n    cout << sol.largestRectangleArea(heights) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] heights = new int[n];\n        for (int i = 0; i < n; i++) heights[i] = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.println(sol.largestRectangleArea(heights));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        heights = [int(x) for x in data[1:n+1]]\n        sol = Solution()\n        print(sol.largestRectangleArea(heights))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const heights = input.slice(1, n + 1).map(Number);\n    console.log(largestRectangleArea(heights));\n}"
    },
    "sampleTestCases": [
      {
        "input": "6\n2 1 5 6 2 3",
        "expectedOutput": "10"
      },
      {
        "input": "2\n2 4",
        "expectedOutput": "4"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n0",
        "expectedOutput": "0"
      },
      {
        "input": "5\n1 1 1 1 1",
        "expectedOutput": "5"
      }
    ]
  },
  {
    "title": "4Sum",
    "slug": "4sum",
    "difficulty": "Hard",
    "tags": [
      "Array",
      "Two Pointers",
      "Sorting"
    ],
    "description": "# 4Sum\n\nGiven an array `nums` of `n` integers, return an array of all the unique quadruplets `[nums[a], nums[b], nums[c], nums[d]]` such that `a, b, c, and d` are distinct and `nums[a] + nums[b] + nums[c] + nums[d] == target`.\n",
    "constraints": [
      "1 <= nums.length <= 200",
      "-10^9 <= nums[i], target <= 10^9"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    vector<vector<int>> fourSum(vector<int>& nums, int target) {\n        \n    }\n};",
      "java": "class Solution {\n    public List<List<Integer>> fourSum(int[] nums, int target) {\n        \n    }\n}",
      "python": "class Solution:\n    def fourSum(self, nums: List[int], target: int) -> List[List[int]]:\n        pass",
      "javascript": "/**\n * @param {number[]} nums\n * @param {number} target\n * @return {number[][]}\n */\nvar fourSum = function(nums, target) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    int target;\n    cin >> target;\n    Solution sol;\n    vector<vector<int>> res = sol.fourSum(nums, target);\n    cout << res.size() << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int target = sc.nextInt();\n        Solution sol = new Solution();\n        List<List<Integer>> res = sol.fourSum(nums, target);\n        System.out.println(res.size());\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        nums = [int(x) for x in data[1:n+1]]\n        target = int(data[n+1])\n        sol = Solution()\n        res = sol.fourSum(nums, target)\n        print(len(res))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const nums = input.slice(1, n + 1).map(Number);\n    const target = parseInt(input[n + 1], 10);\n    const res = fourSum(nums, target);\n    console.log(res.length);\n}"
    },
    "sampleTestCases": [
      {
        "input": "6\n1 0 -1 0 -2 2\n0",
        "expectedOutput": "3"
      },
      {
        "input": "5\n2 2 2 2 2\n8",
        "expectedOutput": "1"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "3\n1 2 3\n6",
        "expectedOutput": "0"
      },
      {
        "input": "4\n0 0 0 0\n0",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "title": "Shortest Palindrome",
    "slug": "shortest-palindrome",
    "difficulty": "Hard",
    "tags": [
      "String",
      "Rolling Hash",
      "String Matching"
    ],
    "description": "# Shortest Palindrome\n\nYou are given a string `s`. You can convert `s` to a palindrome by adding characters in front of it. Return the shortest palindrome you can find by performing this transformation.\n",
    "constraints": [
      "0 <= s.length <= 5 * 10^4"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    string shortestPalindrome(string s) {\n        \n    }\n};",
      "java": "class Solution {\n    public String shortestPalindrome(String s) {\n        \n    }\n}",
      "python": "class Solution:\n    def shortestPalindrome(self, s: str) -> str:\n        pass",
      "javascript": "/**\n * @param {string} s\n * @return {string}\n */\nvar shortestPalindrome = function(s) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    string s;\n    if (!(cin >> s)) {\n        cout << \"\\n\";\n        return 0;\n    }\n    Solution sol;\n    cout << sol.shortestPalindrome(s) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.hasNext() ? sc.next() : \"\";\n        Solution sol = new Solution();\n        System.out.println(sol.shortestPalindrome(s));\n    }\n}",
      "python": "import sys\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    s = data[0] if data else \"\"\n    sol = Solution()\n    print(sol.shortestPalindrome(s))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nconst s = input[0] || \"\";\nconsole.log(shortestPalindrome(s));"
    },
    "sampleTestCases": [
      {
        "input": "aacecaaa",
        "expectedOutput": "aaacecaaa"
      },
      {
        "input": "abcd",
        "expectedOutput": "dcbabcd"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "a",
        "expectedOutput": "a"
      },
      {
        "input": "abacaba",
        "expectedOutput": "abacaba"
      }
    ]
  },
  {
    "title": "N-Queens",
    "slug": "n-queens",
    "difficulty": "Hard",
    "tags": [
      "Array",
      "Backtracking"
    ],
    "description": "# N-Queens\n\nThe **n-queens** puzzle is the problem of placing `n` queens on an `n x n` chessboard such that no two queens attack each other.\n\nGiven an integer `n`, return the number of distinct solutions to the **n-queens puzzle**.\n",
    "constraints": [
      "1 <= n <= 9"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int totalNQueens(int n) {\n        \n    }\n};",
      "java": "class Solution {\n    public int totalNQueens(int n) {\n        \n    }\n}",
      "python": "class Solution:\n    def totalNQueens(self, n: int) -> int:\n        pass",
      "javascript": "/**\n * @param {number} n\n * @return {number}\n */\nvar totalNQueens = function(n) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    Solution sol;\n    cout << sol.totalNQueens(n) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.println(sol.totalNQueens(n));\n    }\n}",
      "python": "import sys\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        sol = Solution()\n        print(sol.totalNQueens(n))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    console.log(totalNQueens(parseInt(input[0], 10)));\n}"
    },
    "sampleTestCases": [
      {
        "input": "4",
        "expectedOutput": "2"
      },
      {
        "input": "1",
        "expectedOutput": "1"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "2",
        "expectedOutput": "0"
      },
      {
        "input": "3",
        "expectedOutput": "0"
      },
      {
        "input": "5",
        "expectedOutput": "10"
      }
    ]
  },
  {
    "title": "Word Search",
    "slug": "word-search",
    "difficulty": "Hard",
    "tags": [
      "Array",
      "Backtracking",
      "Matrix"
    ],
    "description": "# Word Search\n\nGiven an `m x n` grid of characters `board` and a string `word`, return `true` if `word` exists in the grid.\n",
    "constraints": [
      "1 <= m, n <= 6",
      "1 <= word.length <= 15"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    bool exist(vector<vector<char>>& board, string word) {\n        \n    }\n};",
      "java": "class Solution {\n    public boolean exist(char[][] board, String word) {\n        \n    }\n}",
      "python": "class Solution:\n    def exist(self, board: List[List[str]], word: str) -> bool:\n        pass",
      "javascript": "/**\n * @param {character[][]} board\n * @param {string} word\n * @return {boolean}\n */\nvar exist = function(board, word) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int m, n;\n    if (!(cin >> m >> n)) return 0;\n    vector<vector<char>> board(m, vector<char>(n));\n    for (int i = 0; i < m; i++) {\n        for (int j = 0; j < n; j++) cin >> board[i][j];\n    }\n    string word;\n    cin >> word;\n    Solution sol;\n    cout << (sol.exist(board, word) ? \"true\" : \"false\") << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int m = sc.nextInt();\n        int n = sc.nextInt();\n        char[][] board = new char[m][n];\n        for (int i = 0; i < m; i++) {\n            for (int j = 0; j < n; j++) board[i][j] = sc.next().charAt(0);\n        }\n        String word = sc.next();\n        Solution sol = new Solution();\n        System.out.println(sol.exist(board, word) ? \"true\" : \"false\");\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        m, n = int(data[0]), int(data[1])\n        board = []\n        idx = 2\n        for _ in range(m):\n            board.append(data[idx:idx+n])\n            idx += n\n        word = data[idx]\n        sol = Solution()\n        print(\"true\" if sol.exist(board, word) else \"false\")\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const m = parseInt(input[0], 10);\n    const n = parseInt(input[1], 10);\n    const board = [];\n    let idx = 2;\n    for (let i = 0; i < m; i++) {\n        board.push(input.slice(idx, idx + n));\n        idx += n;\n    }\n    const word = input[idx];\n    console.log(exist(board, word) ? \"true\" : \"false\");\n}"
    },
    "sampleTestCases": [
      {
        "input": "3 4\nA B C E\nS F C S\nA D E E\nABCCED",
        "expectedOutput": "true"
      },
      {
        "input": "3 4\nA B C E\nS F C S\nA D E E\nSEE",
        "expectedOutput": "true"
      },
      {
        "input": "3 4\nA B C E\nS F C S\nA D E E\nABCB",
        "expectedOutput": "false"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1 1\nA\nA",
        "expectedOutput": "true"
      },
      {
        "input": "1 1\nA\nB",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "title": "Subarrays with K Different Integers",
    "slug": "subarrays-with-k-different-integers",
    "difficulty": "Hard",
    "tags": [
      "Array",
      "Hash Table",
      "Sliding Window",
      "Counting"
    ],
    "description": "# Subarrays with K Different Integers\n\nGiven an integer array `nums` and an integer `k`, return the number of **good subarrays** of `nums`.\n\nA **good array** is an array where the number of different integers in that array is exactly `k`.\n",
    "constraints": [
      "1 <= nums.length <= 2 * 10^4",
      "1 <= nums[i], k <= nums.length"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int subarraysWithKDistinct(vector<int>& nums, int k) {\n        \n    }\n};",
      "java": "class Solution {\n    public int subarraysWithKDistinct(int[] nums, int k) {\n        \n    }\n}",
      "python": "class Solution:\n    def subarraysWithKDistinct(self, nums: List[int], k: int) -> int:\n        pass",
      "javascript": "/**\n * @param {number[]} nums\n * @param {number} k\n * @return {number}\n */\nvar subarraysWithKDistinct = function(nums, k) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    int k;\n    cin >> k;\n    Solution sol;\n    cout << sol.subarraysWithKDistinct(nums, k) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int k = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.println(sol.subarraysWithKDistinct(nums, k));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        nums = [int(x) for x in data[1:n+1]]\n        k = int(data[n+1])\n        sol = Solution()\n        print(sol.subarraysWithKDistinct(nums, k))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const nums = input.slice(1, n + 1).map(Number);\n    const k = parseInt(input[n + 1], 10);\n    console.log(subarraysWithKDistinct(nums, k));\n}"
    },
    "sampleTestCases": [
      {
        "input": "5\n1 2 1 2 3\n2",
        "expectedOutput": "7"
      },
      {
        "input": "5\n1 2 1 3 4\n3",
        "expectedOutput": "3"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n1\n1",
        "expectedOutput": "1"
      },
      {
        "input": "4\n1 1 1 1\n1",
        "expectedOutput": "10"
      }
    ]
  },
  {
    "title": "Word Ladder",
    "slug": "word-ladder",
    "difficulty": "Hard",
    "tags": [
      "Hash Table",
      "String",
      "Breadth-First Search"
    ],
    "description": "# Word Ladder\n\nA transformation sequence from word `beginWord` to word `endWord` using a dictionary `wordList` is a sequence of words `beginWord -> s1 -> s2 -> ... -> sk` such that:\n- Every adjacent pair of words differs by a single letter.\n- Every `si` for `1 <= i <= k` is in `wordList`.\n\nGiven two words, `beginWord` and `endWord`, and a dictionary `wordList`, return the number of words in the shortest transformation sequence from `beginWord` to `endWord`, or `0` if no such sequence exists.\n",
    "constraints": [
      "1 <= beginWord.length <= 10",
      "1 <= wordList.length <= 5000"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int ladderLength(string beginWord, string endWord, vector<string>& wordList) {\n        \n    }\n};",
      "java": "class Solution {\n    public int ladderLength(String beginWord, String endWord, List<String> wordList) {\n        \n    }\n}",
      "python": "class Solution:\n    def ladderLength(self, beginWord: str, endWord: str, wordList: List[str]) -> int:\n        pass",
      "javascript": "/**\n * @param {string} beginWord\n * @param {string} endWord\n * @param {string[]} wordList\n * @return {number}\n */\nvar ladderLength = function(beginWord, endWord, wordList) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    string beginWord, endWord;\n    if (!(cin >> beginWord >> endWord)) return 0;\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<string> wordList(n);\n    for (int i = 0; i < n; i++) cin >> wordList[i];\n    Solution sol;\n    cout << sol.ladderLength(beginWord, endWord, wordList) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNext()) return;\n        String beginWord = sc.next();\n        String endWord = sc.next();\n        int n = sc.nextInt();\n        List<String> wordList = new ArrayList<>();\n        for (int i = 0; i < n; i++) wordList.add(sc.next());\n        Solution sol = new Solution();\n        System.out.println(sol.ladderLength(beginWord, endWord, wordList));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        beginWord = data[0]\n        endWord = data[1]\n        n = int(data[2])\n        wordList = data[3:3+n]\n        sol = Solution()\n        print(sol.ladderLength(beginWord, endWord, wordList))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length >= 3) {\n    const beginWord = input[0];\n    const endWord = input[1];\n    const n = parseInt(input[2], 10);\n    const wordList = input.slice(3, 3 + n);\n    console.log(ladderLength(beginWord, endWord, wordList));\n}"
    },
    "sampleTestCases": [
      {
        "input": "hit cog\n6\nhot dot dog lot log cog",
        "expectedOutput": "5"
      },
      {
        "input": "hit cog\n5\nhot dot dog lot log",
        "expectedOutput": "0"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "a c\n3\na b c",
        "expectedOutput": "2"
      },
      {
        "input": "hot dog\n2\nhot dog",
        "expectedOutput": "0"
      }
    ]
  }
];

module.exports = { hardProblems };
