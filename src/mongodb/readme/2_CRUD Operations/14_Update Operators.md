# Lesson 14 – Update Operators in MongoDB

## 1. Introduction

Update operators are special MongoDB operators used to modify existing document fields without replacing the entire document.

MongoDB provides operators for:

- Updating field values.
- Incrementing and decrementing numbers.
- Multiplying values.
- Removing fields.
- Renaming fields.
- Adding elements to arrays.
- Removing elements from arrays.

---

## 2. Practice Collection

We created a separate collection for this lesson:

`student_management.update_operator_students`

### Sample Data

```javascript
db.update_operator_students.insertMany([
    {
        name: "Arun",
        age: 21,
        department: "IT",
        marks: 85,
        fees: 10000,
        skills: ["JavaScript", "Node.js"],
        status: "Active"
    },
    {
        name: "Priya",
        age: 23,
        department: "CSE",
        marks: 92,
        fees: 12000,
        skills: ["Python", "MongoDB"],
        status: "Active"
    },
    {
        name: "Vijay",
        age: 20,
        department: "ECE",
        marks: 78,
        fees: 8000,
        skills: ["C", "Embedded"],
        status: "Active"
    }
])
```

---

## 3. `$set` – Set or Modify a Field

`$set` changes an existing field's value or creates a new field if it doesn't exist.

### Example: Update Existing Field

```javascript
db.update_operator_students.updateOne(
    { name: "Arun" },
    {
        $set: {
            marks: 90
        }
    }
)
```

### Example: Add a New Field

```javascript
db.update_operator_students.updateOne(
    { name: "Arun" },
    {
        $set: {
            city: "Chennai"
        }
    }
)
```

### Example: Update Multiple Fields

```javascript
db.update_operator_students.updateOne(
    { name: "Arun" },
    {
        $set: {
            marks: 95,
            city: "Chennai"
        }
    }
)
```

---

## 4. `$inc` – Increment or Decrement

`$inc` increases or decreases a numeric field by a specified amount.

### Example: Increase Marks by 5

```javascript
db.update_operator_students.updateOne(
    { name: "Arun" },
    {
        $inc: {
            marks: 5
        }
    }
)
```

### Example: Increase Fees by 1000

```javascript
db.update_operator_students.updateOne(
    { name: "Arun" },
    {
        $inc: {
            fees: 1000
        }
    }
)
```

### Example: Decrease Marks by 5

```javascript
db.update_operator_students.updateOne(
    { name: "Arun" },
    {
        $inc: {
            marks: -5
        }
    }
)
```

### Example: Increment Multiple Fields

```javascript
db.update_operator_students.updateOne(
    { name: "Arun" },
    {
        $inc: {
            marks: 5,
            fees: 500
        }
    }
)
```

### Important Notes

- `$inc` works with numeric fields.
- Negative values decrease the field.
- If the field doesn't exist, MongoDB creates it.
- If the field contains a non-numeric value, the operation fails.
- `$inc` is atomic at the single-document level.

---

## 5. `$mul` – Multiply a Numeric Field

`$mul` multiplies a numeric field by a specified value.

### Example: Multiply Fees by 2

```javascript
db.update_operator_students.updateOne(
    { name: "Arun" },
    {
        $mul: {
            fees: 2
        }
    }
)
```

### Example: Multiply Marks by 1.5

```javascript
db.update_operator_students.updateOne(
    { name: "Arun" },
    {
        $mul: {
            marks: 1.5
        }
    }
)
```

If the field doesn't exist, `$mul` creates it with a value of zero.

**Important:** Repeatedly executing `$mul` multiplies the value again.

---

## 6. `$min` – Update Only If the New Value Is Smaller

`$min` updates a field only when the specified value is smaller than the current value.

### Example

```javascript
db.update_operator_students.updateOne(
    { name: "Arun" },
    {
        $min: {
            marks: 80
        }
    }
)
```

| Current Marks | New Value | Result |
|---:|---:|---:|
| 90 | 80 | 80 |
| 70 | 80 | 70 |
| 80 | 80 | 80 |

If the field doesn't exist, `$min` creates it.

---

## 7. `$max` – Update Only If the New Value Is Larger

`$max` updates a field only when the specified value is larger than the current value.

### Example

```javascript
db.update_operator_students.updateOne(
    { name: "Arun" },
    {
        $max: {
            marks: 95
        }
    }
)
```

| Current Marks | New Value | Result |
|---:|---:|---:|
| 90 | 95 | 95 |
| 100 | 95 | 100 |
| 95 | 95 | 95 |

If the field doesn't exist, `$max` creates it.

### `$min` vs `$max`

| Operator | Purpose |
|---|---|
| `$min` | Updates only if the new value is smaller |
| `$max` | Updates only if the new value is larger |

---

## 8. `$unset` – Remove a Field

`$unset` removes a field completely from a document.

### Example: Remove City

```javascript
db.update_operator_students.updateOne(
    { name: "Arun" },
    {
        $unset: {
            city: ""
        }
    }
)
```

### Remove Multiple Fields

```javascript
db.update_operator_students.updateOne(
    { name: "Arun" },
    {
        $unset: {
            city: "",
            status: ""
        }
    }
)
```

The specified fields are removed if they exist.

---

## 9. `$rename` – Rename a Field

`$rename` changes the name of an existing field.

### Example: Rename Department to Dept

```javascript
db.update_operator_students.updateOne(
    { name: "Arun" },
    {
        $rename: {
            department: "dept"
        }
    }
)
```

Before:

```javascript
{
    name: "Arun",
    department: "IT"
}
```

After:

```javascript
{
    name: "Arun",
    dept: "IT"
}
```

### Rename Multiple Fields

```javascript
db.update_operator_students.updateMany(
    {},
    {
        $rename: {
            department: "dept",
            marks: "score"
        }
    }
)
```

This renames `department` to `dept` and `marks` to `score` in all matching documents.

---

## 10. `$push` – Add an Element to an Array

`$push` adds an element to an array. Duplicate values are allowed.

### Example: Add MongoDB to Arun's Skills

```javascript
db.update_operator_students.updateOne(
    { name: "Arun" },
    {
        $push: {
            skills: "MongoDB"
        }
    }
)
```

### Add Multiple Elements Using `$each`

```javascript
db.update_operator_students.updateOne(
    { name: "Arun" },
    {
        $push: {
            skills: {
                $each: ["Python", "Express"]
            }
        }
    }
)
```

`$each` allows us to add multiple array elements in a single operation.

---

## 11. `$addToSet` – Add Unique Elements to an Array

`$addToSet` adds an element only if the same value is not already present in the array.

### Example

```javascript
db.update_operator_students.updateOne(
    { name: "Arun" },
    {
        $addToSet: {
            skills: "MongoDB"
        }
    }
)
```

If MongoDB already exists in the array, it won't be added again.

### Add Multiple Unique Elements

```javascript
db.update_operator_students.updateOne(
    { name: "Arun" },
    {
        $addToSet: {
            skills: {
                $each: ["Python", "Express", "MongoDB"]
            }
        }
    }
)
```

### `$push` vs `$addToSet`

| `$push` | `$addToSet` |
|---|---|
| Adds the value every time | Adds only if the value doesn't already exist |
| Duplicates are allowed | Prevents duplicate values |
| Useful for history and repeated events | Useful for unique skills, tags and categories |

For embedded documents, `$addToSet` compares the entire document, including field order. It does not enforce uniqueness based on one particular field inside the document.

---

## 12. `$pull` – Remove Matching Elements from an Array

`$pull` removes all array elements that match a specified value or condition.

### Example: Remove Node.js

```javascript
db.update_operator_students.updateOne(
    { name: "Arun" },
    {
        $pull: {
            skills: "Node.js"
        }
    }
)
```

### Example: Remove Multiple Values

```javascript
db.update_operator_students.updateOne(
    { name: "Arun" },
    {
        $pull: {
            skills: {
                $in: ["JavaScript", "MongoDB"]
            }
        }
    }
)
```

### Example: Remove Numbers Less Than 60

```javascript
db.students.updateOne(
    { name: "Student" },
    {
        $pull: {
            scores: { $lt: 60 }
        }
    }
)
```

`$pull` removes all elements matching the specified condition.

---

## 13. `$pop` – Remove the First or Last Array Element

`$pop` removes one array element from either end of the array.

- `-1` removes the first element.
- `1` removes the last element.

### Remove the Last Element

```javascript
db.update_operator_students.updateOne(
    { name: "Arun" },
    {
        $pop: {
            skills: 1
        }
    }
)
```

### Remove the First Element

```javascript
db.update_operator_students.updateOne(
    { name: "Arun" },
    {
        $pop: {
            skills: -1
        }
    }
)
```

### `$pull` vs `$pop`

| `$pull` | `$pop` |
|---|---|
| Removes matching elements | Removes first or last element |
| Uses values or conditions | Uses `1` or `-1` |
| Can remove multiple matches | Removes one element from one end |

---

## 14. Update Operators Summary

| Operator | Purpose |
|---|---|
| `$set` | Set or modify field values |
| `$inc` | Increment or decrement |
| `$mul` | Multiply |
| `$min` | Update if new value is smaller |
| `$max` | Update if new value is larger |
| `$unset` | Remove a field |
| `$rename` | Rename a field |
| `$push` | Add an array element |
| `$addToSet` | Add a unique array element |
| `$pull` | Remove matching array elements |
| `$pop` | Remove the first or last array element |

---

## 15. Practical Exercises

Use the `update_operator_students` collection.

1. Increase Arun's marks by 10 using `$inc`.
2. Decrease Vijay's fees by 500 using `$inc`.
3. Multiply Priya's fees by 2 using `$mul`.
4. Set Arun's marks to 80 using `$min`.
5. Set Vijay's marks to 85 using `$max`.
6. Remove the `status` field from Priya using `$unset`.
7. Rename `department` to `dept` for Vijay using `$rename`.
8. Add `"React"` to Arun's skills using `$push`.
9. Add `"MongoDB"` to Arun's skills using `$addToSet`.
10. Add `"Python"` and `"Express"` using `$push` with `$each`.
11. Remove `"C"` from Vijay's skills using `$pull`.
12. Remove the last element from Priya's skills using `$pop`.
13. Remove the first element from Arun's skills using `$pop` with `-1`.
14. Add a new field `experience: 0` to Vijay using `$set`.

---

## 16. Interview Questions

### 1. What is the difference between `$set` and `$inc`?

- `$set` assigns a specific value.
- `$inc` increases or decreases a numeric value by a specified amount.

### 2. What is `$mul`?

`$mul` multiplies a numeric field by a specified value.

### 3. What is the difference between `$min` and `$max`?

- `$min` updates only when the new value is smaller.
- `$max` updates only when the new value is larger.

### 4. What is `$unset`?

`$unset` removes a field from a document.

### 5. What is `$rename`?

`$rename` changes the name of an existing field.

### 6. What is the difference between `$push` and `$addToSet`?

- `$push` allows duplicate elements.
- `$addToSet` prevents adding an already existing equal element.

### 7. What is `$pull`?

`$pull` removes all array elements that match a specified value or condition.

### 8. What is `$pop`?

`$pop` removes the first or last array element.

- `-1` removes the first element.
- `1` removes the last element.

### 9. Can `$inc` create a field if it doesn't exist?

Yes. It creates the field with the specified increment value.

### 10. Can `$push` add multiple elements at once?

Yes. `$push` supports `$each` for adding multiple elements.

---

## 17. Key Takeaways

- Learned `$set`.
- Learned `$inc`.
- Learned `$mul`.
- Learned `$min` and `$max`.
- Learned `$unset`.
- Learned `$rename`.
- Learned `$push`.
- Learned `$addToSet`.
- Learned `$pull`.
- Learned `$pop`.
- Understood `$push` vs `$addToSet`.
- Understood `$pull` vs `$pop`.
- Practiced update operations using `mongosh`.

**Lesson 14 Completed – Update Operators in MongoDB.**
