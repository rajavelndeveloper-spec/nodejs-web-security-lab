const express = require("express");

const {
    createEmployee,
    getEmployees,
    getEmployeeById,
    getEmployeeByEmail,
    updateEmployee,
    deleteEmployee
} = require("../controllers/employee.controller");

const router = express.Router();

router.post("/", createEmployee);

router.get("/", getEmployees);

router.get("/email/:email", getEmployeeByEmail);

router.get("/:id", getEmployeeById);

router.patch("/:id", updateEmployee);

router.put("/:id", updateEmployee);

router.delete("/:id", deleteEmployee);

module.exports = router;