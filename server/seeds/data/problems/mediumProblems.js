// 22 Curated Medium Problems
const mediumProblems = [
  {
    "title": "Two Sum",
    "slug": "two-sum",
    "difficulty": "Medium",
    "tags": [
      "Array",
      "Hash Table"
    ],
    "description": "# Two Sum\n\nGiven an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n",
    "constraints": [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        \n    }\n};",
      "java": "class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        \n    }\n}",
      "python": "class Solution:\n    def twoSum(self, nums: List[int], target: int) -> List[int]:\n        pass",
      "javascript": "/**\n * @param {number[]} nums\n * @param {number} target\n * @return {number[]}\n */\nvar twoSum = function(nums, target) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    int target;\n    cin >> target;\n    Solution sol;\n    vector<int> res = sol.twoSum(nums, target);\n    if (res.size() >= 2) cout << res[0] << \" \" << res[1] << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int target = sc.nextInt();\n        Solution sol = new Solution();\n        int[] res = sol.twoSum(nums, target);\n        if (res != null && res.length >= 2) System.out.println(res[0] + \" \" + res[1]);\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        nums = [int(x) for x in data[1:n+1]]\n        target = int(data[n+1])\n        sol = Solution()\n        res = sol.twoSum(nums, target)\n        print(*(res[:2]))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const nums = input.slice(1, n + 1).map(Number);\n    const target = parseInt(input[n + 1], 10);\n    const res = twoSum(nums, target);\n    console.log(res.slice(0, 2).join(' '));\n}"
    },
    "sampleTestCases": [
      {
        "input": "4\n2 7 11 15\n9",
        "expectedOutput": "0 1"
      },
      {
        "input": "3\n3 2 4\n6",
        "expectedOutput": "1 2"
      },
      {
        "input": "2\n3 3\n6",
        "expectedOutput": "0 1"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "4\n1 5 8 11\n13",
        "expectedOutput": "1 2"
      },
      {
        "input": "5\n-1 -2 -3 -4 -5\n-8",
        "expectedOutput": "2 4"
      }
    ]
  },
  {
    "title": "Sort Colors",
    "slug": "sort-colors",
    "difficulty": "Medium",
    "tags": [
      "Array",
      "Two Pointers",
      "Sorting"
    ],
    "description": "# Sort Colors\n\nGiven an array `nums` with `n` objects colored red, white, or blue, sort them in-place so that objects of the same color are adjacent, with the colors in the order red, white, and blue (represented by 0, 1, and 2).\n\nYou must solve this problem without using the library's sort function.\n",
    "constraints": [
      "1 <= nums.length <= 300",
      "nums[i] is either 0, 1, or 2."
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    void sortColors(vector<int>& nums) {\n        \n    }\n};",
      "java": "class Solution {\n    public void sortColors(int[] nums) {\n        \n    }\n}",
      "python": "class Solution:\n    def sortColors(self, nums: List[int]) -> None:\n        pass",
      "javascript": "/**\n * @param {number[]} nums\n * @return {void} Do not return anything, modify nums in-place instead.\n */\nvar sortColors = function(nums) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    Solution sol;\n    sol.sortColors(nums);\n    for (int i = 0; i < n; i++) cout << nums[i] << (i == n - 1 ? \"\" : \" \");\n    cout << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        Solution sol = new Solution();\n        sol.sortColors(nums);\n        for (int i = 0; i < n; i++) System.out.print(nums[i] + (i == n - 1 ? \"\" : \" \"));\n        System.out.println();\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        nums = [int(x) for x in data[1:n+1]]\n        sol = Solution()\n        sol.sortColors(nums)\n        print(*(nums[:n]))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const nums = input.slice(1, n + 1).map(Number);\n    sortColors(nums);\n    console.log(nums.join(' '));\n}"
    },
    "sampleTestCases": [
      {
        "input": "6\n2 0 2 1 1 0",
        "expectedOutput": "0 0 1 1 2 2"
      },
      {
        "input": "3\n2 0 1",
        "expectedOutput": "0 1 2"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n0",
        "expectedOutput": "0"
      },
      {
        "input": "2\n1 0",
        "expectedOutput": "0 1"
      },
      {
        "input": "5\n2 2 1 1 0",
        "expectedOutput": "0 1 1 2 2"
      }
    ]
  },
  {
    "title": "Maximum Subarray",
    "slug": "maximum-subarray",
    "difficulty": "Medium",
    "tags": [
      "Array",
      "Divide and Conquer",
      "Dynamic Programming"
    ],
    "description": "# Maximum Subarray\n\nGiven an integer array `nums`, find the subarray with the largest sum, and return its sum.\n",
    "constraints": [
      "1 <= nums.length <= 10^5",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int maxSubArray(vector<int>& nums) {\n        \n    }\n};",
      "java": "class Solution {\n    public int maxSubArray(int[] nums) {\n        \n    }\n}",
      "python": "class Solution:\n    def maxSubArray(self, nums: List[int]) -> int:\n        pass",
      "javascript": "/**\n * @param {number[]} nums\n * @return {number}\n */\nvar maxSubArray = function(nums) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    Solution sol;\n    cout << sol.maxSubArray(nums) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.println(sol.maxSubArray(nums));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        nums = [int(x) for x in data[1:n+1]]\n        sol = Solution()\n        print(sol.maxSubArray(nums))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const nums = input.slice(1, n + 1).map(Number);\n    console.log(maxSubArray(nums));\n}"
    },
    "sampleTestCases": [
      {
        "input": "9\n-2 1 -3 4 -1 2 1 -5 4",
        "expectedOutput": "6"
      },
      {
        "input": "1\n1",
        "expectedOutput": "1"
      },
      {
        "input": "5\n5 4 -1 7 8",
        "expectedOutput": "23"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "2\n-1 -2",
        "expectedOutput": "-1"
      },
      {
        "input": "4\n-5 -2 -8 -1",
        "expectedOutput": "-1"
      }
    ]
  },
  {
    "title": "Find First and Last Position of Element",
    "slug": "find-first-and-last-position-of-element",
    "difficulty": "Medium",
    "tags": [
      "Array",
      "Binary Search"
    ],
    "description": "# Find First and Last Position of Element in Sorted Array\n\nGiven an array of integers `nums` sorted in non-decreasing order, find the starting and ending position of a given `target` value. If not found, return `[-1, -1]`.\n",
    "constraints": [
      "0 <= nums.length <= 10^5",
      "-10^9 <= nums[i] <= 10^9"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    vector<int> searchRange(vector<int>& nums, int target) {\n        \n    }\n};",
      "java": "class Solution {\n    public int[] searchRange(int[] nums, int target) {\n        \n    }\n}",
      "python": "class Solution:\n    def searchRange(self, nums: List[int], target: int) -> List[int]:\n        pass",
      "javascript": "/**\n * @param {number[]} nums\n * @param {number} target\n * @return {number[]}\n */\nvar searchRange = function(nums, target) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    int target;\n    cin >> target;\n    Solution sol;\n    vector<int> res = sol.searchRange(nums, target);\n    if (res.size() >= 2) cout << res[0] << \" \" << res[1] << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int target = sc.nextInt();\n        Solution sol = new Solution();\n        int[] res = sol.searchRange(nums, target);\n        if (res != null && res.length >= 2) System.out.println(res[0] + \" \" + res[1]);\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        nums = [int(x) for x in data[1:n+1]]\n        target = int(data[n+1])\n        sol = Solution()\n        res = sol.searchRange(nums, target)\n        print(*(res[:2]))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const nums = input.slice(1, n + 1).map(Number);\n    const target = parseInt(input[n + 1], 10);\n    const res = searchRange(nums, target);\n    console.log(res.slice(0, 2).join(' '));\n}"
    },
    "sampleTestCases": [
      {
        "input": "6\n5 7 7 8 8 10\n8",
        "expectedOutput": "3 4"
      },
      {
        "input": "6\n5 7 7 8 8 10\n6",
        "expectedOutput": "-1 -1"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "0\n0",
        "expectedOutput": "-1 -1"
      },
      {
        "input": "1\n1\n1",
        "expectedOutput": "0 0"
      },
      {
        "input": "4\n2 2 2 2\n2",
        "expectedOutput": "0 3"
      }
    ]
  },
  {
    "title": "Search in Rotated Sorted Array",
    "slug": "search-in-rotated-sorted-array",
    "difficulty": "Medium",
    "tags": [
      "Array",
      "Binary Search"
    ],
    "description": "# Search in Rotated Sorted Array\n\nGiven the array `nums` after the possible rotation and an integer `target`, return the index of `target` if it is in `nums`, or `-1` if it is not in `nums`.\n",
    "constraints": [
      "1 <= nums.length <= 5000",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int search(vector<int>& nums, int target) {\n        \n    }\n};",
      "java": "class Solution {\n    public int search(int[] nums, int target) {\n        \n    }\n}",
      "python": "class Solution:\n    def search(self, nums: List[int], target: int) -> int:\n        pass",
      "javascript": "/**\n * @param {number[]} nums\n * @param {number} target\n * @return {number}\n */\nvar search = function(nums, target) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    int target;\n    cin >> target;\n    Solution sol;\n    cout << sol.search(nums, target) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int target = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.println(sol.search(nums, target));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        nums = [int(x) for x in data[1:n+1]]\n        target = int(data[n+1])\n        sol = Solution()\n        print(sol.search(nums, target))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const nums = input.slice(1, n + 1).map(Number);\n    const target = parseInt(input[n + 1], 10);\n    console.log(search(nums, target));\n}"
    },
    "sampleTestCases": [
      {
        "input": "7\n4 5 6 7 0 1 2\n0",
        "expectedOutput": "4"
      },
      {
        "input": "7\n4 5 6 7 0 1 2\n3",
        "expectedOutput": "-1"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n1\n0",
        "expectedOutput": "-1"
      },
      {
        "input": "3\n5 1 3\n5",
        "expectedOutput": "0"
      },
      {
        "input": "5\n8 9 2 3 4\n9",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "title": "Find Peak Element",
    "slug": "find-peak-element",
    "difficulty": "Medium",
    "tags": [
      "Array",
      "Binary Search"
    ],
    "description": "# Find Peak Element\n\nA peak element is an element that is strictly greater than its neighbors.\n\nGiven a 0-indexed integer array `nums`, find a peak element, and return its index. If multiple exist, return any index.\n",
    "constraints": [
      "1 <= nums.length <= 1000",
      "-2^31 <= nums[i] <= 2^31 - 1"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int findPeakElement(vector<int>& nums) {\n        \n    }\n};",
      "java": "class Solution {\n    public int findPeakElement(int[] nums) {\n        \n    }\n}",
      "python": "class Solution:\n    def findPeakElement(self, nums: List[int]) -> int:\n        pass",
      "javascript": "/**\n * @param {number[]} nums\n * @return {number}\n */\nvar findPeakElement = function(nums) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    Solution sol;\n    int idx = sol.findPeakElement(nums);\n    bool valid = (idx >= 0 && idx < n) && \n                 (idx == 0 || nums[idx] > nums[idx - 1]) && \n                 (idx == n - 1 || nums[idx] > nums[idx + 1]);\n    cout << (valid ? \"valid\" : \"invalid\") << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        Solution sol = new Solution();\n        int idx = sol.findPeakElement(nums);\n        boolean valid = (idx >= 0 && idx < n) && \n                        (idx == 0 || nums[idx] > nums[idx - 1]) && \n                        (idx == n - 1 || nums[idx] > nums[idx + 1]);\n        System.out.println(valid ? \"valid\" : \"invalid\");\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        nums = [int(x) for x in data[1:n+1]]\n        sol = Solution()\n        idx = sol.findPeakElement(nums)\n        valid = (0 <= idx < n) and (idx == 0 or nums[idx] > nums[idx-1]) and (idx == n - 1 or nums[idx] > nums[idx+1])\n        print(\"valid\" if valid else \"invalid\")\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const nums = input.slice(1, n + 1).map(Number);\n    const idx = findPeakElement(nums);\n    const valid = (idx >= 0 && idx < n) && (idx === 0 || nums[idx] > nums[idx - 1]) && (idx === n - 1 || nums[idx] > nums[idx + 1]);\n    console.log(valid ? \"valid\" : \"invalid\");\n}"
    },
    "sampleTestCases": [
      {
        "input": "4\n1 2 3 1",
        "expectedOutput": "valid"
      },
      {
        "input": "7\n1 2 1 3 5 6 4",
        "expectedOutput": "valid"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n5",
        "expectedOutput": "valid"
      },
      {
        "input": "2\n1 2",
        "expectedOutput": "valid"
      },
      {
        "input": "3\n3 2 1",
        "expectedOutput": "valid"
      }
    ]
  },
  {
    "title": "Longest Substring Without Repeating Characters",
    "slug": "longest-substring-without-repeating-characters",
    "difficulty": "Medium",
    "tags": [
      "Hash Table",
      "String",
      "Sliding Window"
    ],
    "description": "# Longest Substring Without Repeating Characters\n\nGiven a string `s`, find the length of the **longest substring** without repeating characters.\n",
    "constraints": [
      "0 <= s.length <= 5 * 10^4"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int lengthOfLongestSubstring(string s) {\n        \n    }\n};",
      "java": "class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        \n    }\n}",
      "python": "class Solution:\n    def lengthOfLongestSubstring(self, s: str) -> int:\n        pass",
      "javascript": "/**\n * @param {string} s\n * @return {number}\n */\nvar lengthOfLongestSubstring = function(s) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    string s;\n    if (!getline(cin, s)) return 0;\n    Solution sol;\n    cout << sol.lengthOfLongestSubstring(s) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextLine()) return;\n        String s = sc.nextLine();\n        Solution sol = new Solution();\n        System.out.println(sol.lengthOfLongestSubstring(s));\n    }\n}",
      "python": "import sys\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    s = sys.stdin.read().rstrip('\\r\\n')\n    sol = Solution()\n    print(sol.lengthOfLongestSubstring(s))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst s = fs.readFileSync(0, 'utf-8').replace(/[\\r\\n]+$/, '');\nconsole.log(lengthOfLongestSubstring(s));"
    },
    "sampleTestCases": [
      {
        "input": "abcabcbb",
        "expectedOutput": "3"
      },
      {
        "input": "bbbbb",
        "expectedOutput": "1"
      },
      {
        "input": "pwwkew",
        "expectedOutput": "3"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "au",
        "expectedOutput": "2"
      },
      {
        "input": "dvdf",
        "expectedOutput": "3"
      },
      {
        "input": "tmmzuxt",
        "expectedOutput": "5"
      }
    ]
  },
  {
    "title": "Single Number II",
    "slug": "single-number-ii",
    "difficulty": "Medium",
    "tags": [
      "Array",
      "Bit Manipulation"
    ],
    "description": "# Single Number II\n\nGiven an integer array `nums` where every element appears three times except for one, which appears exactly once. Find the single element and return it.\n",
    "constraints": [
      "1 <= nums.length <= 3 * 10^4",
      "-2^31 <= nums[i] <= 2^31 - 1"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int singleNumber(vector<int>& nums) {\n        \n    }\n};",
      "java": "class Solution {\n    public int singleNumber(int[] nums) {\n        \n    }\n}",
      "python": "class Solution:\n    def singleNumber(self, nums: List[int]) -> int:\n        pass",
      "javascript": "/**\n * @param {number[]} nums\n * @return {number}\n */\nvar singleNumber = function(nums) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    Solution sol;\n    cout << sol.singleNumber(nums) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.println(sol.singleNumber(nums));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        nums = [int(x) for x in data[1:n+1]]\n        sol = Solution()\n        print(sol.singleNumber(nums))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const nums = input.slice(1, n + 1).map(Number);\n    console.log(singleNumber(nums));\n}"
    },
    "sampleTestCases": [
      {
        "input": "4\n2 2 3 2",
        "expectedOutput": "3"
      },
      {
        "input": "7\n0 1 0 1 0 1 99",
        "expectedOutput": "99"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n5",
        "expectedOutput": "5"
      },
      {
        "input": "4\n-2 -2 1 -2",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "title": "Asteroid Collision",
    "slug": "asteroid-collision",
    "difficulty": "Medium",
    "tags": [
      "Array",
      "Stack",
      "Simulation"
    ],
    "description": "# Asteroid Collision\n\nWe are given an array `asteroids` of integers representing asteroids in a row. Small asteroids explode on collision. Same size asteroids both explode. Moving in the same direction, they never meet. Find out the state of the asteroids after all collisions.\n",
    "constraints": [
      "2 <= asteroids.length <= 10^4",
      "-1000 <= asteroids[i] <= 1000",
      "asteroids[i] != 0"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    vector<int> asteroidCollision(vector<int>& asteroids) {\n        \n    }\n};",
      "java": "class Solution {\n    public int[] asteroidCollision(int[] asteroids) {\n        \n    }\n}",
      "python": "class Solution:\n    def asteroidCollision(self, asteroids: List[int]) -> List[int]:\n        pass",
      "javascript": "/**\n * @param {number[]} asteroids\n * @return {number[]}\n */\nvar asteroidCollision = function(asteroids) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> asteroids(n);\n    for (int i = 0; i < n; i++) cin >> asteroids[i];\n    Solution sol;\n    vector<int> res = sol.asteroidCollision(asteroids);\n    for (int i = 0; i < (int)res.size(); i++) cout << res[i] << (i == (int)res.size() - 1 ? \"\" : \" \");\n    cout << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] asteroids = new int[n];\n        for (int i = 0; i < n; i++) asteroids[i] = sc.nextInt();\n        Solution sol = new Solution();\n        int[] res = sol.asteroidCollision(asteroids);\n        for (int i = 0; i < res.length; i++) System.out.print(res[i] + (i == res.length - 1 ? \"\" : \" \"));\n        System.out.println();\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        asteroids = [int(x) for x in data[1:n+1]]\n        sol = Solution()\n        print(*(sol.asteroidCollision(asteroids)))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const asteroids = input.slice(1, n + 1).map(Number);\n    console.log(asteroidCollision(asteroids).join(' '));\n}"
    },
    "sampleTestCases": [
      {
        "input": "3\n5 10 -5",
        "expectedOutput": "5 10"
      },
      {
        "input": "2\n8 -8",
        "expectedOutput": ""
      },
      {
        "input": "3\n10 2 -5",
        "expectedOutput": "10"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "4\n-2 -1 1 2",
        "expectedOutput": "-2 -1 1 2"
      },
      {
        "input": "4\n-2 -2 1 -2",
        "expectedOutput": "-2 -2 -2"
      }
    ]
  },
  {
    "title": "Top K Frequent Elements",
    "slug": "top-k-frequent-elements",
    "difficulty": "Medium",
    "tags": [
      "Array",
      "Hash Table",
      "Divide and Conquer",
      "Sorting",
      "Heap"
    ],
    "description": "# Top K Frequent Elements\n\nGiven an integer array `nums` and an integer `k`, return the `k` most frequent elements.\n",
    "constraints": [
      "1 <= nums.length <= 10^5",
      "k is in the range [1, the number of unique elements]"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    vector<int> topKFrequent(vector<int>& nums, int k) {\n        \n    }\n};",
      "java": "class Solution {\n    public int[] topKFrequent(int[] nums, int k) {\n        \n    }\n}",
      "python": "class Solution:\n    def topKFrequent(self, nums: List[int], k: int) -> List[int]:\n        pass",
      "javascript": "/**\n * @param {number[]} nums\n * @param {number} k\n * @return {number[]}\n */\nvar topKFrequent = function(nums, k) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    int k;\n    cin >> k;\n    Solution sol;\n    vector<int> res = sol.topKFrequent(nums, k);\n    sort(res.begin(), res.end());\n    for (int i = 0; i < (int)res.size(); i++) cout << res[i] << (i == (int)res.size() - 1 ? \"\" : \" \");\n    cout << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int k = sc.nextInt();\n        Solution sol = new Solution();\n        int[] res = sol.topKFrequent(nums, k);\n        Arrays.sort(res);\n        for (int i = 0; i < res.length; i++) System.out.print(res[i] + (i == res.length - 1 ? \"\" : \" \"));\n        System.out.println();\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        nums = [int(x) for x in data[1:n+1]]\n        k = int(data[n+1])\n        sol = Solution()\n        res = sol.topKFrequent(nums, k)\n        res.sort()\n        print(*(res))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const nums = input.slice(1, n + 1).map(Number);\n    const k = parseInt(input[n + 1], 10);\n    const res = topKFrequent(nums, k);\n    res.sort((a, b) => a - b);\n    console.log(res.join(' '));\n}"
    },
    "sampleTestCases": [
      {
        "input": "6\n1 1 1 2 2 3\n2",
        "expectedOutput": "1 2"
      },
      {
        "input": "1\n1\n1",
        "expectedOutput": "1"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "7\n4 4 4 2 2 1 3\n1",
        "expectedOutput": "4"
      },
      {
        "input": "5\n1 2 3 4 5\n3",
        "expectedOutput": "1 2 3"
      }
    ]
  },
  {
    "title": "Jump Game",
    "slug": "jump-game",
    "difficulty": "Medium",
    "tags": [
      "Array",
      "Dynamic Programming",
      "Greedy"
    ],
    "description": "# Jump Game\n\nYou are given an integer array `nums`. You are initially positioned at the array's first index, and each element in the array represents your maximum jump length at that position.\n\nReturn `true` if you can reach the last index, or `false` otherwise.\n",
    "constraints": [
      "1 <= nums.length <= 10^4",
      "0 <= nums[i] <= 10^5"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    bool canJump(vector<int>& nums) {\n        \n    }\n};",
      "java": "class Solution {\n    public boolean canJump(int[] nums) {\n        \n    }\n}",
      "python": "class Solution:\n    def canJump(self, nums: List[int]) -> bool:\n        pass",
      "javascript": "/**\n * @param {number[]} nums\n * @return {boolean}\n */\nvar canJump = function(nums) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    Solution sol;\n    cout << (sol.canJump(nums) ? \"true\" : \"false\") << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.println(sol.canJump(nums) ? \"true\" : \"false\");\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        nums = [int(x) for x in data[1:n+1]]\n        sol = Solution()\n        print(\"true\" if sol.canJump(nums) else \"false\")\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const nums = input.slice(1, n + 1).map(Number);\n    console.log(canJump(nums) ? \"true\" : \"false\");\n}"
    },
    "sampleTestCases": [
      {
        "input": "5\n2 3 1 1 4",
        "expectedOutput": "true"
      },
      {
        "input": "5\n3 2 1 0 4",
        "expectedOutput": "false"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n0",
        "expectedOutput": "true"
      },
      {
        "input": "2\n2 0",
        "expectedOutput": "true"
      },
      {
        "input": "4\n1 0 1 0",
        "expectedOutput": "false"
      }
    ]
  },
  {
    "title": "Coin Change",
    "slug": "coin-change",
    "difficulty": "Medium",
    "tags": [
      "Array",
      "Dynamic Programming",
      "Breadth-First Search"
    ],
    "description": "# Coin Change\n\nYou are given an integer array `coins` representing coins of different denominations and an integer `amount` representing a total amount of money.\n\nReturn the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return `-1`.\n",
    "constraints": [
      "1 <= coins.length <= 12",
      "1 <= coins[i] <= 2^31 - 1",
      "0 <= amount <= 10^4"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int coinChange(vector<int>& coins, int amount) {\n        \n    }\n};",
      "java": "class Solution {\n    public int coinChange(int[] coins, int amount) {\n        \n    }\n}",
      "python": "class Solution:\n    def coinChange(self, coins: List[int], amount: int) -> int:\n        pass",
      "javascript": "/**\n * @param {number[]} coins\n * @param {number} amount\n * @return {number}\n */\nvar coinChange = function(coins, amount) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> coins(n);\n    for (int i = 0; i < n; i++) cin >> coins[i];\n    int amount;\n    cin >> amount;\n    Solution sol;\n    cout << sol.coinChange(coins, amount) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] coins = new int[n];\n        for (int i = 0; i < n; i++) coins[i] = sc.nextInt();\n        int amount = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.println(sol.coinChange(coins, amount));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        coins = [int(x) for x in data[1:n+1]]\n        amount = int(data[n+1])\n        sol = Solution()\n        print(sol.coinChange(coins, amount))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const coins = input.slice(1, n + 1).map(Number);\n    const amount = parseInt(input[n + 1], 10);\n    console.log(coinChange(coins, amount));\n}"
    },
    "sampleTestCases": [
      {
        "input": "3\n1 2 5\n11",
        "expectedOutput": "3"
      },
      {
        "input": "1\n2\n3",
        "expectedOutput": "-1"
      },
      {
        "input": "1\n1\n0",
        "expectedOutput": "0"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "3\n1 5 10\n18",
        "expectedOutput": "5"
      },
      {
        "input": "2\n2 5\n1",
        "expectedOutput": "-1"
      }
    ]
  },
  {
    "title": "House Robber",
    "slug": "house-robber",
    "difficulty": "Medium",
    "tags": [
      "Array",
      "Dynamic Programming"
    ],
    "description": "# House Robber\n\nYou are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed, the only constraint stopping you from robbing each of them is that adjacent houses have security systems connected and it will automatically contact the police if two adjacent houses were broken into on the same night.\n\nGiven an integer array `nums` representing the amount of money of each house, return the maximum amount of money you can rob tonight without alerting the police.\n",
    "constraints": [
      "1 <= nums.length <= 100",
      "0 <= nums[i] <= 400"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int rob(vector<int>& nums) {\n        \n    }\n};",
      "java": "class Solution {\n    public int rob(int[] nums) {\n        \n    }\n}",
      "python": "class Solution:\n    def rob(self, nums: List[int]) -> int:\n        pass",
      "javascript": "/**\n * @param {number[]} nums\n * @return {number}\n */\nvar rob = function(nums) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    Solution sol;\n    cout << sol.rob(nums) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.println(sol.rob(nums));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        nums = [int(x) for x in data[1:n+1]]\n        sol = Solution()\n        print(sol.rob(nums))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const nums = input.slice(1, n + 1).map(Number);\n    console.log(rob(nums));\n}"
    },
    "sampleTestCases": [
      {
        "input": "4\n1 2 3 1",
        "expectedOutput": "4"
      },
      {
        "input": "5\n2 7 9 3 1",
        "expectedOutput": "12"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n5",
        "expectedOutput": "5"
      },
      {
        "input": "2\n1 2",
        "expectedOutput": "2"
      },
      {
        "input": "3\n2 1 1",
        "expectedOutput": "3"
      }
    ]
  },
  {
    "title": "Longest Increasing Subsequence",
    "slug": "longest-increasing-subsequence",
    "difficulty": "Medium",
    "tags": [
      "Array",
      "Binary Search",
      "Dynamic Programming"
    ],
    "description": "# Longest Increasing Subsequence\n\nGiven an integer array `nums`, return the length of the longest strictly increasing subsequence.\n",
    "constraints": [
      "1 <= nums.length <= 2500",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int lengthOfLIS(vector<int>& nums) {\n        \n    }\n};",
      "java": "class Solution {\n    public int lengthOfLIS(int[] nums) {\n        \n    }\n}",
      "python": "class Solution:\n    def lengthOfLIS(self, nums: List[int]) -> int:\n        pass",
      "javascript": "/**\n * @param {number[]} nums\n * @return {number}\n */\nvar lengthOfLIS = function(nums) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    Solution sol;\n    cout << sol.lengthOfLIS(nums) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.println(sol.lengthOfLIS(nums));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        nums = [int(x) for x in data[1:n+1]]\n        sol = Solution()\n        print(sol.lengthOfLIS(nums))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const nums = input.slice(1, n + 1).map(Number);\n    console.log(lengthOfLIS(nums));\n}"
    },
    "sampleTestCases": [
      {
        "input": "8\n10 9 2 5 3 7 101 18",
        "expectedOutput": "4"
      },
      {
        "input": "6\n0 1 0 3 2 3",
        "expectedOutput": "4"
      },
      {
        "input": "7\n7 7 7 7 7 7 7",
        "expectedOutput": "1"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n42",
        "expectedOutput": "1"
      },
      {
        "input": "4\n1 3 6 7",
        "expectedOutput": "4"
      }
    ]
  },
  {
    "title": "Container With Most Water",
    "slug": "container-with-most-water",
    "difficulty": "Medium",
    "tags": [
      "Array",
      "Two Pointers",
      "Greedy"
    ],
    "description": "# Container With Most Water\n\nYou are given an integer array `height` of length `n`. There are `n` vertical lines drawn such that the two endpoints of the `i-th` line are `(i, 0)` and `(i, height[i])`.\n\nFind two lines that together with the x-axis form a container, such that the container contains the most water. Return the maximum amount of water a container can store.\n",
    "constraints": [
      "n == height.length",
      "2 <= n <= 10^5",
      "0 <= height[i] <= 10^4"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int maxArea(vector<int>& height) {\n        \n    }\n};",
      "java": "class Solution {\n    public int maxArea(int[] height) {\n        \n    }\n}",
      "python": "class Solution:\n    def maxArea(self, height: List[int]) -> int:\n        pass",
      "javascript": "/**\n * @param {number[]} height\n * @return {number}\n */\nvar maxArea = function(height) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> height(n);\n    for (int i = 0; i < n; i++) cin >> height[i];\n    Solution sol;\n    cout << sol.maxArea(height) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] height = new int[n];\n        for (int i = 0; i < n; i++) height[i] = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.println(sol.maxArea(height));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        height = [int(x) for x in data[1:n+1]]\n        sol = Solution()\n        print(sol.maxArea(height))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const height = input.slice(1, n + 1).map(Number);\n    console.log(maxArea(height));\n}"
    },
    "sampleTestCases": [
      {
        "input": "9\n1 8 6 2 5 4 8 3 7",
        "expectedOutput": "49"
      },
      {
        "input": "2\n1 1",
        "expectedOutput": "1"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "5\n4 3 2 1 4",
        "expectedOutput": "16"
      },
      {
        "input": "3\n1 2 1",
        "expectedOutput": "2"
      }
    ]
  },
  {
    "title": "Product of Array Except Self",
    "slug": "product-of-array-except-self",
    "difficulty": "Medium",
    "tags": [
      "Array",
      "Prefix Sum"
    ],
    "description": "# Product of Array Except Self\n\nGiven an integer array `nums`, return an array `answer` such that `answer[i]` is equal to the product of all the elements of `nums` except `nums[i]`.\n\nYou must write an algorithm that runs in `O(n)` time and without using the division operation.\n",
    "constraints": [
      "2 <= nums.length <= 10^5",
      "-30 <= nums[i] <= 30"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    vector<int> productExceptSelf(vector<int>& nums) {\n        \n    }\n};",
      "java": "class Solution {\n    public int[] productExceptSelf(int[] nums) {\n        \n    }\n}",
      "python": "class Solution:\n    def productExceptSelf(self, nums: List[int]) -> List[int]:\n        pass",
      "javascript": "/**\n * @param {number[]} nums\n * @return {number[]}\n */\nvar productExceptSelf = function(nums) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    Solution sol;\n    vector<int> res = sol.productExceptSelf(nums);\n    for (int i = 0; i < (int)res.size(); i++) cout << res[i] << (i == (int)res.size() - 1 ? \"\" : \" \");\n    cout << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        Solution sol = new Solution();\n        int[] res = sol.productExceptSelf(nums);\n        for (int i = 0; i < res.length; i++) System.out.print(res[i] + (i == res.length - 1 ? \"\" : \" \"));\n        System.out.println();\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        nums = [int(x) for x in data[1:n+1]]\n        sol = Solution()\n        print(*(sol.productExceptSelf(nums)))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const nums = input.slice(1, n + 1).map(Number);\n    console.log(productExceptSelf(nums).join(' '));\n}"
    },
    "sampleTestCases": [
      {
        "input": "4\n1 2 3 4",
        "expectedOutput": "24 12 8 6"
      },
      {
        "input": "5\n-1 1 0 -3 3",
        "expectedOutput": "0 0 9 0 0"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "2\n3 4",
        "expectedOutput": "4 3"
      },
      {
        "input": "3\n0 0 2",
        "expectedOutput": "0 0 0"
      }
    ]
  },
  {
    "title": "Daily Temperatures",
    "slug": "daily-temperatures",
    "difficulty": "Medium",
    "tags": [
      "Array",
      "Stack",
      "Monotonic Stack"
    ],
    "description": "# Daily Temperatures\n\nGiven an array of integers `temperatures` representing daily temperatures, return an array `answer` such that `answer[i]` is the number of days you have to wait after the `i-th` day to get a warmer temperature. If there is no future day for which this is possible, keep `answer[i] == 0` instead.\n",
    "constraints": [
      "1 <= temperatures.length <= 10^5",
      "30 <= temperatures[i] <= 100"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    vector<int> dailyTemperatures(vector<int>& temperatures) {\n        \n    }\n};",
      "java": "class Solution {\n    public int[] dailyTemperatures(int[] temperatures) {\n        \n    }\n}",
      "python": "class Solution:\n    def dailyTemperatures(self, temperatures: List[int]) -> List[int]:\n        pass",
      "javascript": "/**\n * @param {number[]} temperatures\n * @return {number[]}\n */\nvar dailyTemperatures = function(temperatures) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> temps(n);\n    for (int i = 0; i < n; i++) cin >> temps[i];\n    Solution sol;\n    vector<int> res = sol.dailyTemperatures(temps);\n    for (int i = 0; i < (int)res.size(); i++) cout << res[i] << (i == (int)res.size() - 1 ? \"\" : \" \");\n    cout << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] temps = new int[n];\n        for (int i = 0; i < n; i++) temps[i] = sc.nextInt();\n        Solution sol = new Solution();\n        int[] res = sol.dailyTemperatures(temps);\n        for (int i = 0; i < res.length; i++) System.out.print(res[i] + (i == res.length - 1 ? \"\" : \" \"));\n        System.out.println();\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        temps = [int(x) for x in data[1:n+1]]\n        sol = Solution()\n        print(*(sol.dailyTemperatures(temps)))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const temps = input.slice(1, n + 1).map(Number);\n    console.log(dailyTemperatures(temps).join(' '));\n}"
    },
    "sampleTestCases": [
      {
        "input": "8\n73 74 75 71 69 72 76 73",
        "expectedOutput": "1 1 4 2 1 1 0 0"
      },
      {
        "input": "4\n30 40 50 60",
        "expectedOutput": "1 1 1 0"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "3\n30 60 90",
        "expectedOutput": "1 1 0"
      },
      {
        "input": "1\n50",
        "expectedOutput": "0"
      }
    ]
  },
  {
    "title": "Kth Largest Element in an Array",
    "slug": "kth-largest-element-in-an-array",
    "difficulty": "Medium",
    "tags": [
      "Array",
      "Divide and Conquer",
      "Sorting",
      "Heap",
      "Quickselect"
    ],
    "description": "# Kth Largest Element in an Array\n\nGiven an integer array `nums` and an integer `k`, return the `k-th` largest element in the array.\n\nNote that it is the `k-th` largest element in the sorted order, not the `k-th` distinct element.\n",
    "constraints": [
      "1 <= k <= nums.length <= 10^5",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int findKthLargest(vector<int>& nums, int k) {\n        \n    }\n};",
      "java": "class Solution {\n    public int findKthLargest(int[] nums, int k) {\n        \n    }\n}",
      "python": "class Solution:\n    def findKthLargest(self, nums: List[int], k: int) -> int:\n        pass",
      "javascript": "/**\n * @param {number[]} nums\n * @param {number} k\n * @return {number}\n */\nvar findKthLargest = function(nums, k) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    int k;\n    cin >> k;\n    Solution sol;\n    cout << sol.findKthLargest(nums, k) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int k = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.println(sol.findKthLargest(nums, k));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        nums = [int(x) for x in data[1:n+1]]\n        k = int(data[n+1])\n        sol = Solution()\n        print(sol.findKthLargest(nums, k))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const nums = input.slice(1, n + 1).map(Number);\n    const k = parseInt(input[n + 1], 10);\n    console.log(findKthLargest(nums, k));\n}"
    },
    "sampleTestCases": [
      {
        "input": "6\n3 2 1 5 6 4\n2",
        "expectedOutput": "5"
      },
      {
        "input": "9\n3 2 3 1 2 4 5 5 6\n4",
        "expectedOutput": "4"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n1\n1",
        "expectedOutput": "1"
      },
      {
        "input": "2\n2 1\n1",
        "expectedOutput": "2"
      },
      {
        "input": "5\n-1 -2 -3 -4 -5\n2",
        "expectedOutput": "-2"
      }
    ]
  },
  {
    "title": "Jump Game II",
    "slug": "jump-game-ii",
    "difficulty": "Medium",
    "tags": [
      "Array",
      "Dynamic Programming",
      "Greedy"
    ],
    "description": "# Jump Game II\n\nYou are given a 0-indexed array of integers `nums` of length `n`. You are initially positioned at `nums[0]`. Return the minimum number of jumps to reach `nums[n - 1]`.\n",
    "constraints": [
      "1 <= nums.length <= 10^4",
      "0 <= nums[i] <= 1000"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int jump(vector<int>& nums) {\n        \n    }\n};",
      "java": "class Solution {\n    public int jump(int[] nums) {\n        \n    }\n}",
      "python": "class Solution:\n    def jump(self, nums: List[int]) -> int:\n        pass",
      "javascript": "/**\n * @param {number[]} nums\n * @return {number}\n */\nvar jump = function(nums) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    Solution sol;\n    cout << sol.jump(nums) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.println(sol.jump(nums));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        nums = [int(x) for x in data[1:n+1]]\n        sol = Solution()\n        print(sol.jump(nums))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const nums = input.slice(1, n + 1).map(Number);\n    console.log(jump(nums));\n}"
    },
    "sampleTestCases": [
      {
        "input": "5\n2 3 1 1 4",
        "expectedOutput": "2"
      },
      {
        "input": "5\n2 3 0 1 4",
        "expectedOutput": "2"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n0",
        "expectedOutput": "0"
      },
      {
        "input": "2\n1 2",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "title": "String to Integer (atoi)",
    "slug": "string-to-integer-atoi",
    "difficulty": "Medium",
    "tags": [
      "String"
    ],
    "description": "# String to Integer (atoi)\n\nImplement the `myAtoi(string s)` function, which converts a string to a 32-bit signed integer (similar to C/C++'s `atoi` function).\n",
    "constraints": [
      "0 <= s.length <= 200"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int myAtoi(string s) {\n        \n    }\n};",
      "java": "class Solution {\n    public int myAtoi(String s) {\n        \n    }\n}",
      "python": "class Solution:\n    def myAtoi(self, s: str) -> int:\n        pass",
      "javascript": "/**\n * @param {string} s\n * @return {number}\n */\nvar myAtoi = function(s) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    string s;\n    if (!getline(cin, s)) return 0;\n    Solution sol;\n    cout << sol.myAtoi(s) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextLine()) return;\n        String s = sc.nextLine();\n        Solution sol = new Solution();\n        System.out.println(sol.myAtoi(s));\n    }\n}",
      "python": "import sys\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    s = sys.stdin.read().rstrip('\\r\\n')\n    sol = Solution()\n    print(sol.myAtoi(s))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst s = fs.readFileSync(0, 'utf-8').replace(/[\\r\\n]+$/, '');\nconsole.log(myAtoi(s));"
    },
    "sampleTestCases": [
      {
        "input": "42",
        "expectedOutput": "42"
      },
      {
        "input": "   -042",
        "expectedOutput": "-42"
      },
      {
        "input": "1337c0d3",
        "expectedOutput": "1337"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "0-1",
        "expectedOutput": "0"
      },
      {
        "input": "words and 987",
        "expectedOutput": "0"
      },
      {
        "input": "-91283472332",
        "expectedOutput": "-2147483648"
      }
    ]
  },
  {
    "title": "Longest Palindromic Substring",
    "slug": "longest-palindromic-substring",
    "difficulty": "Medium",
    "tags": [
      "Two Pointers",
      "String",
      "Dynamic Programming"
    ],
    "description": "# Longest Palindromic Substring\n\nGiven a string `s`, return the longest palindromic substring in `s`.\n",
    "constraints": [
      "1 <= s.length <= 1000",
      "s consist of only digits and English letters."
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    string longestPalindrome(string s) {\n        \n    }\n};",
      "java": "class Solution {\n    public String longestPalindrome(String s) {\n        \n    }\n}",
      "python": "class Solution:\n    def longestPalindrome(self, s: str) -> str:\n        pass",
      "javascript": "/**\n * @param {string} s\n * @return {string}\n */\nvar longestPalindrome = function(s) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    string s;\n    if (!(cin >> s)) return 0;\n    Solution sol;\n    cout << sol.longestPalindrome(s) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNext()) return;\n        String s = sc.next();\n        Solution sol = new Solution();\n        System.out.println(sol.longestPalindrome(s));\n    }\n}",
      "python": "import sys\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        sol = Solution()\n        print(sol.longestPalindrome(data[0]))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    console.log(longestPalindrome(input[0]));\n}"
    },
    "sampleTestCases": [
      {
        "input": "babad",
        "expectedOutput": "bab"
      },
      {
        "input": "cbbd",
        "expectedOutput": "bb"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "a",
        "expectedOutput": "a"
      },
      {
        "input": "racecar",
        "expectedOutput": "racecar"
      }
    ]
  },
  {
    "title": "Permutation in String",
    "slug": "permutation-in-string",
    "difficulty": "Medium",
    "tags": [
      "Hash Table",
      "Two Pointers",
      "String",
      "Sliding Window"
    ],
    "description": "# Permutation in String\n\nGiven two strings `s1` and `s2`, return `true` if `s2` contains a permutation of `s1`, or `false` otherwise.\n",
    "constraints": [
      "1 <= s1.length, s2.length <= 10^4"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    bool checkInclusion(string s1, string s2) {\n        \n    }\n};",
      "java": "class Solution {\n    public boolean checkInclusion(String s1, String s2) {\n        \n    }\n}",
      "python": "class Solution:\n    def checkInclusion(self, s1: str, s2: str) -> bool:\n        pass",
      "javascript": "/**\n * @param {string} s1\n * @param {string} s2\n * @return {boolean}\n */\nvar checkInclusion = function(s1, s2) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    string s1, s2;\n    if (!(cin >> s1 >> s2)) return 0;\n    Solution sol;\n    cout << (sol.checkInclusion(s1, s2) ? \"true\" : \"false\") << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNext()) return;\n        String s1 = sc.next();\n        String s2 = sc.next();\n        Solution sol = new Solution();\n        System.out.println(sol.checkInclusion(s1, s2) ? \"true\" : \"false\");\n    }\n}",
      "python": "import sys\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if len(data) >= 2:\n        sol = Solution()\n        print(\"true\" if sol.checkInclusion(data[0], data[1]) else \"false\")\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length >= 2) {\n    console.log(checkInclusion(input[0], input[1]) ? \"true\" : \"false\");\n}"
    },
    "sampleTestCases": [
      {
        "input": "ab eidbaooo",
        "expectedOutput": "true"
      },
      {
        "input": "ab eidboaoo",
        "expectedOutput": "false"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "a a",
        "expectedOutput": "true"
      },
      {
        "input": "adc dcda",
        "expectedOutput": "true"
      }
    ]
  }
];

module.exports = { mediumProblems };
