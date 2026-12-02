const express = require("express");
const { connectDB, closeDB } = require("./database");

const app = express();

app.use(express.json());

let employees;

console.log(process);

app.get("/employees", async (req, res) => {
    try {
        const result = await employees.find({}).toArray();

        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch employees"
        });
    }
});

app.post("/employees", async (req, res) => {
    try {
        const result = await employees.insertOne(req.body);

        res.status(201).json({
            message: "Employee created",
            insertedId: result.insertedId
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to create employee"
        });
    }
});

async function startServer() {
    try {
        const db = await connectDB();

        employees = db.collection("employees");

        app.listen(3000, () => {
            console.log("Server running on port 3000");
        });
    } catch (error) {
        console.error("Application startup failed:", error);
        process.exit(1);
    }
}

startServer();

async function shutdown() {
    try {
        await closeDB();
        process.exit(0);
    } catch (error) {
        console.error("Shutdown failed:", error);
        process.exit(1);
    }
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);