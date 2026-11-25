# Lesson 26 – Schema Validation in MongoDB

## 1. What is Schema Validation?

Schema Validation is a MongoDB feature that allows us to define rules for documents before they are inserted or updated.

MongoDB is schema-flexible by default, meaning documents in the same collection can have different structures and data types.

Schema validation helps maintain consistent document structures.

We can define:

- Required fields.
- Data types.
- Minimum and maximum values.
- String length.
- Allowed values.
- Validation rules for nested objects and arrays.

## 2. What is `$jsonSchema`?

MongoDB uses the `$jsonSchema` operator to define document validation rules using JSON Schema.

### Create a Collection with Validation

```javascript
db.createCollection("employees", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["name", "age", "email"],
            properties: {
                name: {
                    bsonType: "string",
                    description: "Name must be a string"
                },
                age: {
                    bsonType: "int",
                    minimum: 18,
                    description: "Age must be at least 18"
                },
                email: {
                    bsonType: "string",
                    description: "Email must be a string"
                }
            }
        }
    }
})
```

### Understanding the Properties

| Property | Purpose |
|---|---|
| `validator` | Defines validation rules |
| `$jsonSchema` | Uses JSON Schema validation |
| `bsonType` | Specifies expected BSON data type |
| `required` | Lists mandatory fields |
| `properties` | Defines rules for individual fields |
| `minimum` | Specifies minimum numeric value |
| `description` | Documents the validation rule |

**Important:** MongoDB uses `bsonType`, not `type`, in its `$jsonSchema` validation syntax.

## 3. Insert Valid Documents

```javascript
db.employees.insertOne({
    name: "Arun",
    age: 25,
    email: "arun@example.com"
})
```

The document is inserted successfully because all validation rules are satisfied.

## 4. Insert Invalid Documents

### Example 1: Missing Required Field

```javascript
db.employees.insertOne({
    name: "Priya",
    age: 23
})
```

**Result:** Rejected because the required `email` field is missing.

### Example 2: Incorrect Data Type

```javascript
db.employees.insertOne({
    name: 123,
    age: 25,
    email: "arun@example.com"
})
```

**Result:** Rejected because `name` must be a string.

### Example 3: Age Below Minimum

```javascript
db.employees.insertOne({
    name: "Vijay",
    age: 15,
    email: "vijay@example.com"
})
```

**Result:** Rejected because age must be at least 18.

## 5. Additional Validation Rules

MongoDB supports several additional validation rules.

```javascript
db.createCollection("students", {
    validator: {
        $jsonSchema: {
            bsonType: "object",

            required: [
                "name",
                "age",
                "email",
                "department"
            ],

            properties: {
                name: {
                    bsonType: "string",
                    minLength: 3,
                    maxLength: 50
                },

                age: {
                    bsonType: "int",
                    minimum: 18,
                    maximum: 60
                },

                email: {
                    bsonType: "string",
                    pattern: "^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$"
                },

                department: {
                    bsonType: "string",
                    enum: ["IT", "HR", "Finance"]
                }
            }
        }
    }
})
```

### Validation Properties

| Rule | Purpose |
|---|---|
| `minLength` | Minimum string length |
| `maxLength` | Maximum string length |
| `minimum` | Minimum numeric value |
| `maximum` | Maximum numeric value |
| `enum` | Restricts allowed values |
| `pattern` | Validates strings using a regular expression |

### Valid Document

```javascript
db.students.insertOne({
    name: "Arun",
    age: 25,
    email: "arun@example.com",
    department: "IT"
})
```

### Invalid Department

```javascript
db.students.insertOne({
    name: "Priya",
    age: 23,
    email: "priya@example.com",
    department: "Marketing"
})
```

**Result:** Rejected because `Marketing` is not included in the allowed `enum` values.

**Note:** The email pattern is a basic format check, not complete email-address verification.

## 6. Validating Nested Documents

MongoDB also supports validation for embedded documents.

```javascript
db.createCollection("employee_profiles", {
    validator: {
        $jsonSchema: {
            bsonType: "object",

            required: ["name", "address"],

            properties: {
                name: {
                    bsonType: "string"
                },

                address: {
                    bsonType: "object",

                    required: ["city", "pincode"],

                    properties: {
                        city: {
                            bsonType: "string"
                        },

                        pincode: {
                            bsonType: "string",
                            pattern: "^[0-9]{6}$"
                        }
                    }
                }
            }
        }
    }
})
```

### Valid Document

```javascript
db.employee_profiles.insertOne({
    name: "Arun",

    address: {
        city: "Chennai",
        pincode: "600001"
    }
})
```

### Invalid Document

```javascript
db.employee_profiles.insertOne({
    name: "Arun",

    address: {
        city: "Chennai",
        pincode: "60001"
    }
})
```

**Result:** Rejected because the pincode must contain exactly six digits.

The `required` rule inside `address` makes both `city` and `pincode` mandatory whenever the address object is present.

## 7. Validating Arrays

We can validate arrays and their individual elements.

Example: Every skill must be a string.

```javascript
db.createCollection("skill_students", {
    validator: {
        $jsonSchema: {
            bsonType: "object",

            required: ["name", "skills"],

            properties: {
                name: {
                    bsonType: "string"
                },

                skills: {
                    bsonType: "array",

                    items: {
                        bsonType: "string"
                    }
                }
            }
        }
    }
})
```

### Valid Document

```javascript
db.skill_students.insertOne({
    name: "Arun",
    skills: ["Node.js", "MongoDB", "Angular"]
})
```

### Invalid Document

```javascript
db.skill_students.insertOne({
    name: "Arun",
    skills: ["Node.js", 123, "Angular"]
})
```

**Result:** Rejected because every array element must be a string.

## 8. Validation Level

MongoDB provides three validation levels.

| Validation level | Meaning |
|---|---|
| `strict` | Applies validation to all inserts and updates |
| `moderate` | Applies validation to new documents and updates of documents that already satisfy validation |
| `off` | Disables validation |

### Strict Example

```javascript
db.createCollection("strict_students", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["name"],
            properties: {
                name: {
                    bsonType: "string"
                }
            }
        }
    },
    validationLevel: "strict"
})
```

This is the default validation level.

### Moderate Example

```javascript
db.createCollection("moderate_students", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["name"],
            properties: {
                name: {
                    bsonType: "string"
                }
            }
        }
    },
    validationLevel: "moderate"
})
```

Moderate validation is useful when a collection already contains older documents that do not satisfy newly introduced rules.

- An existing document without `name` can still be updated.
- A new document without `name` is rejected.
- An existing document that already satisfies validation must continue to satisfy it after an update.

## 9. Validation Action

Validation action controls what MongoDB does when a document violates validation rules.

| Action | Meaning |
|---|---|
| `error` | Rejects invalid documents |
| `warn` | Allows invalid documents but logs a warning |

### Error Example

```javascript
db.createCollection("error_students", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["name"],
            properties: {
                name: {
                    bsonType: "string"
                }
            }
        }
    },
    validationAction: "error"
})
```

If a document violates the rules, MongoDB rejects the write.

### Warn Example

```javascript
db.createCollection("warning_students", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["name"],
            properties: {
                name: {
                    bsonType: "string"
                }
            }
        }
    },
    validationAction: "warn"
})
```

If a document violates the rules, MongoDB allows the write and logs a warning.

**Important:**

- `error` is the default validation action.
- `warn` is useful when introducing validation to an existing application gradually.

## 10. Adding Validation to an Existing Collection

We can add validation to an existing collection using the `collMod` command.

There is no need to delete and recreate the collection.

```javascript
db.runCommand({
    collMod: "employees",

    validator: {
        $jsonSchema: {
            bsonType: "object",

            required: ["name", "age"],

            properties: {
                name: {
                    bsonType: "string"
                },

                age: {
                    bsonType: "int",
                    minimum: 18
                }
            }
        }
    },

    validationLevel: "strict",
    validationAction: "error"
})
```

**Important:** Adding validation does not automatically scan and reject all existing documents. The rules are applied during subsequent writes according to the validation level.

## 11. Checking Collection Validation Rules

Use `getCollectionInfos()` to inspect collection configuration.

```javascript
db.getCollectionInfos({
    name: "employees"
})
```

This returns information about the collection, including its validator configuration.

## 12. Bypassing Schema Validation

MongoDB supports the `bypassDocumentValidation` option for certain write operations.

```javascript
db.employees.insertOne(
    {
        name: 123,
        age: 15,
        email: 100
    },
    {
        bypassDocumentValidation: true
    }
)
```

This can insert a document even though it violates the collection's validation rules, provided the user has the required database privileges.

**Important:** Use this option carefully because it can introduce inconsistent data into the database.

## 13. MongoDB Validation vs Pydantic Validation

### Pydantic Example

```python
from pydantic import BaseModel, Field, EmailStr

class EmployeeCreate(BaseModel):
    name: str
    age: int = Field(ge=18)
    email: EmailStr
```

Pydantic validates incoming application payloads.

### MongoDB Schema Validation

```javascript
db.createCollection("employees", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["name", "age", "email"],
            properties: {
                name: {
                    bsonType: "string"
                },
                age: {
                    bsonType: "int",
                    minimum: 18
                },
                email: {
                    bsonType: "string"
                }
            }
        }
    }
})
```

MongoDB validates documents at the database level.

| Pydantic | MongoDB Schema Validation |
|---|---|
| Application-level validation | Database-level validation |
| Validates incoming payloads | Validates inserted and updated documents |
| Used in FastAPI request schemas | Configured on MongoDB collections |
| Can perform application-specific validation | Enforces database document rules |

**Best practice:** Use both when appropriate. Application validation provides clear API errors, while database validation protects data from invalid writes through other application paths.

## 14. Practical Exercise – Employee Management System

Create a collection named `employee_validation`.

### Requirements

| Field | Data type | Validation |
|---|---|---|
| `name` | String | Required, minimum 3 characters |
| `age` | Integer | Required, 18–60 |
| `email` | String | Required, basic email pattern |
| `salary` | Number | Required, minimum 0 |
| `department` | String | IT, HR, Finance |
| `skills` | Array | Every element must be a string |
| `address` | Object | Must contain city and pincode |

### Tasks

1. Create the collection with `$jsonSchema`.
2. Insert a valid employee.
3. Try inserting an employee without an email.
4. Try inserting an employee with age 15.
5. Try inserting an employee with an invalid department.
6. Try inserting an employee with a number inside the skills array.
7. Test `validationLevel: "strict"`.
8. Test `validationLevel: "moderate"` using a collection with existing invalid documents.
9. Add validation to an existing collection using `collMod`.
10. Inspect validation rules using `getCollectionInfos()`.

## 15. Interview Questions

**1. What is schema validation in MongoDB?**

Schema validation defines rules that documents must satisfy before they are inserted or updated.

**2. What is `$jsonSchema`?**

It is a MongoDB operator used to define document validation rules based on JSON Schema.

**3. What is the purpose of `bsonType`?**

It specifies the expected BSON data type of a field.

**4. What is the difference between `required` and `properties`?**

`required` specifies which fields must exist, whereas `properties` defines validation rules for individual fields.

**5. What is `enum`?**

`enum` restricts a field to a predefined set of allowed values.

**6. What is the difference between `strict` and `moderate` validation levels?**

Strict validates all inserts and updates. Moderate validates new documents and updates to documents that already satisfy validation.

**7. What is `validationAction`?**

It controls whether invalid documents are rejected (`error`) or allowed with a warning (`warn`).

**8. How can we add validation to an existing collection?**

Using the `collMod` command.

**9. Can we bypass schema validation?**

Yes. Certain write operations support `bypassDocumentValidation: true`, subject to database privileges.

**10. Does MongoDB validate all existing documents immediately after adding a validator?**

No. Validation is applied during subsequent writes according to the configured validation level.

## 16. Key Takeaways

- MongoDB is schema-flexible by default.
- Schema validation helps maintain consistent document structures.
- `$jsonSchema` defines validation rules.
- `bsonType` specifies expected BSON data types.
- `required`, `minimum`, `maximum`, `enum`, and `pattern` define field constraints.
- Validation supports nested documents and arrays.
- `validationLevel` controls when validation is applied.
- `validationAction` controls how MongoDB handles invalid documents.
- `collMod` adds or modifies validation rules on existing collections.
- Pydantic and MongoDB validation work at different layers and can complement each other.

---

**Status:** Covered MongoDB schema validation, `$jsonSchema`, field constraints, nested document and array validation, validation levels, validation actions, `collMod`, and Pydantic comparison.