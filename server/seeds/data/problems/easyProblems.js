// 25+ Curated Easy Problems (Clean LeetCode function signatures & drivers)
const easyProblems = [
  {
    "title": "Largest Element in an Array",
    "slug": "largest-element-in-an-array",
    "difficulty": "Easy",
    "tags": [
      "Array"
    ],
    "description": "# Largest Element in an Array\n\nGiven an array of integers `nums`, find and return the **largest element** in the array.\n\n### Examples\n**Example 1:**\n```\nInput: nums = [1, 8, 7, 56, 90]\nOutput: 90\n```\n\n**Example 2:**\n```\nInput: nums = [5, 5, 5, 5]\nOutput: 5\n```\n\n### Constraints\n- `1 <= nums.length <= 10^5`\n- `-10^9 <= nums[i] <= 10^9`\n",
    "constraints": [
      "1 <= nums.length <= 10^5",
      "-10^9 <= nums[i] <= 10^9"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int largest(vector<int>& nums) {\n        \n    }\n};",
      "java": "class Solution {\n    public int largest(int[] nums) {\n        \n    }\n}",
      "python": "class Solution:\n    def largest(self, nums: List[int]) -> int:\n        pass",
      "javascript": "/**\n * @param {number[]} nums\n * @return {number}\n */\nvar largest = function(nums) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(NULL);\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    Solution sol;\n    cout << sol.largest(nums) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\nimport java.io.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        String line = br.readLine();\n        if (line == null) return;\n        int n = Integer.parseInt(line.trim());\n        StringTokenizer st = new StringTokenizer(br.readLine());\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = Integer.parseInt(st.nextToken());\n        Solution sol = new Solution();\n        System.out.println(sol.largest(nums));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        nums = [int(x) for x in data[1:n+1]]\n        sol = Solution()\n        print(sol.largest(nums))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const nums = input.slice(1, n + 1).map(Number);\n    console.log(largest(nums));\n}"
    },
    "sampleTestCases": [
      {
        "input": "5\n1 8 7 56 90",
        "expectedOutput": "90"
      },
      {
        "input": "4\n5 5 5 5",
        "expectedOutput": "5"
      },
      {
        "input": "3\n-10 -5 -2",
        "expectedOutput": "-2"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n42",
        "expectedOutput": "42"
      },
      {
        "input": "6\n10 20 50 30 40 50",
        "expectedOutput": "50"
      },
      {
        "input": "5\n-100 -200 -300 -400 -50",
        "expectedOutput": "-50"
      },
      {
        "input": "7\n3 2 1 5 6 4 9",
        "expectedOutput": "9"
      }
    ]
  },
  {
    "title": "Second Largest Element in an Array",
    "slug": "second-largest-element-in-an-array",
    "difficulty": "Easy",
    "tags": [
      "Array"
    ],
    "description": "# Second Largest Element in an Array\n\nGiven an array of integers `nums`, return the **second largest distinct element** in the array. If no second largest distinct element exists, return `-1`.\n\n### Examples\n**Example 1:**\n```\nInput: nums = [12, 35, 1, 10, 34, 1]\nOutput: 34\nExplanation: The largest is 35 and the second largest distinct is 34.\n```\n\n**Example 2:**\n```\nInput: nums = [10, 10, 10]\nOutput: -1\nExplanation: All elements are equal, so no distinct second largest exists.\n```\n\n### Constraints\n- `2 <= nums.length <= 10^5`\n- `1 <= nums[i] <= 10^9`\n",
    "constraints": [
      "2 <= nums.length <= 10^5",
      "1 <= nums[i] <= 10^9"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int print2largest(vector<int>& nums) {\n        \n    }\n};",
      "java": "class Solution {\n    public int print2largest(int[] nums) {\n        \n    }\n}",
      "python": "class Solution:\n    def print2largest(self, nums: List[int]) -> int:\n        pass",
      "javascript": "/**\n * @param {number[]} nums\n * @return {number}\n */\nvar print2largest = function(nums) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(NULL);\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    Solution sol;\n    cout << sol.print2largest(nums) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\nimport java.io.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        String line = br.readLine();\n        if (line == null) return;\n        int n = Integer.parseInt(line.trim());\n        StringTokenizer st = new StringTokenizer(br.readLine());\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = Integer.parseInt(st.nextToken());\n        Solution sol = new Solution();\n        System.out.println(sol.print2largest(nums));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        nums = [int(x) for x in data[1:n+1]]\n        sol = Solution()\n        print(sol.print2largest(nums))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const nums = input.slice(1, n + 1).map(Number);\n    console.log(print2largest(nums));\n}"
    },
    "sampleTestCases": [
      {
        "input": "6\n12 35 1 10 34 1",
        "expectedOutput": "34"
      },
      {
        "input": "3\n10 10 10",
        "expectedOutput": "-1"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "2\n1 2",
        "expectedOutput": "1"
      },
      {
        "input": "4\n100 200 300 400",
        "expectedOutput": "300"
      },
      {
        "input": "5\n7 7 2 7 1",
        "expectedOutput": "2"
      },
      {
        "input": "5\n10 5 10 2 8",
        "expectedOutput": "8"
      }
    ]
  },
  {
    "title": "Check if Array Is Sorted and Rotated",
    "slug": "check-if-array-is-sorted-and-rotated",
    "difficulty": "Easy",
    "tags": [
      "Array"
    ],
    "description": "# Check if Array Is Sorted and Rotated\n\nGiven an array `nums`, return `true` if the array was originally sorted in non-decreasing order, then rotated some number of positions (including zero). Otherwise, return `false`.\n\n### Examples\n**Example 1:**\n```\nInput: nums = [3,4,5,1,2]\nOutput: true\n```\n\n**Example 2:**\n```\nInput: nums = [2,1,3,4]\nOutput: false\n```\n",
    "constraints": [
      "1 <= nums.length <= 100",
      "1 <= nums[i] <= 100"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    bool check(vector<int>& nums) {\n        \n    }\n};",
      "java": "class Solution {\n    public boolean check(int[] nums) {\n        \n    }\n}",
      "python": "class Solution:\n    def check(self, nums: List[int]) -> bool:\n        pass",
      "javascript": "/**\n * @param {number[]} nums\n * @return {boolean}\n */\nvar check = function(nums) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(NULL);\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    Solution sol;\n    cout << (sol.check(nums) ? \"true\" : \"false\") << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\nimport java.io.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        String line = br.readLine();\n        if (line == null) return;\n        int n = Integer.parseInt(line.trim());\n        StringTokenizer st = new StringTokenizer(br.readLine());\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = Integer.parseInt(st.nextToken());\n        Solution sol = new Solution();\n        System.out.println(sol.check(nums) ? \"true\" : \"false\");\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        nums = [int(x) for x in data[1:n+1]]\n        sol = Solution()\n        print(\"true\" if sol.check(nums) else \"false\")\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const nums = input.slice(1, n + 1).map(Number);\n    console.log(check(nums) ? \"true\" : \"false\");\n}"
    },
    "sampleTestCases": [
      {
        "input": "5\n3 4 5 1 2",
        "expectedOutput": "true"
      },
      {
        "input": "4\n2 1 3 4",
        "expectedOutput": "false"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "3\n1 2 3",
        "expectedOutput": "true"
      },
      {
        "input": "1\n1",
        "expectedOutput": "true"
      },
      {
        "input": "4\n1 1 1 1",
        "expectedOutput": "true"
      }
    ]
  },
  {
    "title": "Search Insert Position",
    "slug": "search-insert-position",
    "difficulty": "Easy",
    "tags": [
      "Array",
      "Binary Search"
    ],
    "description": "# Search Insert Position\n\nGiven a sorted array of distinct integers and a target value, return the index if the target is found. If not, return the index where it would be if it were inserted in order.\n\n### Examples\n**Example 1:**\n```\nInput: nums = [1,3,5,6], target = 5\nOutput: 2\n```\n\n**Example 2:**\n```\nInput: nums = [1,3,5,6], target = 2\nOutput: 1\n```\n",
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i], target <= 10^4"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int searchInsert(vector<int>& nums, int target) {\n        \n    }\n};",
      "java": "class Solution {\n    public int searchInsert(int[] nums, int target) {\n        \n    }\n}",
      "python": "class Solution:\n    def searchInsert(self, nums: List[int], target: int) -> int:\n        pass",
      "javascript": "/**\n * @param {number[]} nums\n * @param {number} target\n * @return {number}\n */\nvar searchInsert = function(nums, target) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(NULL);\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    int target;\n    cin >> target;\n    Solution sol;\n    cout << sol.searchInsert(nums, target) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\nimport java.io.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        String line = br.readLine();\n        if (line == null) return;\n        int n = Integer.parseInt(line.trim());\n        StringTokenizer st = new StringTokenizer(br.readLine());\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = Integer.parseInt(st.nextToken());\n        int target = Integer.parseInt(br.readLine().trim());\n        Solution sol = new Solution();\n        System.out.println(sol.searchInsert(nums, target));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        nums = [int(x) for x in data[1:n+1]]\n        target = int(data[n+1])\n        sol = Solution()\n        print(sol.searchInsert(nums, target))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const nums = input.slice(1, n + 1).map(Number);\n    const target = parseInt(input[n + 1], 10);\n    console.log(searchInsert(nums, target));\n}"
    },
    "sampleTestCases": [
      {
        "input": "4\n1 3 5 6\n5",
        "expectedOutput": "2"
      },
      {
        "input": "4\n1 3 5 6\n2",
        "expectedOutput": "1"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "4\n1 3 5 6\n7",
        "expectedOutput": "4"
      },
      {
        "input": "4\n1 3 5 6\n0",
        "expectedOutput": "0"
      },
      {
        "input": "1\n1\n0",
        "expectedOutput": "0"
      }
    ]
  },
  {
    "title": "Sqrt(x)",
    "slug": "sqrtx",
    "difficulty": "Easy",
    "tags": [
      "Math",
      "Binary Search"
    ],
    "description": "# Sqrt(x)\n\nGiven a non-negative integer `x`, return the **square root of `x`** rounded down to the nearest integer.\n\n### Examples\n**Example 1:**\n```\nInput: x = 4\nOutput: 2\n```\n\n**Example 2:**\n```\nInput: x = 8\nOutput: 2\n```\n",
    "constraints": [
      "0 <= x <= 2^31 - 1"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int mySqrt(int x) {\n        \n    }\n};",
      "java": "class Solution {\n    public int mySqrt(int x) {\n        \n    }\n}",
      "python": "class Solution:\n    def mySqrt(self, x: int) -> int:\n        pass",
      "javascript": "/**\n * @param {number} x\n * @return {number}\n */\nvar mySqrt = function(x) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(NULL);\n    long long x;\n    if (!(cin >> x)) return 0;\n    Solution sol;\n    cout << sol.mySqrt((int)x) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\nimport java.io.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int x = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.println(sol.mySqrt(x));\n    }\n}",
      "python": "import sys\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        x = int(data[0])\n        sol = Solution()\n        print(sol.mySqrt(x))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const x = parseInt(input[0], 10);\n    console.log(mySqrt(x));\n}"
    },
    "sampleTestCases": [
      {
        "input": "4",
        "expectedOutput": "2"
      },
      {
        "input": "8",
        "expectedOutput": "2"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "0",
        "expectedOutput": "0"
      },
      {
        "input": "1",
        "expectedOutput": "1"
      },
      {
        "input": "16",
        "expectedOutput": "4"
      },
      {
        "input": "25",
        "expectedOutput": "5"
      }
    ]
  },
  {
    "title": "Binary Search",
    "slug": "binary-search",
    "difficulty": "Easy",
    "tags": [
      "Array",
      "Binary Search"
    ],
    "description": "# Binary Search\n\nGiven a sorted array of integers `nums`, write a function to search `target` in `nums`. If found, return its index. Otherwise, return `-1`.\n",
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 < nums[i], target < 10^4"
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
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(NULL);\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    int target;\n    cin >> target;\n    Solution sol;\n    cout << sol.search(nums, target) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\nimport java.io.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        String line = br.readLine();\n        if (line == null) return;\n        int n = Integer.parseInt(line.trim());\n        StringTokenizer st = new StringTokenizer(br.readLine());\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = Integer.parseInt(st.nextToken());\n        int target = Integer.parseInt(br.readLine().trim());\n        Solution sol = new Solution();\n        System.out.println(sol.search(nums, target));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        nums = [int(x) for x in data[1:n+1]]\n        target = int(data[n+1])\n        sol = Solution()\n        print(sol.search(nums, target))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const nums = input.slice(1, n + 1).map(Number);\n    const target = parseInt(input[n + 1], 10);\n    console.log(search(nums, target));\n}"
    },
    "sampleTestCases": [
      {
        "input": "6\n-1 0 3 5 9 12\n9",
        "expectedOutput": "4"
      },
      {
        "input": "6\n-1 0 3 5 9 12\n2",
        "expectedOutput": "-1"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n5\n5",
        "expectedOutput": "0"
      },
      {
        "input": "2\n2 5\n5",
        "expectedOutput": "1"
      },
      {
        "input": "1\n5\n0",
        "expectedOutput": "-1"
      }
    ]
  },
  {
    "title": "Valid Anagram",
    "slug": "valid-anagram",
    "difficulty": "Easy",
    "tags": [
      "Hash Table",
      "String"
    ],
    "description": "# Valid Anagram\n\nGiven two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise.\n",
    "constraints": [
      "1 <= s.length, t.length <= 5 * 10^4"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    bool isAnagram(string s, string t) {\n        \n    }\n};",
      "java": "class Solution {\n    public boolean isAnagram(String s, String t) {\n        \n    }\n}",
      "python": "class Solution:\n    def isAnagram(self, s: str, t: str) -> bool:\n        pass",
      "javascript": "/**\n * @param {string} s\n * @param {string} t\n * @return {boolean}\n */\nvar isAnagram = function(s, t) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(NULL);\n    string s, t;\n    if (!(cin >> s >> t)) return 0;\n    Solution sol;\n    cout << (sol.isAnagram(s, t) ? \"true\" : \"false\") << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNext()) return;\n        String s = sc.next();\n        String t = sc.next();\n        Solution sol = new Solution();\n        System.out.println(sol.isAnagram(s, t) ? \"true\" : \"false\");\n    }\n}",
      "python": "import sys\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if len(data) >= 2:\n        s, t = data[0], data[1]\n        sol = Solution()\n        print(\"true\" if sol.isAnagram(s, t) else \"false\")\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length >= 2) {\n    console.log(isAnagram(input[0], input[1]) ? \"true\" : \"false\");\n}"
    },
    "sampleTestCases": [
      {
        "input": "anagram nagaram",
        "expectedOutput": "true"
      },
      {
        "input": "rat car",
        "expectedOutput": "false"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "a a",
        "expectedOutput": "true"
      },
      {
        "input": "ab a",
        "expectedOutput": "false"
      },
      {
        "input": "listen silent",
        "expectedOutput": "true"
      }
    ]
  },
  {
    "title": "Reverse String",
    "slug": "reverse-string",
    "difficulty": "Easy",
    "tags": [
      "Two Pointers",
      "String"
    ],
    "description": "# Reverse String\n\nWrite a function that reverses a string given as an array of characters in-place.\n",
    "constraints": [
      "1 <= s.length <= 10^5"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    void reverseString(vector<char>& s) {\n        \n    }\n};",
      "java": "class Solution {\n    public void reverseString(char[] s) {\n        \n    }\n}",
      "python": "class Solution:\n    def reverseString(self, s: List[str]) -> None:\n        pass",
      "javascript": "/**\n * @param {character[]} s\n * @return {void} Do not return anything, modify s in-place instead.\n */\nvar reverseString = function(s) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(NULL);\n    string str;\n    if (!(cin >> str)) return 0;\n    vector<char> s(str.begin(), str.end());\n    Solution sol;\n    sol.reverseString(s);\n    for (char c : s) cout << c;\n    cout << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNext()) return;\n        char[] s = sc.next().toCharArray();\n        Solution sol = new Solution();\n        sol.reverseString(s);\n        System.out.println(new String(s));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        s = list(data[0])\n        sol = Solution()\n        sol.reverseString(s)\n        print(\"\".join(s))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const s = input[0].split('');\n    reverseString(s);\n    console.log(s.join(''));\n}"
    },
    "sampleTestCases": [
      {
        "input": "hello",
        "expectedOutput": "olleh"
      },
      {
        "input": "Hannah",
        "expectedOutput": "hannaH"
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
      },
      {
        "input": "abcde",
        "expectedOutput": "edcba"
      }
    ]
  },
  {
    "title": "Longest Common Prefix",
    "slug": "longest-common-prefix",
    "difficulty": "Easy",
    "tags": [
      "String"
    ],
    "description": "# Longest Common Prefix\n\nFind the longest common prefix string amongst an array of strings. If none, return `\"\"`.\n",
    "constraints": [
      "1 <= strs.length <= 200",
      "0 <= strs[i].length <= 200"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    string longestCommonPrefix(vector<string>& strs) {\n        \n    }\n};",
      "java": "class Solution {\n    public String longestCommonPrefix(String[] strs) {\n        \n    }\n}",
      "python": "class Solution:\n    def longestCommonPrefix(self, strs: List[str]) -> str:\n        pass",
      "javascript": "/**\n * @param {string[]} strs\n * @return {string}\n */\nvar longestCommonPrefix = function(strs) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(NULL);\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<string> strs(n);\n    for (int i = 0; i < n; i++) cin >> strs[i];\n    Solution sol;\n    string res = sol.longestCommonPrefix(strs);\n    cout << (res.empty() ? \"\\\"\\\"\" : res) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        String[] strs = new String[n];\n        for (int i = 0; i < n; i++) strs[i] = sc.next();\n        Solution sol = new Solution();\n        String res = sol.longestCommonPrefix(strs);\n        System.out.println(res.isEmpty() ? \"\\\"\\\"\" : res);\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        strs = data[1:n+1]\n        sol = Solution()\n        res = sol.longestCommonPrefix(strs)\n        print('\"\"' if res == \"\" else res)\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const strs = input.slice(1, n + 1);\n    const res = longestCommonPrefix(strs);\n    console.log(res === \"\" ? '\"\"' : res);\n}"
    },
    "sampleTestCases": [
      {
        "input": "3\nflower flow flight",
        "expectedOutput": "fl"
      },
      {
        "input": "3\ndog racecar car",
        "expectedOutput": "\"\""
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\nabc",
        "expectedOutput": "abc"
      },
      {
        "input": "2\nprefix pre",
        "expectedOutput": "pre"
      }
    ]
  },
  {
    "title": "Fibonacci Number",
    "slug": "fibonacci-number",
    "difficulty": "Easy",
    "tags": [
      "Math",
      "Dynamic Programming"
    ],
    "description": "# Fibonacci Number\n\nCalculate `F(n)` where F(0) = 0, F(1) = 1, and F(n) = F(n-1) + F(n-2).\n",
    "constraints": [
      "0 <= n <= 30"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int fib(int n) {\n        \n    }\n};",
      "java": "class Solution {\n    public int fib(int n) {\n        \n    }\n}",
      "python": "class Solution:\n    def fib(self, n: int) -> int:\n        pass",
      "javascript": "/**\n * @param {number} n\n * @return {number}\n */\nvar fib = function(n) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    Solution sol;\n    cout << sol.fib(n) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.println(sol.fib(n));\n    }\n}",
      "python": "import sys\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        sol = Solution()\n        print(sol.fib(n))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    console.log(fib(parseInt(input[0], 10)));\n}"
    },
    "sampleTestCases": [
      {
        "input": "2",
        "expectedOutput": "1"
      },
      {
        "input": "4",
        "expectedOutput": "3"
      },
      {
        "input": "3",
        "expectedOutput": "2"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "0",
        "expectedOutput": "0"
      },
      {
        "input": "1",
        "expectedOutput": "1"
      },
      {
        "input": "10",
        "expectedOutput": "55"
      }
    ]
  },
  {
    "title": "Power of Two",
    "slug": "power-of-two",
    "difficulty": "Easy",
    "tags": [
      "Bit Manipulation",
      "Math"
    ],
    "description": "# Power of Two\n\nGiven an integer `n`, return `true` if it is a power of two. Otherwise, return `false`.\n",
    "constraints": [
      "-2^31 <= n <= 2^31 - 1"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    bool isPowerOfTwo(int n) {\n        \n    }\n};",
      "java": "class Solution {\n    public boolean isPowerOfTwo(int n) {\n        \n    }\n}",
      "python": "class Solution:\n    def isPowerOfTwo(self, n: int) -> bool:\n        pass",
      "javascript": "/**\n * @param {number} n\n * @return {boolean}\n */\nvar isPowerOfTwo = function(n) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    long long n;\n    if (!(cin >> n)) return 0;\n    Solution sol;\n    cout << (sol.isPowerOfTwo((int)n) ? \"true\" : \"false\") << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextLong()) return;\n        long n = sc.nextLong();\n        Solution sol = new Solution();\n        System.out.println(sol.isPowerOfTwo((int)n) ? \"true\" : \"false\");\n    }\n}",
      "python": "import sys\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        sol = Solution()\n        print(\"true\" if sol.isPowerOfTwo(n) else \"false\")\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    console.log(isPowerOfTwo(parseInt(input[0], 10)) ? \"true\" : \"false\");\n}"
    },
    "sampleTestCases": [
      {
        "input": "1",
        "expectedOutput": "true"
      },
      {
        "input": "16",
        "expectedOutput": "true"
      },
      {
        "input": "3",
        "expectedOutput": "false"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "0",
        "expectedOutput": "false"
      },
      {
        "input": "-16",
        "expectedOutput": "false"
      },
      {
        "input": "1073741824",
        "expectedOutput": "true"
      }
    ]
  },
  {
    "title": "Number of 1 Bits",
    "slug": "number-of-1-bits",
    "difficulty": "Easy",
    "tags": [
      "Bit Manipulation"
    ],
    "description": "# Number of 1 Bits\n\nWrite a function that takes the binary representation of an integer and returns the number of `1` bits it has (also known as the **Hamming weight**).\n",
    "constraints": [
      "1 <= n <= 2^31 - 1"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int hammingWeight(int n) {\n        \n    }\n};",
      "java": "class Solution {\n    public int hammingWeight(int n) {\n        \n    }\n}",
      "python": "class Solution:\n    def hammingWeight(self, n: int) -> int:\n        pass",
      "javascript": "/**\n * @param {number} n\n * @return {number}\n */\nvar hammingWeight = function(n) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    Solution sol;\n    cout << sol.hammingWeight(n) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.println(sol.hammingWeight(n));\n    }\n}",
      "python": "import sys\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        sol = Solution()\n        print(sol.hammingWeight(n))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    console.log(hammingWeight(parseInt(input[0], 10)));\n}"
    },
    "sampleTestCases": [
      {
        "input": "11",
        "expectedOutput": "3"
      },
      {
        "input": "128",
        "expectedOutput": "1"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "2147483645",
        "expectedOutput": "30"
      },
      {
        "input": "1",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "title": "Single Number",
    "slug": "single-number",
    "difficulty": "Easy",
    "tags": [
      "Array",
      "Bit Manipulation"
    ],
    "description": "# Single Number\n\nGiven a non-empty array of integers `nums`, every element appears twice except for one. Find that single one.\n\nYou must implement a solution with a linear runtime complexity and use only constant extra space.\n",
    "constraints": [
      "1 <= nums.length <= 3 * 10^4",
      "-3 * 10^4 <= nums[i] <= 3 * 10^4"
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
        "input": "3\n2 2 1",
        "expectedOutput": "1"
      },
      {
        "input": "5\n4 1 2 1 2",
        "expectedOutput": "4"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n1",
        "expectedOutput": "1"
      },
      {
        "input": "7\n-1 -1 -2 -2 9 5 5",
        "expectedOutput": "9"
      }
    ]
  },
  {
    "title": "Maximum Average Subarray I",
    "slug": "maximum-average-subarray-i",
    "difficulty": "Easy",
    "tags": [
      "Array",
      "Sliding Window"
    ],
    "description": "# Maximum Average Subarray I\n\nYou are given an integer array `nums` consisting of `n` elements, and an integer `k`.\n\nFind a contiguous subarray whose length is equal to `k` that has the maximum average value and return this value.\n",
    "constraints": [
      "n == nums.length",
      "1 <= k <= n <= 10^5",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    double findMaxAverage(vector<int>& nums, int k) {\n        \n    }\n};",
      "java": "class Solution {\n    public double findMaxAverage(int[] nums, int k) {\n        \n    }\n}",
      "python": "class Solution:\n    def findMaxAverage(self, nums: List[int], k: int) -> float:\n        pass",
      "javascript": "/**\n * @param {number[]} nums\n * @param {number} k\n * @return {number}\n */\nvar findMaxAverage = function(nums, k) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\n#include <iomanip>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    int k;\n    cin >> k;\n    Solution sol;\n    cout << fixed << setprecision(5) << sol.findMaxAverage(nums, k) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int k = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.printf(Locale.US, \"%.5f\\n\", sol.findMaxAverage(nums, k));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        nums = [int(x) for x in data[1:n+1]]\n        k = int(data[n+1])\n        sol = Solution()\n        print(f\"{sol.findMaxAverage(nums, k):.5f}\")\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const nums = input.slice(1, n + 1).map(Number);\n    const k = parseInt(input[n + 1], 10);\n    console.log(findMaxAverage(nums, k).toFixed(5));\n}"
    },
    "sampleTestCases": [
      {
        "input": "6\n1 12 -5 -6 50 3\n4",
        "expectedOutput": "12.75000"
      },
      {
        "input": "1\n5\n1",
        "expectedOutput": "5.00000"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "4\n0 4 0 3\n1",
        "expectedOutput": "4.00000"
      },
      {
        "input": "3\n-1 -2 -3\n2",
        "expectedOutput": "-1.50000"
      }
    ]
  },
  {
    "title": "Best Time to Buy and Sell Stock",
    "slug": "best-time-to-buy-and-sell-stock",
    "difficulty": "Easy",
    "tags": [
      "Array",
      "Dynamic Programming"
    ],
    "description": "# Best Time to Buy and Sell Stock\n\nYou are given an array `prices` where `prices[i]` is the price of a given stock on the `i-th` day.\n\nReturn the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return `0`.\n",
    "constraints": [
      "1 <= prices.length <= 10^5",
      "0 <= prices[i] <= 10^4"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int maxProfit(vector<int>& prices) {\n        \n    }\n};",
      "java": "class Solution {\n    public int maxProfit(int[] prices) {\n        \n    }\n}",
      "python": "class Solution:\n    def maxProfit(self, prices: List[int]) -> int:\n        pass",
      "javascript": "/**\n * @param {number[]} prices\n * @return {number}\n */\nvar maxProfit = function(prices) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> prices(n);\n    for (int i = 0; i < n; i++) cin >> prices[i];\n    Solution sol;\n    cout << sol.maxProfit(prices) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] prices = new int[n];\n        for (int i = 0; i < n; i++) prices[i] = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.println(sol.maxProfit(prices));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        prices = [int(x) for x in data[1:n+1]]\n        sol = Solution()\n        print(sol.maxProfit(prices))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const prices = input.slice(1, n + 1).map(Number);\n    console.log(maxProfit(prices));\n}"
    },
    "sampleTestCases": [
      {
        "input": "6\n7 1 5 3 6 4",
        "expectedOutput": "5"
      },
      {
        "input": "5\n7 6 4 3 1",
        "expectedOutput": "0"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "2\n2 4",
        "expectedOutput": "2"
      },
      {
        "input": "1\n1",
        "expectedOutput": "0"
      },
      {
        "input": "5\n3 2 6 5 0",
        "expectedOutput": "4"
      }
    ]
  },
  {
    "title": "Remove Duplicates from Sorted Array",
    "slug": "remove-duplicates-from-sorted-array",
    "difficulty": "Easy",
    "tags": [
      "Array",
      "Two Pointers"
    ],
    "description": "# Remove Duplicates from Sorted Array\n\nGiven an integer array `nums` sorted in non-decreasing order, remove duplicates in-place such that each unique element appears only once. Return the number of unique elements `k`.\n",
    "constraints": [
      "1 <= nums.length <= 3 * 10^4",
      "-100 <= nums[i] <= 100"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int removeDuplicates(vector<int>& nums) {\n        \n    }\n};",
      "java": "class Solution {\n    public int removeDuplicates(int[] nums) {\n        \n    }\n}",
      "python": "class Solution:\n    def removeDuplicates(self, nums: List[int]) -> int:\n        pass",
      "javascript": "/**\n * @param {number[]} nums\n * @return {number}\n */\nvar removeDuplicates = function(nums) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    Solution sol;\n    int k = sol.removeDuplicates(nums);\n    cout << k << \"\\n\";\n    for (int i = 0; i < k; i++) {\n        cout << nums[i] << (i == k - 1 ? \"\" : \" \");\n    }\n    cout << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        Solution sol = new Solution();\n        int k = sol.removeDuplicates(nums);\n        System.out.println(k);\n        for (int i = 0; i < k; i++) {\n            System.out.print(nums[i] + (i == k - 1 ? \"\" : \" \"));\n        }\n        System.out.println();\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        nums = [int(x) for x in data[1:n+1]]\n        sol = Solution()\n        k = sol.removeDuplicates(nums)\n        print(k)\n        print(*(nums[:k]))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const nums = input.slice(1, n + 1).map(Number);\n    const k = removeDuplicates(nums);\n    console.log(k);\n    console.log(nums.slice(0, k).join(' '));\n}"
    },
    "sampleTestCases": [
      {
        "input": "3\n1 1 2",
        "expectedOutput": "2\n1 2"
      },
      {
        "input": "10\n0 0 1 1 1 2 2 3 3 4",
        "expectedOutput": "5\n0 1 2 3 4"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n1",
        "expectedOutput": "1\n1"
      },
      {
        "input": "5\n1 2 3 4 5",
        "expectedOutput": "5\n1 2 3 4 5"
      }
    ]
  },
  {
    "title": "Last Stone Weight",
    "slug": "last-stone-weight",
    "difficulty": "Easy",
    "tags": [
      "Array",
      "Heap (Priority Queue)"
    ],
    "description": "# Last Stone Weight\n\nYou are given an array of integers `stones` where `stones[i]` is the weight of the `i-th` stone.\n\nOn each turn, we choose the heaviest two stones with weights `x` and `y` (`x <= y`). If `x == y`, both stones are destroyed. If `x != y`, stone of weight `x` is destroyed and the other has weight `y - x`. Return the weight of the last remaining stone, or `0` if none remain.\n",
    "constraints": [
      "1 <= stones.length <= 30",
      "1 <= stones[i] <= 1000"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int lastStoneWeight(vector<int>& stones) {\n        \n    }\n};",
      "java": "class Solution {\n    public int lastStoneWeight(int[] stones) {\n        \n    }\n}",
      "python": "class Solution:\n    def lastStoneWeight(self, stones: List[int]) -> int:\n        pass",
      "javascript": "/**\n * @param {number[]} stones\n * @return {number}\n */\nvar lastStoneWeight = function(stones) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> stones(n);\n    for (int i = 0; i < n; i++) cin >> stones[i];\n    Solution sol;\n    cout << sol.lastStoneWeight(stones) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] stones = new int[n];\n        for (int i = 0; i < n; i++) stones[i] = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.println(sol.lastStoneWeight(stones));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        stones = [int(x) for x in data[1:n+1]]\n        sol = Solution()\n        print(sol.lastStoneWeight(stones))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const stones = input.slice(1, n + 1).map(Number);\n    console.log(lastStoneWeight(stones));\n}"
    },
    "sampleTestCases": [
      {
        "input": "6\n2 7 4 1 8 1",
        "expectedOutput": "1"
      },
      {
        "input": "1\n1",
        "expectedOutput": "1"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "2\n2 2",
        "expectedOutput": "0"
      },
      {
        "input": "3\n1 3 3",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "title": "Assign Cookies",
    "slug": "assign-cookies",
    "difficulty": "Easy",
    "tags": [
      "Array",
      "Two Pointers",
      "Greedy",
      "Sorting"
    ],
    "description": "# Assign Cookies\n\nAssume you are an awesome parent and want to give your children some cookies. Each child `i` has greed factor `g[i]`, and each cookie `j` has a size `s[j]`. If `s[j] >= g[i]`, child `i` is content. Maximize the number of content children.\n",
    "constraints": [
      "1 <= g.length <= 3 * 10^4",
      "0 <= s.length <= 3 * 10^4"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int findContentChildren(vector<int>& g, vector<int>& s) {\n        \n    }\n};",
      "java": "class Solution {\n    public int findContentChildren(int[] g, int[] s) {\n        \n    }\n}",
      "python": "class Solution:\n    def findContentChildren(self, g: List[int], s: List[int]) -> int:\n        pass",
      "javascript": "/**\n * @param {number[]} g\n * @param {number[]} s\n * @return {number}\n */\nvar findContentChildren = function(g, s) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n, m;\n    if (!(cin >> n)) return 0;\n    vector<int> g(n);\n    for (int i = 0; i < n; i++) cin >> g[i];\n    if (!(cin >> m)) return 0;\n    vector<int> s(m);\n    for (int i = 0; i < m; i++) cin >> s[i];\n    Solution sol;\n    cout << sol.findContentChildren(g, s) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] g = new int[n];\n        for (int i = 0; i < n; i++) g[i] = sc.nextInt();\n        int m = sc.nextInt();\n        int[] s = new int[m];\n        for (int i = 0; i < m; i++) s[i] = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.println(sol.findContentChildren(g, s));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        g = [int(x) for x in data[1:n+1]]\n        m = int(data[n+1])\n        s = [int(x) for x in data[n+2:n+2+m]]\n        sol = Solution()\n        print(sol.findContentChildren(g, s))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const g = input.slice(1, n + 1).map(Number);\n    const m = parseInt(input[n + 1], 10);\n    const s = input.slice(n + 2, n + 2 + m).map(Number);\n    console.log(findContentChildren(g, s));\n}"
    },
    "sampleTestCases": [
      {
        "input": "3\n1 2 3\n2\n1 1",
        "expectedOutput": "1"
      },
      {
        "input": "2\n1 2\n3\n1 2 3",
        "expectedOutput": "2"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "3\n1 2 3\n0",
        "expectedOutput": "0"
      },
      {
        "input": "1\n5\n1\n5",
        "expectedOutput": "1"
      }
    ]
  },
  {
    "title": "Lemonade Change",
    "slug": "lemonade-change",
    "difficulty": "Easy",
    "tags": [
      "Array",
      "Greedy"
    ],
    "description": "# Lemonade Change\n\nAt a lemonade stand, each lemonade costs `$5`. Customers order one at a time and pay with a `$5`, `$10`, or `$20` bill. You must provide correct change to each customer starting with no change. Return `true` if you can provide every customer with correct change, or `false` otherwise.\n",
    "constraints": [
      "1 <= bills.length <= 10^5",
      "bills[i] is either 5, 10, or 20"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    bool lemonadeChange(vector<int>& bills) {\n        \n    }\n};",
      "java": "class Solution {\n    public boolean lemonadeChange(int[] bills) {\n        \n    }\n}",
      "python": "class Solution:\n    def lemonadeChange(self, bills: List[int]) -> bool:\n        pass",
      "javascript": "/**\n * @param {number[]} bills\n * @return {boolean}\n */\nvar lemonadeChange = function(bills) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> bills(n);\n    for (int i = 0; i < n; i++) cin >> bills[i];\n    Solution sol;\n    cout << (sol.lemonadeChange(bills) ? \"true\" : \"false\") << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] bills = new int[n];\n        for (int i = 0; i < n; i++) bills[i] = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.println(sol.lemonadeChange(bills) ? \"true\" : \"false\");\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        bills = [int(x) for x in data[1:n+1]]\n        sol = Solution()\n        print(\"true\" if sol.lemonadeChange(bills) else \"false\")\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const bills = input.slice(1, n + 1).map(Number);\n    console.log(lemonadeChange(bills) ? \"true\" : \"false\");\n}"
    },
    "sampleTestCases": [
      {
        "input": "5\n5 5 5 10 20",
        "expectedOutput": "true"
      },
      {
        "input": "5\n5 5 10 10 20",
        "expectedOutput": "false"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n5",
        "expectedOutput": "true"
      },
      {
        "input": "1\n10",
        "expectedOutput": "false"
      },
      {
        "input": "4\n5 5 10 20",
        "expectedOutput": "true"
      }
    ]
  },
  {
    "title": "Best Time to Buy and Sell Stock II",
    "slug": "best-time-to-buy-and-sell-stock-ii",
    "difficulty": "Easy",
    "tags": [
      "Array",
      "Dynamic Programming",
      "Greedy"
    ],
    "description": "# Best Time to Buy and Sell Stock II\n\nYou are given an integer array `prices` where `prices[i]` is the price of a given stock on day `i`.\n\nOn each day, you may decide to buy and/or sell the stock. You can only hold at most one share of the stock at any time. Find and return the maximum profit you can achieve.\n",
    "constraints": [
      "1 <= prices.length <= 3 * 10^4",
      "0 <= prices[i] <= 10^4"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int maxProfit(vector<int>& prices) {\n        \n    }\n};",
      "java": "class Solution {\n    public int maxProfit(int[] prices) {\n        \n    }\n}",
      "python": "class Solution:\n    def maxProfit(self, prices: List[int]) -> int:\n        pass",
      "javascript": "/**\n * @param {number[]} prices\n * @return {number}\n */\nvar maxProfit = function(prices) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> prices(n);\n    for (int i = 0; i < n; i++) cin >> prices[i];\n    Solution sol;\n    cout << sol.maxProfit(prices) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] prices = new int[n];\n        for (int i = 0; i < n; i++) prices[i] = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.println(sol.maxProfit(prices));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        prices = [int(x) for x in data[1:n+1]]\n        sol = Solution()\n        print(sol.maxProfit(prices))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const prices = input.slice(1, n + 1).map(Number);\n    console.log(maxProfit(prices));\n}"
    },
    "sampleTestCases": [
      {
        "input": "6\n7 1 5 3 6 4",
        "expectedOutput": "7"
      },
      {
        "input": "5\n1 2 3 4 5",
        "expectedOutput": "4"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "5\n7 6 4 3 1",
        "expectedOutput": "0"
      },
      {
        "input": "2\n2 4",
        "expectedOutput": "2"
      },
      {
        "input": "1\n5",
        "expectedOutput": "0"
      }
    ]
  },
  {
    "title": "Climbing Stairs",
    "slug": "climbing-stairs",
    "difficulty": "Easy",
    "tags": [
      "Math",
      "Dynamic Programming"
    ],
    "description": "# Climbing Stairs\n\nYou are climbing a staircase. It takes `n` steps to reach the top. Each time you can climb 1 or 2 steps. In how many distinct ways can you climb to the top?\n",
    "constraints": [
      "1 <= n <= 45"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int climbStairs(int n) {\n        \n    }\n};",
      "java": "class Solution {\n    public int climbStairs(int n) {\n        \n    }\n}",
      "python": "class Solution:\n    def climbStairs(self, n: int) -> int:\n        pass",
      "javascript": "/**\n * @param {number} n\n * @return {number}\n */\nvar climbStairs = function(n) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    Solution sol;\n    cout << sol.climbStairs(n) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.println(sol.climbStairs(n));\n    }\n}",
      "python": "import sys\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        sol = Solution()\n        print(sol.climbStairs(n))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    console.log(climbStairs(parseInt(input[0], 10)));\n}"
    },
    "sampleTestCases": [
      {
        "input": "2",
        "expectedOutput": "2"
      },
      {
        "input": "3",
        "expectedOutput": "3"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1",
        "expectedOutput": "1"
      },
      {
        "input": "4",
        "expectedOutput": "5"
      },
      {
        "input": "5",
        "expectedOutput": "8"
      },
      {
        "input": "10",
        "expectedOutput": "89"
      }
    ]
  },
  {
    "title": "Min Cost Climbing Stairs",
    "slug": "min-cost-climbing-stairs",
    "difficulty": "Easy",
    "tags": [
      "Array",
      "Dynamic Programming"
    ],
    "description": "# Min Cost Climbing Stairs\n\nYou are given an integer array `cost` where `cost[i]` is the cost of `i-th` step on a staircase. Once you pay the cost, you can either climb one or two steps. You can either start from step 0, or step 1. Return the minimum cost to reach the top of the floor.\n",
    "constraints": [
      "2 <= cost.length <= 1000",
      "0 <= cost[i] <= 999"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int minCostClimbingStairs(vector<int>& cost) {\n        \n    }\n};",
      "java": "class Solution {\n    public int minCostClimbingStairs(int[] cost) {\n        \n    }\n}",
      "python": "class Solution:\n    def minCostClimbingStairs(self, cost: List[int]) -> int:\n        pass",
      "javascript": "/**\n * @param {number[]} cost\n * @return {number}\n */\nvar minCostClimbingStairs = function(cost) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> cost(n);\n    for (int i = 0; i < n; i++) cin >> cost[i];\n    Solution sol;\n    cout << sol.minCostClimbingStairs(cost) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] cost = new int[n];\n        for (int i = 0; i < n; i++) cost[i] = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.println(sol.minCostClimbingStairs(cost));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        cost = [int(x) for x in data[1:n+1]]\n        sol = Solution()\n        print(sol.minCostClimbingStairs(cost))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const cost = input.slice(1, n + 1).map(Number);\n    console.log(minCostClimbingStairs(cost));\n}"
    },
    "sampleTestCases": [
      {
        "input": "3\n10 15 20",
        "expectedOutput": "15"
      },
      {
        "input": "10\n1 100 1 1 1 100 1 1 100 1",
        "expectedOutput": "6"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "2\n0 0",
        "expectedOutput": "0"
      },
      {
        "input": "4\n1 2 3 4",
        "expectedOutput": "4"
      }
    ]
  },
  {
    "title": "Contains Duplicate",
    "slug": "contains-duplicate",
    "difficulty": "Easy",
    "tags": [
      "Array",
      "Hash Table"
    ],
    "description": "# Contains Duplicate\n\nGiven an integer array `nums`, return `true` if any value appears at least twice in the array, and return `false` if every element is distinct.\n",
    "constraints": [
      "1 <= nums.length <= 10^5",
      "-10^9 <= nums[i] <= 10^9"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    bool containsDuplicate(vector<int>& nums) {\n        \n    }\n};",
      "java": "class Solution {\n    public boolean containsDuplicate(int[] nums) {\n        \n    }\n}",
      "python": "class Solution:\n    def containsDuplicate(self, nums: List[int]) -> bool:\n        pass",
      "javascript": "/**\n * @param {number[]} nums\n * @return {boolean}\n */\nvar containsDuplicate = function(nums) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<int> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    Solution sol;\n    cout << (sol.containsDuplicate(nums) ? \"true\" : \"false\") << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        Solution sol = new Solution();\n        System.out.println(sol.containsDuplicate(nums) ? \"true\" : \"false\");\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        nums = [int(x) for x in data[1:n+1]]\n        sol = Solution()\n        print(\"true\" if sol.containsDuplicate(nums) else \"false\")\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const nums = input.slice(1, n + 1).map(Number);\n    console.log(containsDuplicate(nums) ? \"true\" : \"false\");\n}"
    },
    "sampleTestCases": [
      {
        "input": "4\n1 2 3 1",
        "expectedOutput": "true"
      },
      {
        "input": "4\n1 2 3 4",
        "expectedOutput": "false"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1\n1",
        "expectedOutput": "false"
      },
      {
        "input": "10\n1 1 1 3 3 4 3 2 4 2",
        "expectedOutput": "true"
      }
    ]
  },
  {
    "title": "Valid Palindrome",
    "slug": "valid-palindrome",
    "difficulty": "Easy",
    "tags": [
      "Two Pointers",
      "String"
    ],
    "description": "# Valid Palindrome\n\nA phrase is a **palindrome** if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.\n",
    "constraints": [
      "1 <= s.length <= 2 * 10^5"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    bool isPalindrome(string s) {\n        \n    }\n};",
      "java": "class Solution {\n    public boolean isPalindrome(String s) {\n        \n    }\n}",
      "python": "class Solution:\n    def isPalindrome(self, s: str) -> bool:\n        pass",
      "javascript": "/**\n * @param {string} s\n * @return {boolean}\n */\nvar isPalindrome = function(s) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    string s;\n    if (!getline(cin, s)) return 0;\n    Solution sol;\n    cout << (sol.isPalindrome(s) ? \"true\" : \"false\") << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextLine()) return;\n        String s = sc.nextLine();\n        Solution sol = new Solution();\n        System.out.println(sol.isPalindrome(s) ? \"true\" : \"false\");\n    }\n}",
      "python": "import sys\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    s = sys.stdin.read().rstrip('\\n\\r')\n    sol = Solution()\n    print(\"true\" if sol.isPalindrome(s) else \"false\")\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst s = fs.readFileSync(0, 'utf-8').replace(/[\\r\\n]+$/, '');\nconsole.log(isPalindrome(s) ? \"true\" : \"false\");"
    },
    "sampleTestCases": [
      {
        "input": "A man, a plan, a canal: Panama",
        "expectedOutput": "true"
      },
      {
        "input": "race a car",
        "expectedOutput": "false"
      }
    ],
    "hiddenTestCases": [
      {
        "input": " ",
        "expectedOutput": "true"
      },
      {
        "input": "0P",
        "expectedOutput": "false"
      },
      {
        "input": "ab_a",
        "expectedOutput": "true"
      }
    ]
  },
  {
    "title": "Find the Town Judge",
    "slug": "find-the-town-judge",
    "difficulty": "Easy",
    "tags": [
      "Array",
      "Hash Table",
      "Graph"
    ],
    "description": "# Find the Town Judge\n\nIn a town, there are `n` people labeled from `1` to `n`. There is a rumor that one of these people is secretly the town judge.\n\nIf the town judge exists:\n1. The town judge trusts nobody.\n2. Everybody (except for the town judge) trusts the town judge.\n3. There is exactly one person that satisfies properties 1 and 2.\n\nReturn the label of the town judge if they exist, or `-1` otherwise.\n",
    "constraints": [
      "1 <= n <= 1000",
      "0 <= trust.length <= 10^4"
    ],
    "timeLimitMs": 2000,
    "memoryLimitKb": 128000,
    "checkerType": "trimmed",
    "starterCode": {
      "cpp": "class Solution {\npublic:\n    int findJudge(int n, vector<vector<int>>& trust) {\n        \n    }\n};",
      "java": "class Solution {\n    public int findJudge(int n, int[][] trust) {\n        \n    }\n}",
      "python": "class Solution:\n    def findJudge(self, n: int, trust: List[List[int]]) -> int:\n        pass",
      "javascript": "/**\n * @param {number} n\n * @param {number[][]} trust\n * @return {number}\n */\nvar findJudge = function(n, trust) {\n    \n};"
    },
    "driverCode": {
      "cpp": "#include <iostream>\n#include <vector>\nusing namespace std;\n\n// USER_CODE_HERE\n\nint main() {\n    int n, m;\n    if (!(cin >> n >> m)) return 0;\n    vector<vector<int>> trust(m, vector<int>(2));\n    for (int i = 0; i < m; i++) cin >> trust[i][0] >> trust[i][1];\n    Solution sol;\n    cout << sol.findJudge(n, trust) << \"\\n\";\n    return 0;\n}",
      "java": "import java.util.*;\n\n// USER_CODE_HERE\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        int m = sc.nextInt();\n        int[][] trust = new int[m][2];\n        for (int i = 0; i < m; i++) {\n            trust[i][0] = sc.nextInt();\n            trust[i][1] = sc.nextInt();\n        }\n        Solution sol = new Solution();\n        System.out.println(sol.findJudge(n, trust));\n    }\n}",
      "python": "import sys\nfrom typing import List\n\n# USER_CODE_HERE\n\nif __name__ == '__main__':\n    data = sys.stdin.read().split()\n    if data:\n        n = int(data[0])\n        m = int(data[1])\n        trust = []\n        idx = 2\n        for _ in range(m):\n            trust.append([int(data[idx]), int(data[idx+1])])\n            idx += 2\n        sol = Solution()\n        print(sol.findJudge(n, trust))\n",
      "javascript": "const fs = require('fs');\n\n// USER_CODE_HERE\n\nconst input = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/);\nif (input.length && input[0] !== '') {\n    const n = parseInt(input[0], 10);\n    const m = parseInt(input[1], 10);\n    const trust = [];\n    let idx = 2;\n    for (let i = 0; i < m; i++) {\n        trust.push([Number(input[idx]), Number(input[idx+1])]);\n        idx += 2;\n    }\n    console.log(findJudge(n, trust));\n}"
    },
    "sampleTestCases": [
      {
        "input": "2 1\n1 2",
        "expectedOutput": "2"
      },
      {
        "input": "3 2\n1 3\n2 3",
        "expectedOutput": "3"
      },
      {
        "input": "3 3\n1 3\n2 3\n3 1",
        "expectedOutput": "-1"
      }
    ],
    "hiddenTestCases": [
      {
        "input": "1 0",
        "expectedOutput": "1"
      },
      {
        "input": "4 3\n1 3\n2 3\n4 3",
        "expectedOutput": "3"
      }
    ]
  }
];

module.exports = { easyProblems };
