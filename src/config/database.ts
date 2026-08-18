import { MongoClient, Db } from "mongodb";

const mongodbUri = process.env.MONGODB_URI || "mongodb://localhost:27017"
let dbName: Db = process.env.DB_NAME ? new MongoClient(mongodbUri).db(process.env.DB_NAME) : new MongoClient(mongodbUri).db("order_processing");

if (!mongodbUri) {
    console.warn("MONGODB_URI is not set in the environment variables. Using default URI: mongodb://localhost:27017");
}

if (!dbName) {
    throw new Error("Database connection failed. Please check your MONGODB_URI and DB_NAME environment variables.");
}

const client = new MongoClient(mongodbUri);

async function connectToDatabase(): Promise<Db> {
    if (dbName) {
        return dbName;
    }
    await client.connect();

    dbName = client.db(dbName || "order_processing");
    console.log("Connected to MongoDB");
    return dbName;
}

async function getDatabase(): Promise<Db> {
    if (!dbName) {
        await connectToDatabase();
    }
    return dbName;
}

export { connectToDatabase, getDatabase };
