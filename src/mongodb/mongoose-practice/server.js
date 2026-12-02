const connectDB = require("./config/database");
const Employee = require("./models/employee.model");

async function startServer() {
    try {
        await connectDB();

        const employee = new Employee({
            employeeCode: "EMP101",
            name: "Arun",
            email: "arun@gmail.com",
            age: 25,
            department: "IT",
            salary: 35000
        });

        const result = await employee.save();

        console.log("Employee created:", result);

    } catch (error) {
        console.error("Application error:", error);
    } finally {
        await require("mongoose").disconnect();
    }
}

startServer();