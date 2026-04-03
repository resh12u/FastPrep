const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./database.db");

db.serialize(() => {
  db.run("DELETE FROM company_questions");

  db.all("SELECT id FROM companies", [], (err, companies) => {
    db.all("SELECT id FROM questions", [], (err, questions) => {

      const stmt = db.prepare(
        "INSERT INTO company_questions (company_id, question_id) VALUES (?, ?)"
      );

      companies.forEach(c => {
        questions.slice(0, 20).forEach(q => {
          stmt.run(c.id, q.id);
        });
      });

      stmt.finalize();
      console.log("✅ Mapping done");
    });
  });
});