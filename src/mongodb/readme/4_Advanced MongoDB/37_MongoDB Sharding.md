# Lesson 37: MongoDB Sharding

## 1. What is Sharding?

**Sharding** is a technique used by MongoDB to distribute a large amount of data across multiple servers.

Each server stores only a portion of the total data. These servers are called **Shards**.

### Example

Imagine an e-commerce application with 100 million customers.

Storing and processing all customer data on one server may become difficult.

Instead, MongoDB can distribute the data:

- Shard 1 → Customers 1–30 million
- Shard 2 → Customers 30–60 million
- Shard 3 → Customers 60–100 million

This is called sharding.

### Replication vs Sharding

| Replication | Sharding |
|---|---|
| Creates copies of data | Distributes data |
| Improves availability | Improves scalability |
| Uses Primary and Secondary nodes | Uses multiple Shards |
| Helps with fault tolerance | Helps handle large datasets |

---

## 2. Why Do We Need Sharding?

As an application grows, a single database server may face limitations.

Common problems include:

- Large amounts of data.
- High CPU and memory usage.
- Increased read and write requests.
- Storage limitations.
- Reduced performance under heavy workloads.

Sharding helps distribute the workload across multiple servers.

### Vertical Scaling

Increasing the resources of an existing server.

Example:
- More RAM.
- More CPU.
- More storage.

### Horizontal Scaling

Adding more servers and distributing the data across them.

Example:
- Add Shard 1.
- Add Shard 2.
- Add Shard 3.

MongoDB Sharding supports horizontal scaling.

---

## 3. What is a Shard?

A **Shard** is an individual server or replica set that stores a portion of a sharded collection's data.

Example:

An application has 100 million customer documents.

- Shard 1 stores some customer documents.
- Shard 2 stores another portion.
- Shard 3 stores the remaining portion.

In production, each Shard is generally configured as a Replica Set.

This provides both:
- Sharding for scalability.
- Replication for availability and fault tolerance.

---

## 4. MongoDB Sharded Cluster Architecture

A sharded cluster has three main components.

### 4.1 Shards

Shards store the actual application data.

Example:
- Shard 1
- Shard 2
- Shard 3

### 4.2 Mongos

`mongos` is the query router.

It receives application requests and determines which Shard should handle them.

Example:

Your Node.js application sends:

```javascript
db.customers.find({ customerId: 101 });
```

The request reaches `mongos`.

Mongos checks the shard-key information and routes the request to the appropriate Shard.

### 4.3 Config Servers

Config Servers store metadata about the sharded cluster.

They maintain information such as:

- Shard information.
- Shard-key ranges.
- Chunk distribution.
- Which Shard owns which chunks.

In production, Config Servers run as a replica set.

### Architecture Summary

```text
             Node.js Application
                      |
                      v
                    Mongos
                 Query Router
                      |
          +-----------+-----------+
          |           |           |
          v           v           v
       Shard 1     Shard 2     Shard 3
          |           |           |
       Data        Data        Data

          Config Server Replica Set
          Stores Cluster Metadata
```

---

## 5. What is a Shard Key?

A **Shard Key** is a field or combination of fields used by MongoDB to distribute documents across Shards.

Example customer document:

```javascript
{
  _id: ObjectId("674abc123456789012345678"),
  customerId: 101,
  name: "Arun",
  city: "Chennai",
  email: "arun@example.com"
}
```

We can select `customerId` as the shard key.

```javascript
{ customerId: 1 }
```

MongoDB uses the shard key to determine how documents are distributed.

### How to Select a Good Shard Key?

Consider these factors:

1. **Cardinality:** The field should have enough distinct values.
2. **Distribution:** Values should be distributed across the available Shards.
3. **Query Patterns:** Choose a field commonly used in application queries.
4. **Write Distribution:** Avoid concentrating all writes on one Shard.

### Bad Shard Key Example

```javascript
{ status: 1 }
```

Suppose the collection contains only:

```javascript
{
  status: "active"
}
```

or

```javascript
{
  status: "inactive"
}
```

This field has low cardinality and may create an uneven distribution.

---

## 6. Types of Sharding

MongoDB supports two important sharding strategies.

### 6.1 Ranged Sharding

In ranged sharding, MongoDB distributes documents based on ranges of shard-key values.

Example:

```javascript
{ customerId: 1 }
```

Conceptually:

- Shard 1 → customerId 1–1000
- Shard 2 → customerId 1001–2000
- Shard 3 → customerId 2001–3000

**Advantages:**
- Efficient for range queries.
- Queries can target specific Shards when the shard key is included.

**Disadvantages:**
- Sequential or increasing values can concentrate writes on one Shard.
- Poor range distribution can create uneven workloads.

### 6.2 Hashed Sharding

In hashed sharding, MongoDB calculates a hash value from the shard-key field and distributes documents using those hash values.

Example:

```javascript
{ customerId: "hashed" }
```

Conceptually:

```text
customerId = 101  → Hash Value A
customerId = 102  → Hash Value B
customerId = 103  → Hash Value C
```

**Advantages:**
- Helps distribute sequential values more evenly.
- Reduces the risk of monotonically increasing keys creating a write hotspot.

**Disadvantages:**
- Range queries on the original field are less efficient because nearby values may be distributed across different Shards.

### Ranged vs Hashed Sharding

| Ranged Sharding | Hashed Sharding |
|---|---|
| Uses shard-key ranges | Uses hash values |
| Supports efficient range queries | Better distribution for many sequential-key workloads |
| Can create hotspots with increasing keys | Reduces that particular hotspot risk |
| Useful when range queries are important | Useful when even distribution is important |

---

## 7. What are Chunks?

A **Chunk** is a logical section of a sharded collection's shard-key range.

MongoDB divides the collection's shard-key space into chunks and distributes those chunks across Shards.

Example:

```text
Customer Collection

Chunk 1 → customerId 1–1000
Chunk 2 → customerId 1001–2000
Chunk 3 → customerId 2001–3000
Chunk 4 → customerId 3001–4000
```

These chunks can be distributed across different Shards.

Important points:

- Chunks are logical data ranges.
- A chunk is not a fixed number of documents.
- MongoDB uses chunks as units for balancing and migration.
- Chunk boundaries depend on the shard key.

---

## 8. What is the Balancer?

The **Balancer** is a background process in MongoDB that manages the distribution of chunks across Shards.

Its main responsibility is to maintain a balanced distribution of data.

### Example

Initially:

```text
Shard 1 → 60 chunks
Shard 2 → 20 chunks
Shard 3 → 20 chunks
```

The distribution is uneven.

The Balancer can migrate chunks from one Shard to another.

After balancing:

```text
Shard 1 → 34 chunks
Shard 2 → 33 chunks
Shard 3 → 33 chunks
```

This is a simplified illustration. Actual balancing decisions depend on MongoDB's balancing rules and configuration.

### What is Chunk Migration?

Chunk migration means moving a chunk from one Shard to another.

Example:

```text
Before Migration:

Shard 1 → Chunk 1, Chunk 2, Chunk 3
Shard 2 → Chunk 4

After Migration:

Shard 1 → Chunk 1, Chunk 2
Shard 2 → Chunk 3, Chunk 4
```

Chunk migration helps distribute data and workload across Shards.

---

## 9. Targeted Querying vs Scatter-Gather

When an application sends a query through `mongos`, MongoDB decides which Shards need to process it.

There are two important query patterns.

### 9.1 Targeted Query

A targeted query includes the shard key or enough shard-key information to identify the relevant Shard or Shards.

Example:

```javascript
db.customers.find({
  customerId: 101
});
```

If `customerId` is the shard key, MongoDB can route the query to the appropriate Shard.

**Advantages:**
- Fewer Shards need to process the query.
- Less unnecessary work.
- Better query efficiency.

### 9.2 Scatter-Gather Query

A scatter-gather query does not provide enough shard-key information to target specific Shards.

Example:

```javascript
db.customers.find({
  city: "Chennai"
});
```

If `city` is not part of the shard key, MongoDB may need to send the query to multiple Shards.

Each Shard processes the query, and `mongos` combines the results.

**Disadvantages:**
- More Shards process the query.
- More network communication.
- Can increase query latency.

### Comparison

| Targeted Query | Scatter-Gather |
|---|---|
| Reaches selected Shards | May reach all Shards |
| Uses shard-key information | Lacks sufficient shard-key information |
| Usually more efficient | Can require more processing |
| Less network work | More network work |

---

## 10. Enable Sharding

To configure sharding, you need a properly configured sharded cluster containing:

- Config Server replica set.
- Multiple Shards.
- `mongos` router.

You cannot enable sharding on a standalone MongoDB server.

### Step 1: Connect through Mongos

```bash
mongosh "mongodb://localhost:27017"
```

The connection must point to the `mongos` router, not directly to an individual Shard.

### Step 2: Select the Database

```javascript
use ecommerce
```

### Step 3: Enable Database Sharding

```javascript
sh.enableSharding("ecommerce")
```

This command is used in setups and MongoDB versions where explicit database enablement is supported or required.

### Step 4: Create a Shard Key Index

For ranged sharding:

```javascript
db.customers.createIndex({
  customerId: 1
});
```

For hashed sharding:

```javascript
db.customers.createIndex({
  customerId: "hashed"
});
```

### Step 5: Shard the Collection

For ranged sharding:

```javascript
sh.shardCollection(
  "ecommerce.customers",
  { customerId: 1 }
);
```

For hashed sharding:

```javascript
sh.shardCollection(
  "ecommerce.customers",
  { customerId: "hashed" }
);
```

Use the appropriate shard-key index and sharding strategy for your MongoDB version and collection.

---

## 11. Inspect Sharded Cluster Status

MongoDB provides useful commands to inspect the sharded cluster.

### Check Sharding Status

```javascript
sh.status()
```

Displays information about:

- Shards.
- Databases.
- Sharded collections.
- Shard keys.
- Chunk distribution.

### List Shards

```javascript
db.adminCommand({
  listShards: 1
});
```

### Check Current Database

```javascript
db.getName()
```

### Check Collection Statistics

```javascript
db.customers.stats()
```

### Check Collection Sharding Information

```javascript
db.customers.getShardVersion()
```

Some inspection commands are version-dependent. Prefer `sh.status()` and supported administrative commands for general cluster inspection.

---

## 12. What are Zones in MongoDB Sharding?

**Zones** allow administrators to associate specific shard-key ranges with selected Shards.

This is useful when data needs to be stored or distributed according to a business or geographic rule.

Example:

```text
India Customers   → Shard 1
US Customers      → Shard 2
Europe Customers  → Shard 3
```

Conceptually, zones can help manage data placement according to geographic or operational requirements.

Important points:

- Zones are associated with shard-key ranges.
- Shards can be assigned to zones.
- The Balancer respects zone boundaries when distributing chunks.
- A zone does not automatically guarantee legal data residency or compliance.

---

## 13. Limitations and Important Considerations

Before implementing sharding, understand these points:

1. Sharding adds architectural and operational complexity.
2. Shard-key selection is an important design decision.
3. A poor shard key can cause uneven data distribution.
4. Scatter-gather queries can increase latency.
5. Adding Shards does not automatically make every query faster.
6. Cross-Shard operations may involve additional coordination.
7. Sharded clusters need monitoring and maintenance.
8. Sharding is generally unnecessary for small applications.

### Important Shard-Key Note

A shard key is a major design decision. Changing it later can require a resharding operation.

Unique indexes on sharded collections also have restrictions. In general, a unique index must include the shard key as a prefix, subject to MongoDB's specific rules and version.

---

## 14. Practical Exercise

### Scenario: E-commerce Application

Imagine you are building an e-commerce application with millions of customers.

Customer documents:

```javascript
{
  customerId: 101,
  name: "Arun",
  city: "Chennai",
  email: "arun@example.com"
}
```

### Tasks

1. Explain why sharding may be required.
2. Identify the three main components of a sharded cluster.
3. Choose a suitable shard key for the customer collection.
4. Explain the difference between ranged and hashed sharding.
5. Explain what chunks are.
6. Explain the responsibility of the Balancer.
7. Identify which query is more likely to be targeted:

```javascript
db.customers.find({
  customerId: 101
});
```

```javascript
db.customers.find({
  city: "Chennai"
});
```

Assume `customerId` is the shard key.

8. Explain what happens during scatter-gather querying.
9. Explain why replication and sharding are often used together.

---

## 15. Interview Questions

**1. What is sharding in MongoDB?**

Sharding is a technique used to distribute a large dataset across multiple servers to support horizontal scaling.

**2. What is a Shard?**

A Shard stores a portion of the data in a sharded collection.

**3. What is a Shard Key?**

A shard key is a field or combination of fields used to distribute documents across Shards.

**4. What is Mongos?**

Mongos is the query router that directs application requests to the appropriate Shards.

**5. What are Config Servers?**

Config Servers store metadata about the sharded cluster, including shard and chunk information.

**6. What are Chunks?**

Chunks are logical ranges of shard-key values used to organize and distribute sharded data.

**7. What is the Balancer?**

The Balancer is a background process that manages chunk distribution across Shards.

**8. What is the difference between ranged and hashed sharding?**

Ranged sharding distributes data according to shard-key ranges, while hashed sharding distributes data using hash values.

**9. What is scatter-gather querying?**

It occurs when a query must be sent to multiple Shards because MongoDB cannot identify a smaller set of Shards from the query.

**10. Can we use replication and sharding together?**

Yes. Replication provides availability and fault tolerance, while sharding provides horizontal scalability.

**11. Can we shard a standalone MongoDB server?**

No. Sharding requires a properly configured sharded cluster.

**12. What happens if we choose a poor shard key?**

It can cause uneven data distribution, write hotspots, and inefficient queries.

---

## 16. Lesson 37 Summary

In this lesson, we learned:

- What sharding is and why it is required.
- Vertical scaling vs horizontal scaling.
- Shards and sharded cluster architecture.
- Mongos and Config Servers.
- Shard keys and how to select them.
- Ranged and hashed sharding.
- Chunks and chunk migration.
- Balancer and data distribution.
- Targeted queries vs scatter-gather queries.
- Enabling sharding and inspecting cluster status.
- Zones and sharding limitations.

### Important Concepts to Remember

| Concept | Purpose |
|---|---|
| Sharding | Distributes data across servers |
| Shard | Stores a portion of data |
| Shard Key | Determines data distribution |
| Mongos | Routes application queries |
| Config Server | Stores cluster metadata |
| Chunk | Logical shard-key range |
| Balancer | Manages chunk distribution |
| Ranged Sharding | Distributes data by key ranges |
| Hashed Sharding | Distributes data using hash values |
| Zone | Controls placement of shard-key ranges |

**Final takeaway:**

Replication copies data across servers for availability. Sharding distributes data across servers for scalability. MongoDB can use both together to support large-scale applications.

https://images.openai.com/static-rsc-4/NZlHe3zE5ieFBaKmNFaPShNbKlE6QmlOJHhQUuRjdrydXmySK-Kc1iiIxlqBgzXbE4w-upKrlxRZQF3Eztp2bCN1zIHF-hZobsulJ_Up2sNg7TecWz3xfMt9_kKIg6t45LQdzhym8j3pAx9u_1DCOzFEU8l0yF-pkVx3-7HiBk01R_NVyKmwF_v258lqXPcT?purpose=fullsize

https://images.openai.com/static-rsc-4/FGfJuDY-3eKmxbezdQ01OnAmnAS8AM8nJTLVOSpfwGOqs3l6Ld-aVbwug6TDg0PcUzjcWEbbzPdtV1O-Bc-V-lT-d5h0x2iMiZPKLIQaxopRBsk5A7Sl4eIDNZye77ajfgMvogvRHsop2RHWO2Qv_Ul9n8pQOONJKroiWKIC2ODR3m1SK58HhBq6Qaq9rGEp?purpose=fullsize

https://images.openai.com/static-rsc-4/KJwpDxcOIy4LuJ6wBFGZj1wC_hze1jHPGajzNJNp1rU0zReNDIcTQY0RVxUwqIOk48y2BmFTqlhnzcFu88T0ZKN63XBn4yVRRIUp1StoC0ujPgsnVuBqDjhoGrboD9tHPM3PYy-eARC4D3Z5NoNmcNvlYhc3k69Ih_g2746ojEVq0PRLaCLMRt3nV9MkdRT1?purpose=fullsize