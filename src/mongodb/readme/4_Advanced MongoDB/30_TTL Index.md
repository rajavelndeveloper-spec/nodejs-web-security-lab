# Lesson 30: TTL Index in MongoDB

## 1. What is a TTL Index?

**TTL (Time To Live) Index** is a special MongoDB index that automatically deletes documents after a specified amount of time.

For example, in an OTP authentication system, an OTP may be valid for only 5 minutes.

Instead of manually deleting expired OTP documents, MongoDB can automatically remove them using a TTL index.

### Real-world use cases

- OTP expiration.
- Temporary sessions.
- Password reset tokens.
- Temporary verification links.
- Log retention.
- Temporary cache records.

## 2. How Does a TTL Index Work?

A TTL index uses a date field to determine when a document becomes eligible for deletion.

Example OTP document:

```javascript
{
    email: "arun@gmail.com",
    otp: "123456",
    createdAt: new Date()
}
```

Suppose the OTP should expire after 5 minutes.

MongoDB calculates the expiration time using the `createdAt` field and the configured TTL duration.

**Important:** TTL deletion is not immediate at the exact expiration time. MongoDB runs a background cleanup process periodically, so expired documents may remain briefly.

## 3. Create a TTL Index

Create a practice collection:

```javascript
use student_management

db.otps.insertMany([
    {
        email: "arun@gmail.com",
        otp: "123456",
        createdAt: new Date()
    },
    {
        email: "priya@gmail.com",
        otp: "654321",
        createdAt: new Date()
    }
])
```

Create a TTL index:

```javascript
db.otps.createIndex(
    { createdAt: 1 },
    { expireAfterSeconds: 300 }
)
```

### Explanation

- `createdAt`: Date field used to calculate expiration.
- `1`: Ascending index.
- `expireAfterSeconds: 300`: Documents become eligible for deletion 300 seconds (5 minutes) after their `createdAt` time.

## 4. Understand `expireAfterSeconds`

The `expireAfterSeconds` option specifies how many seconds MongoDB should wait before a document becomes eligible for deletion.

| Value | Expiration duration |
|---:|---|
| `60` | 1 minute |
| `300` | 5 minutes |
| `600` | 10 minutes |
| `3600` | 1 hour |
| `86400` | 24 hours |
| `604800` | 7 days |

Example: Expire documents after 10 minutes.

```javascript
db.otps.createIndex(
    { createdAt: 1 },
    { expireAfterSeconds: 600 }
)
```

## 5. TTL Index with Absolute Expiration Time

Suppose different documents have different expiration times.

For example:
- Arun's OTP expires after 5 minutes.
- Priya's OTP expires after 10 minutes.
- Vijay's OTP expires after 15 minutes.

You can use `expireAfterSeconds: 0`.

Insert documents with an `expiresAt` field:

```javascript
db.temporary_tokens.insertMany([
    {
        email: "arun@gmail.com",
        token: "TOKEN001",
        expiresAt: new Date(Date.now() + 5 * 60 * 1000)
    },
    {
        email: "priya@gmail.com",
        token: "TOKEN002",
        expiresAt: new Date(Date.now() + 10 * 60 * 1000)
    }
])
```

Create the TTL index:

```javascript
db.temporary_tokens.createIndex(
    { expiresAt: 1 },
    { expireAfterSeconds: 0 }
)
```

### How does this work?

- `expiresAt` stores the exact expiration date and time.
- `expireAfterSeconds: 0` means the document becomes eligible for deletion at that date and time.
- MongoDB's background cleanup process deletes it afterward.

This is useful when different documents have different expiration times.

## 6. Relative vs Absolute Expiration

| Relative expiration | Absolute expiration |
|---|---|
| Uses `createdAt` or another reference date | Uses an explicit expiration date |
| `expireAfterSeconds: 300` | `expireAfterSeconds: 0` |
| Expires after a fixed duration | Expires at a specified date and time |
| Useful for sessions and OTPs with fixed validity | Useful for tokens with different expiration times |

## 7. Check TTL Indexes

View all indexes:

```javascript
db.otps.getIndexes()
```

Example output:

```javascript
[
    {
        v: 2,
        key: { _id: 1 },
        name: "_id_"
    },
    {
        v: 2,
        key: { createdAt: 1 },
        name: "createdAt_1",
        expireAfterSeconds: 300
    }
]
```

The `expireAfterSeconds` property confirms that the index is configured as a TTL index.

## 8. Modify a TTL Index

Suppose your OTP validity changes from 5 minutes to 10 minutes.

You can modify the existing TTL index using `collMod`.

```javascript
db.runCommand({
    collMod: "otps",
    index: {
        keyPattern: { createdAt: 1 },
        expireAfterSeconds: 600
    }
})
```

This changes the expiration duration from 300 seconds to 600 seconds.

You do not need to drop and recreate the index.

## 9. Delete a TTL Index

To remove a TTL index:

```javascript
db.otps.dropIndex("createdAt_1")
```

After removing the TTL index, MongoDB will no longer automatically delete documents using that index.

The documents themselves are not immediately deleted when you drop the index.

## 10. Important TTL Index Rules and Limitations

1. TTL indexes work with BSON Date values.
2. TTL indexes are single-field indexes; compound TTL indexes are not supported.
3. The indexed field must contain a valid date for the document to expire.
4. Documents without the indexed field are not automatically expired by that index.
5. TTL deletion is asynchronous, not immediate.
6. TTL indexes cannot be created on the default `_id` field.
7. If a document contains an array of dates, MongoDB uses the earliest date to determine expiration.
8. TTL indexes are not a replacement for application-level authorization or expiration checks.

**Important:** A TTL index deletes expired documents eventually. Your application must still check whether an OTP or token has expired before accepting it.

## 11. Real-World Example – OTP Expiration with Node.js

Suppose a user requests an OTP.

Your backend creates a document:

```javascript
{
    email: "arun@gmail.com",
    otp: "123456",
    createdAt: new Date()
}
```

Create the TTL index:

```javascript
db.otps.createIndex(
    { createdAt: 1 },
    { expireAfterSeconds: 300 }
)
```

When the user submits the OTP, your backend should validate its expiration:

```javascript
const otpRecord = await db.collection("otps").findOne({
    email: "arun@gmail.com",
    otp: "123456"
});

if (!otpRecord) {
    throw new Error("Invalid or expired OTP");
}

const expiresAt = new Date(
    otpRecord.createdAt.getTime() + 300 * 1000
);

if (new Date() >= expiresAt) {
    throw new Error("OTP has expired");
}

// Continue OTP verification
```

### Two important operations happen

- Application logic prevents the user from using an expired OTP.
- MongoDB's TTL index eventually removes the expired OTP document.

This combination is important for authentication systems.

## 12. Practical Exercise

Create a database and collection:

```javascript
use student_management

db.sessions.insertMany([
    {
        userId: 101,
        token: "SESSION001",
        createdAt: new Date()
    },
    {
        userId: 102,
        token: "SESSION002",
        createdAt: new Date()
    },
    {
        userId: 103,
        token: "SESSION003",
        createdAt: new Date()
    }
])
```

### Tasks

1. Create a TTL index on `createdAt`.
2. Set expiration to 60 seconds.
3. Check the index using `getIndexes()`.
4. Insert another session and verify its `createdAt` value.
5. Modify the TTL duration to 120 seconds using `collMod`.
6. Create another collection called `temporary_tokens`.
7. Insert documents with different `expiresAt` values.
8. Create a TTL index with `expireAfterSeconds: 0`.
9. Observe how MongoDB removes expired documents.
10. Drop the TTL index and verify that documents are no longer automatically deleted.

**Note:** For testing, remember that deletion may take longer than the configured expiration duration because TTL cleanup runs in the background.

## 13. Interview Questions

**1. What is a TTL index in MongoDB?**

A TTL index automatically deletes documents after a specified expiration period.

**2. What is `expireAfterSeconds`?**

It specifies the number of seconds after which a document becomes eligible for deletion.

**3. Can we use TTL indexes with string fields?**

No. TTL indexes require BSON Date values.

**4. What does `expireAfterSeconds: 0` mean?**

It means the document becomes eligible for deletion at the date and time stored in the indexed field.

**5. Is TTL deletion immediate?**

No. MongoDB uses a background cleanup process, so deletion can happen after the expiration time.

**6. Can we create a compound TTL index?**

No. TTL indexes support only a single indexed field.

**7. What happens if a document does not contain the indexed date field?**

That document is not automatically expired by the TTL index.

**8. Can we modify an existing TTL index?**

Yes. We can use the `collMod` command to change its expiration duration.

**9. What are real-world use cases of TTL indexes?**

OTP records, temporary sessions, password reset tokens, temporary links and log retention.

**10. Should application code also check expiration?**

Yes. TTL deletion is asynchronous. Application logic must reject expired tokens even if their documents still exist.

## 14. Lesson 30 – Summary

In this lesson, we learned:

- What TTL (Time To Live) Indexes are.
- Automatic document deletion in MongoDB.
- Creating TTL indexes using `expireAfterSeconds`.
- Relative and absolute expiration.
- Using `expireAfterSeconds: 0`.
- Viewing and modifying TTL indexes.
- TTL index limitations and deletion behaviour.
- A real-world OTP expiration example using MongoDB and Node.js.

**Lesson 30 Completed: TTL Index in MongoDB**