const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
    {
        employeeCode: {
            type: String,
            required: true,
            unique: true
        },

        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true
        },

        age: {
            type: Number,
            min: 18,
            max: 60
        },

        department: {
            type: String,
            enum: ["IT", "HR", "Finance", "Sales"]
        },

        salary: {
            type: Number,
            default: 25000
        },

        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

const Employee = mongoose.model(
    "Employee",
    employeeSchema
);

module.exports = Employee;