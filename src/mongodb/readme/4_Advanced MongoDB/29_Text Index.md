# Lesson 29: Text Index in MongoDB

## 1. What is a Text Index?

A **Text Index** allows MongoDB to search for words and phrases inside string fields.

For example, consider an e-commerce product:

```javascript
{
    name: "Wireless Bluetooth Headphones",
    description: "High quality headphones with noise cancellation",
    category: "Electronics"
}
```

If a user searches for `headphones`, MongoDB can use a text index to find matching documents.

### Real-world use cases

- Product search in e-commerce.
- Blog and article search.
- Searching employee descriptions and skills.
- Searching help-centre documentation.

## 2. Create a Text Index

Create a practice collection:

```javascript
use student_management

db.products.insertMany([
    {
        name: "Wireless Bluetooth Headphones",
        description: "High quality headphones with noise cancellation",
        category: "Electronics"
    },
    {
        name: "Gaming Laptop",
        description: "Powerful laptop for gaming and programming",
        category: "Computers"
    },
    {
        name: "Bluetooth Speaker",
        description: "Portable wireless speaker with excellent sound",
        category: "Electronics"
    },
    {
        name: "Mechanical Keyboard",
        description: "RGB gaming keyboard with mechanical switches",
        category: "Accessories"
    }
])
```

Create a text index on the `name` field:

```javascript
db.products.createIndex({
    name: "text"
})
```

The `"text"` value tells MongoDB to create a text index.

## 3. Search Using `$text` and `$search`

Use `$text` to perform text searches on indexed fields.

```javascript
db.products.find({
    $text: {
        $search: "Bluetooth"
    }
})
```

Another example:

```javascript
db.products.find({
    $text: {
        $search: "gaming"
    }
})
```

**Important:** `$text` requires a text index on the collection.

## 4. Search Multiple Words

Example:

```javascript
db.products.find({
    $text: {
        $search: "gaming laptop"
    }
})
```

By default, MongoDB searches for documents containing either `gaming` OR `laptop`.

It does not require both words to appear.

## 5. Search an Exact Phrase

To search for an exact phrase, use escaped double quotes inside the search string.

```javascript
db.products.find({
    $text: {
        $search: "\"gaming laptop\""
    }
})
```

Another example:

```javascript
db.products.find({
    $text: {
        $search: "\"noise cancellation\""
    }
})
```

This searches for the specified phrase rather than matching the individual words independently.

## 6. Exclude Words from Search

Use the minus (`-`) operator to exclude a word.

```javascript
db.products.find({
    $text: {
        $search: "wireless -speaker"
    }
})
```

This searches for `wireless` while excluding documents containing `speaker`.

Another example:

```javascript
db.products.find({
    $text: {
        $search: "gaming laptop -keyboard"
    }
})
```

## 7. Search Across Multiple Fields

A text index can include multiple fields.

First, remove the existing text index:

```javascript
db.products.dropIndex("name_text")
```

Create a compound text index:

```javascript
db.products.createIndex({
    name: "text",
    description: "text"
})
```

Now MongoDB searches both fields:

```javascript
db.products.find({
    $text: {
        $search: "wireless"
    }
})
```

**Important:** MongoDB allows only one text index per collection, but that index can include multiple fields.

## 8. Text Search Score

MongoDB provides a relevance score for matching documents using `$meta: "textScore"`.

Example:

```javascript
db.products.find(
    {
        $text: {
            $search: "gaming laptop"
        }
    },
    {
        name: 1,
        description: 1,
        score: {
            $meta: "textScore"
        }
    }
)
```

The score indicates how relevant a document is to the search.

A higher score generally indicates a more relevant match.

### Sort by relevance

```javascript
db.products.find(
    {
        $text: {
            $search: "gaming laptop"
        }
    },
    {
        name: 1,
        score: {
            $meta: "textScore"
        }
    }
).sort({
    score: {
        $meta: "textScore"
    }
})
```

This sorts matching documents by their text relevance score.

## 9. Text Index Language and Stemming

MongoDB text indexes support language-specific text processing.

For example, English stemming can recognize related word forms such as:

- running
- runs
- run

These can be reduced to a common word stem during text processing.

MongoDB also ignores certain common words called **stop words**, depending on the language.

Examples:

- the
- is
- a
- an

Create a text index with a default language:

```javascript
db.products.createIndex(
    {
        name: "text",
        description: "text"
    },
    {
        default_language: "english"
    }
)
```

You can specify the language for an individual document:

```javascript
{
    name: "Running Shoes",
    description: "Shoes for running",
    language: "english"
}
```

MongoDB uses the `language` field by default to determine the document's language during text processing.

You can configure a different language field name using `language_override`.

## 10. Case and Diacritic Sensitivity

By default, MongoDB text search is case-insensitive and diacritic-insensitive.

For example, these are generally treated as equivalent:

```text
MongoDB
mongodb
MONGODB
```

### Case-sensitive search

```javascript
db.products.find({
    $text: {
        $search: "Bluetooth",
        $caseSensitive: true
    }
})
```

### Diacritic-sensitive search

```javascript
db.products.find({
    $text: {
        $search: "cafe",
        $diacriticSensitive: true
    }
})
```

A **diacritic** is a mark added to a letter, such as the accent in `é`.

Setting `$diacriticSensitive: true` makes the search distinguish between accented and unaccented characters.

## 11. Text Index vs Normal Index

| Normal Index | Text Index |
|---|---|
| Supports exact-value and range queries | Supports word-based text searches |
| Uses `1` or `-1` | Uses `"text"` |
| Useful for email, age and status | Useful for product names and descriptions |
| Supports sorting by indexed values | Supports text relevance scoring |

Examples:

```javascript
// Normal index
db.products.createIndex({
    category: 1
})

// Text index
db.products.createIndex({
    name: "text"
})
```

## 12. Important Limitations of Text Indexes

1. Only one text index is allowed per collection.
2. A text index can include multiple string fields.
3. `$text` requires a text index.
4. Text indexes consume additional storage and increase write overhead.
5. Text search is not the same as substring search or regular-expression search.
6. Text indexes use language processing, including stemming and stop words.
7. Text indexes do not provide every advanced search feature available in dedicated search engines.

### Important query restrictions

- `$text` has restrictions when combined with `$or`, `$not`, and `$nor`.
- In aggregation pipelines, a `$match` stage containing `$text` must be the first stage.

For advanced features such as autocomplete, fuzzy matching and sophisticated relevance tuning, consider MongoDB Atlas Search.

## 13. Real-World Example – E-commerce Product Search

Suppose a user searches for:

```text
wireless headphones
```

MongoDB can execute:

```javascript
db.products.find(
    {
        $text: {
            $search: "wireless headphones"
        }
    },
    {
        name: 1,
        description: 1,
        category: 1,
        score: {
            $meta: "textScore"
        }
    }
).sort({
    score: {
        $meta: "textScore"
    }
})
```

This returns matching products and sorts them by relevance.

In a Node.js application, the same query can be executed using the MongoDB Node.js Driver.

## 14. Practical Exercise

Create an `articles` collection:

```javascript
use student_management

db.articles.insertMany([
    {
        title: "Introduction to MongoDB",
        content: "MongoDB is a NoSQL document database"
    },
    {
        title: "Node.js Backend Development",
        content: "Node.js is used to build scalable backend applications"
    },
    {
        title: "MongoDB Aggregation",
        content: "MongoDB aggregation is useful for data processing"
    },
    {
        title: "Angular Frontend Development",
        content: "Angular is a frontend framework"
    },
    {
        title: "Building APIs with Node.js",
        content: "Node.js supports REST API development"
    }
])
```

Create a text index:

```javascript
db.articles.createIndex({
    title: "text",
    content: "text"
})
```

### Tasks

1. Search for `MongoDB`.
2. Search for `Node.js`.
3. Search for `MongoDB aggregation`.
4. Search for the exact phrase `"backend applications"`.
5. Search for `MongoDB` while excluding `aggregation`.
6. Display the text search score.
7. Sort results by relevance.
8. View the text index using `getIndexes()`.

## 15. Interview Questions

**1. What is a text index in MongoDB?**

A text index allows searching for words and phrases inside indexed string fields.

**2. How do you create a text index?**

```javascript
db.products.createIndex({
    name: "text"
})
```

**3. What is `$text`?**

It is a MongoDB query operator used to perform text searches on indexed fields.

**4. What is `$search`?**

It specifies the words or phrases to search for.

**5. Can MongoDB create multiple text indexes on one collection?**

No. MongoDB allows only one text index per collection, but that index can include multiple fields.

**6. How do you search for an exact phrase?**

Use double quotes inside the `$search` string.

```javascript
{
    $text: {
        $search: "\"gaming laptop\""
    }
}
```

**7. How do you exclude a word from text search?**

Use the minus (`-`) operator.

```javascript
{
    $text: {
        $search: "wireless -speaker"
    }
}
```

**8. What is textScore?**

It represents the relevance score assigned to matching documents.

**9. What is stemming?**

Stemming reduces related word forms to a common root or stem during text processing.

**10. What is the difference between a normal index and a text index?**

A normal index supports value-based queries, while a text index supports word-based text searching.

## 16. Lesson 29 – Summary

In this lesson, we learned:

- What a Text Index is and why it is useful.
- Creating text indexes on single and multiple fields.
- Searching using `$text` and `$search`.
- Multiple-word search and exact phrase search.
- Excluding words from search.
- Using `$meta: "textScore"` for relevance scoring.
- Sorting search results by relevance.
- Language processing, stemming and stop words.
- Case sensitivity and diacritic sensitivity.
- Text index limitations and real-world applications.

**Lesson 29 Completed: Text Index in MongoDB**