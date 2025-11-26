import postgres from "postgres";

const config = {
  host: "127.0.0.1",
  user: "postgres",
  password: "",
  port: 5432,
};

// BEGIN (write your solution here)
export default async function solution() {
  const sql = postgres(config);
  await sql`
    CREATE TABLE articles (
      id integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
      title varchar(255) NOT NULL,
      description text
    );
  `;
  await sql`
    INSERT INTO articles (title, description) VALUES
      ('Hello world', 'This is my first article'),
      ('Another article', 'This is another article')
  `;
  await sql.end();
}
// END
