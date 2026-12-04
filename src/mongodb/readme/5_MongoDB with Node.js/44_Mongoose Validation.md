# Lesson 44: Mongoose Validation

## 1. What is Mongoose Validation?

Mongoose validation checks whether data satisfies the rules defined in a Mongoose Schema before saving or updating a document.

Validation helps prevent incorrect or unwanted data from entering the database.

Examples:
- Employee name should not be empty.
- Email should have a valid format.
- Age should be within an acceptable range.
- Department should contain only allowed values.
- Salary should not be negative.

### How Validation Works

1. Client sends a request.
2. Express receives the request.
3. Mongoose validates the data against the Schema.
4. If validation succeeds, the document can be saved.
5. If validation fails, Mongoose generates a validation error.

### Example

```javascript
const employeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    age: {
        type: Number,
        min: 18,
        max: 60
    }
});
```

If we try to save an employee without a name, Mongoose throws a `ValidationError`.

## 2. Required Validation

The `required` validator ensures that a field has a value.

```javascript
const employeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    }
});
```

Valid data:

```javascript
await Employee.create({
    name: "Arun",
    email: "arun@gmail.com"
});
```

Invalid data:

```javascript
await Employee.create({
    email: "arun@gmail.com"
});
```

Mongoose throws a validation error because the name field is missing.

### Custom Error Message

```javascript
name: {
    type: String,
    required: [true, "Employee name is required"]
}
```

## 3. String Validation

Mongoose provides several built-in string validation options.

| Option | Purpose |
|---|---|
| `required` | Field must have a value |
| `minlength` | Minimum string length |
| `maxlength` | Maximum string length |
| `enum` | Allows only predefined values |
| `match` | Validates using a regular expression |
| `trim` | Removes whitespace from the beginning and end |

### Example

```javascript
const employeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: 3,
        maxlength: 30,
        trim: true
    },

    email: {
        type: String,
        required: true,
        match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },

    department: {
        type: String,
        enum: ["IT", "HR", "Finance", "Sales"]
    }
});
```

### Understanding the Options

- `minlength: 3`: Name must contain at least 3 characters.
- `maxlength: 30`: Name cannot exceed 30 characters.
- `trim: true`: Removes leading and trailing whitespace.
- `match`: Checks whether email follows the specified regular expression.
- `enum`: Restricts department to the listed values.

Note: The email regular expression is a basic format check, not complete email verification.

## 4. Number Validation

Mongoose provides `min` and `max` validators for numeric fields.

```javascript
const employeeSchema = new mongoose.Schema({
    age: {
        type: Number,
        required: true,
        min: [18, "Employee must be at least 18 years old"],
        max: [60, "Employee age cannot exceed 60"]
    },

    salary: {
        type: Number,
        required: true,
        min: [0, "Salary cannot be negative"]
    }
});
```

Valid data:

```javascript
{
    age: 25,
    salary: 50000
}
```

Invalid data:

```javascript
{
    age: 15,
    salary: -5000
}
```

Mongoose rejects values that fail the configured numeric validators.

## 5. Enum Validation

`enum` is used when a field should accept only predefined values.

```javascript
department: {
    type: String,
    enum: {
        values: ["IT", "HR", "Finance", "Sales"],
        message: "{VALUE} is not a valid department"
    }
}
```

Valid:

```javascript
{
    department: "IT"
}
```

Invalid:

```javascript
{
    department: "Marketing"
}
```

### Real-World Use Cases

- User roles: Admin, Manager, Employee.
- Order statuses: Pending, Processing, Delivered.
- Payment statuses: Success, Failed, Pending.
- Employee departments: IT, HR, Finance, Sales.
- Account types: Savings, Current.

## 6. Custom Validation

Sometimes built-in validators are not sufficient. We can create our own validation logic using the `validate` property.

### Example: Salary Validation

Requirement: Employee salary must be positive and divisible by 100.

```javascript
salary: {
    type: Number,
    required: true,

    validate: {
        validator: function(value) {
            return value > 0 && value % 100 === 0;
        },

        message: "Salary must be positive and divisible by 100"
    }
}
```

Valid:

```javascript
{
    salary: 50000
}
```

Invalid:

```javascript
{
    salary: 50550
}
```

### How Custom Validation Works

1. Mongoose receives the salary value.
2. It executes the custom `validator` function.
3. If the function returns `true`, validation passes.
4. If it returns `false`, Mongoose generates a validation error.

### Important

For document validation, a normal function can access the document through `this`.

```javascript
validate: {
    validator: function(value) {
        return value > 0;
    },
    message: "Value must be positive"
}
```

Arrow functions do not have their own `this` binding. Use a normal function when you need the document context.

## 7. Asynchronous Custom Validation

Sometimes validation requires checking information from another source, such as the database.

Example: Before registering an employee, we want to check whether the employee code already exists.

```javascript
employeeCode: {
    type: String,
    required: true,

    validate: {
        validator: async function(value) {
            const existingEmployee = await mongoose
                .model("Employee")
                .findOne({ employeeCode: value });

            return !existingEmployee;
        },

        message: "Employee code already exists"
    }
}
```

The validator returns:

- `true` when no employee with that code exists.
- `false` when the code is already used.

### How It Works

1. A new employee registration request arrives.
2. Mongoose executes the asynchronous validator.
3. The validator searches MongoDB for the employee code.
4. If the code already exists, validation fails.
5. Otherwise, validation passes.

### Important: Async Validation vs Unique Index

For actual uniqueness, prefer a MongoDB unique index:

```javascript
employeeSchema.index(
    { employeeCode: 1 },
    { unique: true }
);
```

An asynchronous validator alone cannot guarantee uniqueness because two requests might check the same code at the same time and both pass.

A unique index protects against concurrent duplicate inserts.

## 8. Update Validation

This is an important Mongoose concept.

Consider this schema:

```javascript
age: {
    type: Number,
    min: 18,
    max: 60
}
```

When creating a document:

```javascript
await Employee.create({
    name: "Arun",
    age: 25
});
```

Mongoose validates the document automatically.

However, consider this update:

```javascript
await Employee.findByIdAndUpdate(
    employeeId,
    {
        age: 10
    }
);
```

By default, update validators are disabled for common update methods such as `findByIdAndUpdate()`.

We should enable them using `runValidators: true`.

```javascript
await Employee.findByIdAndUpdate(
    employeeId,
    {
        age: 10
    },
    {
        new: true,
        runValidators: true
    }
);
```

Now Mongoose applies the relevant update validators and rejects the invalid age.

### Important Options

| Option | Purpose |
|---|---|
| `new: true` | Returns the updated document |
| `runValidators: true` | Enables applicable schema validators during the update |

### Validation Behaviour

| Operation | Validation |
|---|---|
| `document.save()` | Enabled by default |
| `Model.create()` | Enabled by default |
| `findByIdAndUpdate()` | Disabled by default |
| `updateOne()` | Disabled by default |
| `updateMany()` | Disabled by default |

For supported update operations, use `runValidators: true` when schema validation is required.

Note: Update validators generally validate only the updated paths and have some differences from full document validation.

## 9. Manual Validation Using validate()

Mongoose allows us to validate a document manually without saving it.

```javascript
const employee = new Employee({
    name: "Arun",
    age: 15,
    department: "IT"
});

try {
    await employee.validate();

    console.log("Validation successful");
} catch (error) {
    console.log("Validation failed:", error.message);
}
```

### Important Points

- `validate()` checks the document against the schema.
- It does not save the document to MongoDB.
- If validation fails, it throws a `ValidationError`.

### validateSync()

We can also perform synchronous validation.

```javascript
const error = employee.validateSync();

if (error) {
    console.log(error.message);
}
```

### validate() vs validateSync()

| `validate()` | `validateSync()` |
|---|---|
| Asynchronous | Synchronous |
| Supports async validators | Does not execute async validators |
| Returns a Promise | Returns validation error or undefined |

## 10. Understanding Validation Errors

When validation fails, Mongoose generates a `ValidationError`.

Example:

```javascript
try {
    await Employee.create({
        name: "Ar",
        age: 15,
        department: "Marketing"
    });
} catch (error) {
    console.log(error.name);
    console.log(error.message);
}
```

Possible output:

```text
ValidationError
Employee validation failed
```

### Inspect Individual Field Errors

```javascript
try {
    await Employee.create({
        name: "Ar",
        age: 15,
        department: "Marketing"
    });
} catch (error) {
    if (error.name === "ValidationError") {
        for (const field in error.errors) {
            console.log(
                field,
                error.errors[field].message
            );
        }
    }
}
```

Possible output:

```text
name Path `name` is shorter than the minimum allowed length
age Employee age cannot be less than 18
department `Marketing` is not a valid enum value
```

The exact messages depend on the configured schema validators.

## 11. Complete Employee Schema with Validation

Let's combine the validation concepts into one practical schema.

**models/employee.model.js**

```javascript
const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
    {
        employeeCode: {
            type: String,
            required: [true, "Employee code is required"],
            trim: true
        },

        name: {
            type: String,
            required: [true, "Employee name is required"],
            minlength: [3, "Name must contain at least 3 characters"],
            maxlength: [30, "Name cannot exceed 30 characters"],
            trim: true
        },

        email: {
            type: String,
            required: [true, "Email is required"],
            lowercase: true,
            trim: true,
            match: [
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                "Please provide a valid email"
            ]
        },

        age: {
            type: Number,
            required: true,
            min: [18, "Minimum age is 18"],
            max: [60, "Maximum age is 60"]
        },

        department: {
            type: String,
            required: true,
            enum: ["IT", "HR", "Finance", "Sales"]
        },

        salary: {
            type: Number,
            required: true,
            min: [0, "Salary cannot be negative"],
            validate: {
                validator: value => value > 0 && value % 100 === 0,
                message: "Salary must be positive and divisible by 100"
            }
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

employeeSchema.index({ employeeCode: 1 }, { unique: true });
employeeSchema.index({ email: 1 }, { unique: true });

const Employee = mongoose.model("Employee", employeeSchema);

module.exports = Employee;
```

**Important:** Before creating unique indexes on an existing collection, check for and resolve duplicate values. A unique index cannot be created successfully if conflicting duplicate values already exist.

## 12. Mongoose Validation vs Pydantic Validation

Since we have also learned FastAPI and Pydantic, let's compare them.

| Mongoose | Pydantic |
|---|---|
| Used with MongoDB and Node.js | Commonly used with FastAPI and Python |
| Validation rules defined in Schema | Validation rules defined in BaseModel |
| `required`, `min`, `max`, `enum` | `Field`, type hints and validators |
| `ValidationError` | `ValidationError` |
| `runValidators: true` for supported updates | Validation occurs when data is validated into a model |

### Pydantic Example

```python
from pydantic import BaseModel, Field, EmailStr

class Employee(BaseModel):
    name: str = Field(min_length=3, max_length=30)
    email: EmailStr
    age: int = Field(ge=18, le=60)
    salary: float = Field(ge=0)
```

Both libraries help prevent invalid data, but they operate in different parts of an application.

## 13. Important Validation Concepts

| Concept | Purpose |
|---|---|
| `required` | Makes a field mandatory |
| `minlength` | Minimum string length |
| `maxlength` | Maximum string length |
| `min` | Minimum numeric value |
| `max` | Maximum numeric value |
| `enum` | Restricts allowed values |
| `match` | Checks a string against a regular expression |
| `validate` | Defines custom validation |
| `runValidators` | Enables validators for supported update operations |
| `validate()` | Manually validates a document |
| `validateSync()` | Performs synchronous validation |

### Important Points to Remember

1. Mongoose validation is not a replacement for request validation.
2. Validate incoming API data before performing database operations.
3. `unique: true` is not a Mongoose validator; it creates a unique index.
4. MongoDB collection-level validation can protect writes made outside Mongoose, such as through Compass or mongosh.
5. Never depend only on frontend validation. Backend validation is essential.

## 14. Practical Exercise

Build an Employee Registration API with the following validation rules.

| Field | Validation |
|---|---|
| employeeCode | Required and unique |
| name | Required, minimum 3 characters |
| email | Required, valid format and unique |
| age | Between 18 and 60 |
| department | IT, HR, Finance or Sales |
| salary | Required, positive and divisible by 100 |
| isActive | Default true |

### Tasks

1. Implement the complete Employee Schema.
2. Test missing required fields.
3. Test invalid email formats.
4. Test minimum and maximum age.
5. Test invalid department values.
6. Test negative salary.
7. Implement a custom salary validator.
8. Test duplicate employee codes and emails.
9. Implement update validation using `runValidators: true`.
10. Return meaningful validation errors from your Express API.

Use Postman to test the API and MongoDB Compass to verify the saved documents.

## 15. Interview Questions

**1. What is Mongoose validation?**

It checks whether document data satisfies the validation rules defined in a Mongoose Schema.

**2. What is the difference between required and enum?**

`required` ensures that a field has a value. `enum` restricts the field to predefined values.

**3. What is the difference between min and minlength?**

`min` validates numeric values. `minlength` validates string length.

**4. How do you implement custom validation?**

Using the `validate` property with a custom function that returns true or false.

**5. What is asynchronous validation?**

Validation that performs asynchronous work, such as checking whether a value already exists in the database.

**6. Why do we use runValidators?**

It enables schema validators for supported update operations, which are disabled by default.

**7. What is the difference between validate() and validateSync()?**

`validate()` is asynchronous and supports async validators. `validateSync()` is synchronous and does not execute async validators.

**8. Is unique a validator in Mongoose?**

No. It is an index declaration that creates a MongoDB unique index.

**9. Does Mongoose validation protect writes from MongoDB Compass?**

No. Mongoose validation applies to writes performed through Mongoose. Use MongoDB collection-level validation for database-level protection.

**10. What happens when validation fails?**

Mongoose throws a `ValidationError`, and the document is not saved.

## 16. Lesson 44 Summary

- Learned why validation is important in backend applications.
- Practiced required, string, number and enum validation.
- Implemented custom and asynchronous validators.
- Understood update validation using `runValidators`.
- Learned manual validation using `validate()` and `validateSync()`.
- Understood how to inspect and handle validation errors.
- Compared Mongoose validation with Pydantic.
- Built a complete Employee Schema with validation rules.

**Next Lesson: Lesson 45 – Mongoose Middleware / Hooks**

We will learn how to execute functions automatically before or after database operations, with practical examples such as password hashing and logging.