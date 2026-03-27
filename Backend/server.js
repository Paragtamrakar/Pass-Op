import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { MongoClient, ObjectId } from "mongodb";

dotenv.config();

// Connection URL
const client = new MongoClient(process.env.MONGO_URI);

// Database Name
const dbName = "Passop";

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 5001;

// ✅ Connect DB
async function connectDB() {
  try {
    await client.connect();
    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.log("❌ MongoDB connection error:", error.message);
    process.exit(1);
  }
}

// ✅ GET all passwords
app.get("/api/passwords", async (req, res) => {
  try {
    const db = client.db(dbName);
    const data = await db.collection("passwords").find().toArray();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ POST new password
app.post("/api/passwords", async (req, res) => {
  try {
    const { site, username, password } = req.body;
    if (!site || !username || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const db = client.db(dbName);
    const newEntry = { site, username, password, createdAt: new Date() };
    const result = await db.collection("passwords").insertOne(newEntry);

    res.json({ success: true, id: result.insertedId, data: newEntry });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ UPDATE password
app.put("/api/passwords/:id", async (req, res) => {
  try {
    const { site, username, password } = req.body;
    const db = client.db(dbName);

    const result = await db.collection("passwords").updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: { site, username, password, updatedAt: new Date() } }
    );

    if (result.modifiedCount === 1) {
      res.json({ success: true, message: "Password updated successfully" });
    } else {
      res.json({ success: false, message: "Password not found" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ DELETE password
app.delete("/api/passwords/:id", async (req, res) => {
  try {
    const db = client.db(dbName);
    const result = await db.collection("passwords").deleteOne({
      _id: new ObjectId(req.params.id),
    });

    if (result.deletedCount === 1) {
      res.json({ success: true, message: "Deleted successfully" });
    } else {
      res.json({ success: false, message: "Not found" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Start server after DB connect
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
  });
});
