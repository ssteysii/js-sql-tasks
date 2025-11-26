import postgres from "postgres";

const config = {
  host: "127.0.0.1",
  user: "postgres",
  password: "",
  port: 5432,
};

// BEGIN (write your solution here)
export default async (user, roomNumber, price) => {
  const sql = postgres(config);
  try {
    await sql.begin(async (client) => {
      const [userRecord] = await client`
        INSERT INTO users (username, phone) 
        VALUES (${user.username}, ${user.phone}) 
        RETURNING id
      `;
      const [room] = await client`
        SELECT id FROM rooms WHERE room_number = ${roomNumber}
      `;
      if (!room) {
        throw new Error('Room not found');
      }
      await client`
        UPDATE rooms 
        SET status = 'reserved' 
        WHERE id = ${room.id}
      `;
      await client`
        INSERT INTO orders (user_id, room_id, price) 
        VALUES (${userRecord.id}, ${room.id}, ${price})
      `;
    });
  } finally {
    await sql.end();
  }
};
// END
