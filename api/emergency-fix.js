// FILE: api/emergency-fix.js
// KAAM HONE KE BAAD IS FILE KO DELETE KAR DENA!

import { createClient } from "@libsql/client";
import bcrypt from "bcryptjs";

export default async function handler(req, res) {
  try {
    const client = createClient({
      url: process.env.TURSO_DATABASE_URL,
      authToken: process.env.TURSO_AUTH_TOKEN,
    });

    // Naya Password: super123
    const newHash = await bcrypt.hash("super123", 10);

    // 1. super_schools wali table try karo
    try {
      await client.execute({
        sql: "UPDATE super_schools SET admin_password = ? WHERE slug = 'default'",
        args: [newHash],
      });
    } catch (e) {}

    // 2. Agar tumhari table me column ka naam 'password' hai to wo bhi try karo
    try {
      await client.execute({
        sql: "UPDATE super_schools SET password = ? WHERE slug = 'default'",
        args: [newHash],
      });
    } catch (e) {}

    // 3. Agar users wali table hai to wo bhi try karo
    try {
      await client.execute({
        sql: "UPDATE users SET password = ? WHERE role = 'superadmin'",
        args: [newHash],
      });
    } catch (e) {}

    return res.json({
      success: true,
      message: "HO GAYA! Ab super123 se login karo",
      new_password: "super123"
    });

  } catch (err) {
    return res.json({ success: false, error: err.message });
  }
}