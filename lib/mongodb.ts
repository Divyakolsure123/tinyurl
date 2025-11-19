import { MongoClient, Db } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("Please add your Mongo URI to .env.local");
}

let cachedClient: MongoClient | null = null;
let cachedDb: Db | null = null;

export async function connectToDatabase() {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  // Connect using URI (db name is auto-detected from URI)
  const client = new MongoClient(uri);
  await client.connect();

  // Automatically choose DB from connection string
  const dbName = client.options.dbName;
  if (!dbName) {
    throw new Error("Database name missing in MongoDB URI");
  }

  const db = client.db(dbName);

  // Create collection + indexes if they don't exist
  try {
    const collections = await db.listCollections().toArray();
    const linksExists = collections.some((c) => c.name === "links");

    if (!linksExists) {
      await db.createCollection("links");
      await db.collection("links").createIndex({ code: 1 }, { unique: true });
    }
  } catch (error) {
    console.error("Error setting up database:", error);
  }

  cachedClient = client;
  cachedDb = db;

  return { client, db };
}

export async function getLinksCollection() {
  const { db } = await connectToDatabase();
  return db.collection("links");
}
