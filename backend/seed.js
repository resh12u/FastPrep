const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database.db");

const questions = [
  // EASY
  {
    title: "Two Sum",
    difficulty: "Easy",
    leetcode: "https://leetcode.com/problems/two-sum/",
    youtube: "https://www.youtube.com/results?search_query=two+sum",
    tags: "array"
  },
  {
    title: "Valid Parentheses",
    difficulty: "Easy",
    leetcode: "https://leetcode.com/problems/valid-parentheses/",
    youtube: "https://www.youtube.com/results?search_query=valid+parentheses",
    tags: "stack"
  },
  {
    title: "Merge Sorted Array",
    difficulty: "Easy",
    leetcode: "https://leetcode.com/problems/merge-sorted-array/",
    youtube: "https://www.youtube.com/results?search_query=merge+sorted+array",
    tags: "array"
  },

  // MEDIUM
  {
    title: "3Sum",
    difficulty: "Medium",
    leetcode: "https://leetcode.com/problems/3sum/",
    youtube: "https://www.youtube.com/results?search_query=3sum",
    tags: "two-pointers"
  },
  {
    title: "Longest Substring Without Repeating Characters",
    difficulty: "Medium",
    leetcode: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
    youtube: "https://www.youtube.com/results?search_query=longest+substring",
    tags: "sliding-window"
  },
  {
    title: "Container With Most Water",
    difficulty: "Medium",
    leetcode: "https://leetcode.com/problems/container-with-most-water/",
    youtube: "https://www.youtube.com/results?search_query=container+with+most+water",
    tags: "two-pointers"
  },

  // HARD
  {
    title: "Median of Two Sorted Arrays",
    difficulty: "Hard",
    leetcode: "https://leetcode.com/problems/median-of-two-sorted-arrays/",
    youtube: "https://www.youtube.com/results?search_query=median+of+two+sorted+arrays",
    tags: "binary-search"
  },
  {
    title: "Trapping Rain Water",
    difficulty: "Hard",
    leetcode: "https://leetcode.com/problems/trapping-rain-water/",
    youtube: "https://www.youtube.com/results?search_query=trapping+rain+water",
    tags: "two-pointers"
  }
];

// 🔁 Duplicate data to reach ~150 questions
const expanded = [];
for (let i = 0; i < 20; i++) {
  questions.forEach(q => {
    expanded.push({
      ...q,
      title: q.title + " #" + (i + 1)
    });
  });
}

// Insert into DB
db.serialize(() => {
  db.run("DELETE FROM questions"); // clear old

  const stmt = db.prepare(`
    INSERT INTO questions (title, difficulty, leetcode_link, youtube_link, tags)
    VALUES (?, ?, ?, ?, ?)
  `);

  expanded.forEach(q => {
    stmt.run(q.title, q.difficulty, q.leetcode, q.youtube, q.tags);
  });

  stmt.finalize();
});

console.log("✅ 150+ Questions Inserted");
db.close();