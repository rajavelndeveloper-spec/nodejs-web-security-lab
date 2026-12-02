# Lesson 42: Mongoose Models in MongoDB

## 1. What is a Mongoose Model?

A **Mongoose Model** is a JavaScript class created from a Mongoose Schema.

We use models to perform database operations such as:

- Creating documents
- Reading documents
- Updating documents
- Deleting documents
- Counting documents

Example:

```javascript
const Employee = mongoose.model("Employee", employeeSchema);
```

Here:
- `Employee` is the model name.
- `employeeSchema` defines the document structure.
- `Employee` provides methods to interact with the MongoDB collection.

## 2. Schema vs Model vs Document

These three concepts are important in Mongoose.

| Concept | Meaning |
|---|---|
| Schema | Defines document structure and validation rules |
| Model | JavaScript class used to interact with a collection |
| Document | Individual record created using a model |

Example:

```javascript
const employeeSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number
});

const Employee = mongoose.model("Employee", employeeSchema);

const employee = new Employee({
    name: "Arun",
    email: "arun@gmail.com",
    age: 25
});
```

Here:
- `employeeSchema` is the Schema.
- `Employee` is the Model.
- `employee` is the Document.

## 3. How Does Mongoose Select the Collection Name?

By default, Mongoose converts the model name into a lowercase plural collection name.

Examples:

| Model Name | Collection Name |
|---|---|
| Employee | employees |
| User | users |
| Product | products |
| Category | categories |

We can also explicitly specify a collection name:

```javascript
const Employee = mongoose.model(
    "Employee",
    employeeSchema,
    "company_employees"
);
```

Now Mongoose uses the `company_employees` collection.

## 4. Recommended Project Structure

```text
mongoose-project/
│
├── config/
│   └── database.js
│
├── models/
│   └── employee.model.js
│
├── server.js
│
├── package.json
└── .env
```

### config/database.js

```javascript
const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/company");

        console.log("MongoDB Connected Successfully");
    } catch (error) {
        console.error("MongoDB Connection Failed:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
```

### models/employee.model.js

```javascript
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
            required: true
        },

        email: {
            type: String,
            required: true,
            unique: true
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
            min: 0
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

const Employee = mongoose.model("Employee", employeeSchema);

module.exports = Employee;
```

### server.js

```javascript
const connectDB = require("./config/database");
const Employee = require("./models/employee.model");

const startServer = async () => {
    await connectDB();

    const employee = new Employee({
        employeeCode: "EMP001",
        name: "Arun",
        email: "arun@gmail.com",
        age: 25,
        department: "IT",
        salary: 50000
    });

    await employee.save();

    console.log("Employee Created:", employee);
};

startServer();
```

## 5. Model Methods vs Document Methods

Mongoose provides two categories of methods.

### Model Methods

Called directly using the Model class.

```javascript
Employee.find();
Employee.findOne();
Employee.findById();
Employee.create();
Employee.updateOne();
Employee.updateMany();
Employee.deleteOne();
Employee.countDocuments();
```

These methods are used to perform collection-level operations.

### Document Methods

Called using an individual document instance.

```javascript
const employee = new Employee({
    name: "Arun",
    email: "arun@gmail.com"
});

await employee.save();

await employee.validate();

const employeeObject = employee.toObject();

const employeeJSON = employee.toJSON();

await employee.deleteOne();
```

**Remember:**

- Model methods operate through the model.
- Document methods operate on an individual document.

## 6. create() vs save()

Both methods can create a document.

### Using save()

```javascript
const employee = new Employee({
    name: "Arun",
    email: "arun@gmail.com",
    age: 25
});

await employee.save();
```

We first create a document instance and then save it.

### Using create()

```javascript
const employee = await Employee.create({
    name: "Arun",
    email: "arun@gmail.com",
    age: 25
});
```

Mongoose creates and saves the document in one step.

| save() | create() |
|---|---|
| Create document instance first | Creates and saves in one step |
| Can modify document before saving | Convenient for direct creation |
| Called on document instance | Called on model |

## 7. Important Mongoose Model Methods

### Create

```javascript
await Employee.create({
    employeeCode: "EMP002",
    name: "Priya",
    email: "priya@gmail.com",
    age: 24,
    department: "HR",
    salary: 45000
});
```

### Read All Documents

```javascript
const employees = await Employee.find();

console.log(employees);
```

### Read One Document

```javascript
const employee = await Employee.findOne({
    email: "priya@gmail.com"
});
```

### Read by ID

```javascript
const employee = await Employee.findById("DOCUMENT_ID");
```

### Update One Document

```javascript
const result = await Employee.updateOne(
    { email: "priya@gmail.com" },
    { $set: { salary: 50000 } }
);
```

### Update and Return the Updated Document

```javascript
const employee = await Employee.findByIdAndUpdate(
    "DOCUMENT_ID",
    { $set: { salary: 55000 } },
    {
        new: true,
        runValidators: true
    }
);
```

- `new: true` returns the updated document.
- `runValidators: true` enables schema validation for the update.

### Update Multiple Documents

```javascript
await Employee.updateMany(
    { department: "IT" },
    { $set: { isActive: true } }
);
```

### Delete One Document

```javascript
await Employee.deleteOne({
    email: "priya@gmail.com"
});
```

### Delete by ID

```javascript
const deletedEmployee = await Employee.findByIdAndDelete(
    "DOCUMENT_ID"
);
```

### Count Documents

```javascript
const totalEmployees = await Employee.countDocuments();

console.log(totalEmployees);
```

**Important:** `updateOne()` returns update-result information, not the updated document. Use `findByIdAndUpdate()` or `findOneAndUpdate()` when you need the updated document.

## 8. Understanding Mongoose Query Objects

When we call:

```javascript
const employees = Employee.find();
```

Mongoose returns a **Query object**, not an array immediately.

We can execute it using `await` or `.exec()`.

```javascript
const employees = await Employee.find();
```

Or:

```javascript
const employees = await Employee.find().exec();
```

We can also build queries by chaining methods:

```javascript
const employees = await Employee.find({
    department: "IT"
})
.sort({ salary: -1 })
.limit(5)
.exec();
```

This retrieves the top five IT employees based on salary in descending order.

A Mongoose query should generally be executed only once.

## 9. Mongoose vs Sequelize

| Mongoose | Sequelize |
|---|---|
| ODM | ORM |
| Works with MongoDB | Works with relational databases |
| Uses Schema and Model | Uses Model and associations |
| Stores BSON documents | Stores relational rows |
| Supports embedded documents | Uses tables and relationships |

## 10. Important Interview Questions

**1. What is a Mongoose Model?**

A Mongoose Model is a JavaScript class created from a Schema. It provides methods to perform database operations.

**2. What is the difference between Schema and Model?**

Schema defines the structure and validation rules. Model provides methods to interact with the MongoDB collection.

**3. What is a Document in Mongoose?**

A document represents an individual record in a MongoDB collection.

**4. What is the difference between create() and save()?**

`create()` creates and saves a document in one step. `save()` is called on an existing document instance.

**5. What does find() return?**

It returns a Mongoose Query object. After execution, it gives an array of matching documents.

**6. What is the difference between findByIdAndUpdate() and updateOne()?**

`updateOne()` returns update-result information. `findByIdAndUpdate()` can return the updated document when configured with `new: true`.

**7. How does Mongoose determine collection names?**

It generally converts the model name into a lowercase plural collection name. We can specify a custom collection name.

**8. What is the purpose of runValidators?**

It enables schema validation for supported update operations. Update validators are not enabled by default.

## 11. Practical Exercise

Create an Employee Management application using Mongoose.

Requirements:

1. Create an Employee Schema.
2. Create an Employee Model.
3. Insert at least five employees.
4. Retrieve all employees.
5. Retrieve an employee using email.
6. Retrieve an employee using ID.
7. Update an employee's salary.
8. Update multiple employees in a department.
9. Delete an employee using ID.
10. Count all employees.

## 12. Lesson 42 Summary

- Learned what a Mongoose Model is.
- Understood Schema vs Model vs Document.
- Learned how Mongoose maps model names to collection names.
- Created a practical project structure.
- Understood Model methods and Document methods.
- Learned `create()` vs `save()`.
- Practiced important CRUD-related model methods.
- Understood Mongoose Query objects and query chaining.

**Next Lesson: Lesson 43 – Mongoose CRUD Operations**

We will learn how to implement Create, Read, Update and Delete operations using Mongoose in a practical Node.js application.