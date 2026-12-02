# Lesson 41: Mongoose Schema

## 1. What is a Mongoose Schema?

A **Mongoose Schema** defines the structure, data types, default values, and validation rules for documents in a MongoDB collection.

Example:

```javascript
const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
    name: String,
    age: Number,
    email: String,
    department: String,
    salary: Number,
    isActive: Boolean
});
```

Example document:

```javascript
{
    name: "Arun",
    age: 25,
    email: "arun@example.com",
    department: "IT",
    salary: 35000,
    isActive: true
}
```

**Important:** MongoDB itself is schema-flexible. A Mongoose schema enforces rules when your application writes through Mongoose. It does not automatically enforce those rules for writes made directly through Compass, `mongosh`, or another application. For database-wide enforcement, MongoDB supports collection-level schema validation.

---

## 2. Why Do We Need Schemas?

Without a schema, an application can insert documents with different structures and data types.

Example:

```javascript
{
    name: "Arun",
    age: 25,
    salary: 35000
}
```

Another document:

```javascript
{
    employeeName: "Priya",
    age: "twenty-four",
    salary: "30000"
}
```

Another document:

```javascript
{
    name: 100,
    age: "invalid"
}
```

This creates inconsistent data.

Mongoose schemas help maintain consistency through:

1. Schema definition.
2. Data type validation.
3. Required field validation.
4. Default values.
5. Custom validation.
6. Model-based database operations.

---

## 3. Mongoose Schema Data Types

Mongoose provides different schema types.

| Schema Type | Example | Purpose |
|---|---|---|
| String | `name: String` | Text |
| Number | `age: Number` | Numeric values |
| Boolean | `isActive: Boolean` | True or false |
| Date | `joiningDate: Date` | Date and time |
| ObjectId | `mongoose.Schema.Types.ObjectId` | Reference to another document |
| Array | `skills: [String]` | Multiple values |
| Mixed | `mongoose.Schema.Types.Mixed` | Flexible values |
| Buffer | `file: Buffer` | Binary data |

### Example

```javascript
const employeeSchema = new mongoose.Schema({
    name: String,
    age: Number,
    isActive: Boolean,
    joiningDate: Date,
    skills: [String],
    departmentId: mongoose.Schema.Types.ObjectId
});
```

### Nested Objects

```javascript
const employeeSchema = new mongoose.Schema({
    name: String,

    address: {
        city: String,
        state: String,
        pincode: Number
    },

    projects: [
        {
            name: String,
            technology: String
        }
    ]
});
```

---

## 4. Schema Field Options

Instead of defining only a data type, we can configure additional rules for every field.

Example:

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
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    salary: {
        type: Number,
        default: 25000
    }
});
```

### 4.1 type

Defines the data type.

```javascript
age: {
    type: Number
}
```

### 4.2 required

Makes a field mandatory during validation.

```javascript
name: {
    type: String,
    required: true
}
```

### 4.3 default

Provides a default value if the field is not supplied.

```javascript
salary: {
    type: Number,
    default: 25000
}
```

### 4.4 min and max

Used for numeric validation.

```javascript
age: {
    type: Number,
    min: 18,
    max: 60
}
```

### 4.5 minlength and maxlength

Used for string length validation.

```javascript
name: {
    type: String,
    minlength: 3,
    maxlength: 30
}
```

### 4.6 enum

Restricts a field to predefined values.

```javascript
department: {
    type: String,
    enum: ["IT", "HR", "Finance", "Sales"]
}
```

If a user sends `"Marketing"`, validation fails because it is not in the allowed list.

---

## 5. More Important Schema Options

### 5.1 trim

Removes unnecessary spaces from the beginning and end of a string.

```javascript
name: {
    type: String,
    trim: true
}
```

Input:

```javascript
{
    name: "  Arun  "
}
```

Stored value:

```javascript
{
    name: "Arun"
}
```

### 5.2 lowercase

Converts a string to lowercase.

```javascript
email: {
    type: String,
    lowercase: true
}
```

Input:

```javascript
{
    email: "ARUN@GMAIL.COM"
}
```

Stored value:

```javascript
{
    email: "arun@gmail.com"
}
```

### 5.3 uppercase

Converts a string to uppercase.

```javascript
department: {
    type: String,
    uppercase: true
}
```

### 5.4 match

Validates a string using a regular expression.

```javascript
email: {
    type: String,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
}
```

This checks the basic email format but does not verify that the email address exists.

### 5.5 immutable

Prevents a field from being changed through normal Mongoose operations after the document is created.

```javascript
employeeCode: {
    type: String,
    immutable: true
}
```

Useful for employee codes and registration numbers.

This is an application-level rule, not a security boundary against direct database writes.

---

## 6. Unique Option

Example:

```javascript
email: {
    type: String,
    unique: true
}
```

This instructs Mongoose to create a MongoDB unique index.

MongoDB prevents two documents from having the same indexed email value.

If another document uses the same email, MongoDB rejects the write with a duplicate key error.

### Important Difference

| Option | Purpose |
|---|---|
| `required: true` | Mongoose validation |
| `min: 18` | Mongoose validation |
| `unique: true` | Creates a MongoDB unique index |

**Important:** `unique: true` is not a Mongoose validator. Duplicate key errors must be handled separately.

---

## 7. Schema-Level Options

Mongoose also allows configuration for the entire schema.

### 7.1 timestamps

Automatically manages `createdAt` and `updatedAt`.

```javascript
const employeeSchema = new mongoose.Schema(
    {
        name: String,
        email: String,
        salary: Number
    },
    {
        timestamps: true
    }
);
```

Example stored document:

```javascript
{
    name: "Arun",
    email: "arun@gmail.com",
    salary: 35000,
    createdAt: ISODate("2026-12-02T10:00:00Z"),
    updatedAt: ISODate("2026-12-02T10:00:00Z")
}
```

The dates are illustrative.

### 7.2 collection

Explicitly specifies the MongoDB collection name.

```javascript
const employeeSchema = new mongoose.Schema(
    {
        name: String,
        age: Number
    },
    {
        collection: "employees"
    }
);
```

### 7.3 versionKey

Mongoose adds a version field called `__v` by default.

```javascript
{
    name: "Arun",
    age: 25,
    __v: 0
}
```

Disable it:

```javascript
const employeeSchema = new mongoose.Schema(
    {
        name: String
    },
    {
        versionKey: false
    }
);
```

The version key is used by Mongoose for document versioning and can be relevant to concurrency control.

---

## 8. Complete Real-World Employee Schema

```javascript
const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
    {
        employeeCode: {
            type: String,
            required: true,
            unique: true,
            immutable: true,
            trim: true
        },

        name: {
            type: String,
            required: true,
            trim: true,
            minlength: 3,
            maxlength: 50
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        },

        age: {
            type: Number,
            required: true,
            min: 18,
            max: 60
        },

        department: {
            type: String,
            required: true,
            enum: ["IT", "HR", "Finance", "Sales"]
        },

        salary: {
            type: Number,
            min: 0,
            default: 25000
        },

        isActive: {
            type: Boolean,
            default: true
        },

        skills: {
            type: [String],
            default: []
        },

        address: {
            city: String,
            state: String,
            pincode: String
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
```

This schema provides:

- Field data types.
- Required fields.
- Default values.
- String validation.
- Numeric validation.
- Enum validation.
- Unique indexes.
- Nested documents.
- Array fields.
- Automatic timestamps.

---

## 9. What is Type Casting in Mongoose?

Mongoose attempts to convert values into the data types defined in the schema.

Schema:

```javascript
age: {
    type: Number
}
```

Input:

```javascript
{
    age: "25"
}
```

Mongoose can convert `"25"` into the number `25`.

This process is called **type casting**.

However:

```javascript
{
    age: "twenty-five"
}
```

Mongoose cannot convert this value into a valid number. It produces a `CastError` during casting or validation.

Example:

```javascript
const employee = new Employee({
    employeeCode: "EMP101",
    name: "Arun",
    email: "arun@gmail.com",
    age: "twenty-five",
    department: "IT"
});

await employee.save();
```

### Type Casting vs Validation

| Type Casting | Validation |
|---|---|
| Converts values into expected types | Checks whether values satisfy schema rules |
| `"25"` can become `25` | Age must satisfy `min` and `max` |
| May produce `CastError` | May produce `ValidationError` |

---

## 10. Nested Objects and Arrays in Schema

### Nested Object

```javascript
const employeeSchema = new mongoose.Schema({
    name: String,

    address: {
        city: String,
        state: String,
        country: String
    }
});
```

Example:

```javascript
{
    name: "Arun",
    address: {
        city: "Chennai",
        state: "Tamil Nadu",
        country: "India"
    }
}
```

### Array of Strings

```javascript
const employeeSchema = new mongoose.Schema({
    name: String,
    skills: [String]
});
```

Example:

```javascript
{
    name: "Arun",
    skills: ["Node.js", "MongoDB", "Angular"]
}
```

### Array of Objects

```javascript
const employeeSchema = new mongoose.Schema({
    name: String,

    projects: [
        {
            name: String,
            technology: String,
            duration: Number
        }
    ]
});
```

Example:

```javascript
{
    name: "Arun",
    projects: [
        {
            name: "Expense Tracker",
            technology: "Node.js",
            duration: 6
        },
        {
            name: "Admin Dashboard",
            technology: "Angular",
            duration: 4
        }
    ]
}
```

---

## 11. Mongoose Validation vs Pydantic Validation

| Mongoose | Pydantic |
|---|---|
| Schema defines document structure | Model defines data structure |
| `required` | Required fields |
| `min` / `max` | `Field(ge=..., le=...)` |
| `enum` | Python Enum / Literal |
| `match` | Pattern validation |
| Type casting | Type conversion and validation |
| Validates Mongoose document operations | Validates input and output data |

### Pydantic Example

```python
from pydantic import BaseModel, Field

class Employee(BaseModel):
    name: str
    age: int = Field(ge=18, le=60)
    salary: float = Field(default=25000, ge=0)
```

### Mongoose Example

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
    },

    salary: {
        type: Number,
        min: 0,
        default: 25000
    }
});
```

Both provide structured data validation, but operate in different environments and stages of application processing.

---

## 12. Practical Exercise

Create an Employee Schema.

**Database:** `company`

**Collection:** `employees`

### Requirements

| Field | Type | Validation |
|---|---|---|
| employeeCode | String | Required, unique |
| name | String | Required, minimum 3 characters |
| email | String | Required, unique, lowercase |
| age | Number | Minimum 18, maximum 60 |
| department | String | IT, HR, Finance, Sales |
| salary | Number | Default 25000, minimum 0 |
| isActive | Boolean | Default true |
| skills | Array | Array of strings |
| joiningDate | Date | Default current date |
| address | Object | city, state, country |

### Tasks

1. Create `employee.js`.
2. Define the Employee Schema.
3. Enable timestamps.
4. Create the Employee Model.
5. Insert an employee document.
6. Try inserting an employee without a name.
7. Try inserting an employee with age 15.
8. Try inserting an invalid department.
9. Try inserting another employee with an existing email.
10. Observe the validation and duplicate key errors.

### Test Data

```javascript
{
    employeeCode: "EMP101",
    name: "Arun",
    email: "ARUN@GMAIL.COM",
    age: 25,
    department: "IT",
    salary: 35000,
    skills: ["Node.js", "MongoDB"],
    address: {
        city: "Chennai",
        state: "Tamil Nadu",
        country: "India"
    }
}
```

### Important Testing Notes

- Mongoose validation normally runs when saving a document.
- Update operations do not run update validators by default. Enable them using `{ runValidators: true }`.
- Unique index creation can be asynchronous. Ensure the index exists before testing duplicate values.
- `unique: true` does not replace `required: true`.

---

## 13. Interview Questions

1. What is a Mongoose Schema?
2. Why do we need schemas in Mongoose?
3. What are the different schema data types?
4. What is the difference between `required` and `default`?
5. What is the purpose of `enum`?
6. What is the difference between `min` and `minlength`?
7. What is the purpose of `trim` and `lowercase`?
8. What is the difference between `unique` and `required`?
9. Is `unique` a Mongoose validator?
10. What are Mongoose timestamps?
11. What is type casting?
12. What is the difference between type casting and validation?
13. How do you define nested objects in a schema?
14. How do you define arrays of objects?
15. What is the `__v` field?
16. What is the difference between Mongoose validation and MongoDB schema validation?

---

## 14. Lesson 41 Summary

In this lesson, we learned:

- What a Mongoose Schema is and why it is required.
- Mongoose schema data types.
- Field options such as `required`, `default`, `min`, `max`, and `enum`.
- String options such as `trim`, `lowercase`, `uppercase`, and `match`.
- The difference between `unique` and validation.
- Schema-level options such as `timestamps`, `collection`, and `versionKey`.
- Creating a complete Employee Schema.
- Type casting and validation.
- Nested objects and arrays in schemas.
- Mongoose validation vs Pydantic validation.

### Important Concepts to Remember

| Concept | Purpose |
|---|---|
| Schema | Defines document structure |
| `required` | Makes a field mandatory |
| `default` | Provides a default value |
| `enum` | Restricts allowed values |
| `min` / `max` | Numeric validation |
| `minlength` / `maxlength` | String length validation |
| `trim` | Removes surrounding spaces |
| `lowercase` | Converts strings to lowercase |
| `match` | Validates using a regular expression |
| `unique` | Creates a unique index |
| `timestamps` | Automatically manages createdAt and updatedAt |
| Type casting | Converts values into expected types |

### Final Takeaway

A Mongoose Schema defines the structure and rules of your MongoDB documents. It helps maintain consistent data and makes Node.js application development easier.