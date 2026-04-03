const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./database.db");

const companies = [
  "Amazon",
  "Google",
  "Microsoft",
  "Flipkart",
  "OYO",
  "Samsung",
  "Walmart",
  "Adobe",
  "JP Morgan",
  "Goldman Sachs"
];

db.serialize(() => {
  db.run("DELETE FROM companies");

  const stmt = db.prepare("INSERT INTO companies (name) VALUES (?)");

  companies.forEach(c => stmt.run(c));

  stmt.finalize();
});

console.log("✅ Companies inserted");
db.close();