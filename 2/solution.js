import postgres from "postgres";

const config = {
  host: "127.0.0.1",
  user: "postgres",
  password: "",
  port: 5432,
};

// BEGIN (write your solution here)
export default async function solution(articles) {
  const sql = postgres(config);
  const result = await sql`
    INSERT INTO articles ${sql(articles, 'title', 'description')}
    RETURNING id
  `;
  await sql.end();
  return result.map(row => row.id);
}
// END
