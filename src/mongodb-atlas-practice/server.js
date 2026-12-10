require("dotenv").config();

const express = require("express");
const { connectDB, client } = require("./database");

const app = express();

app.use(express.json());

async function startServer() {
    try {
        const db = await connectDB();

        app.get("/movies", async (req, res) => {
            try {
                const movies = await db
                    .collection("movies")
                    .find({})
                    .project({title:1,_id:0})
                    .limit(10)
                    .toArray();

                res.json(movies);
            } catch (error) {
                res.status(500).json({
                    message: "Failed to fetch movies"
                });
            }
        });

        app.listen(3000, () => {
            console.log("Server running on port 3000");
        });
    } catch (error) {
        console.error("Database connection failed:", error);
        await client.close();
        process.exit(1);
    }
}

startServer();