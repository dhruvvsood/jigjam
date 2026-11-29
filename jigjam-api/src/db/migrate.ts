import { migrate } from "drizzle-orm/node-postgres/migrator";
import { loadEnv } from "../config/env.js";
import { createDb } from "./client.js";

const { DATABASE_URL } = loadEnv();
const { db, close } = createDb(DATABASE_URL);
await migrate(db, { migrationsFolder: "drizzle" });
await close();
console.log("migrations applied");
