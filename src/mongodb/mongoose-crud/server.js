const express = require("express");

const connectDB = require("./config/database");

const employeeRoutes = require("./routes/employee.routes");

const app = express();

app.use(express.json());

app.use("/api/employees", employeeRoutes);

const PORT = 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();