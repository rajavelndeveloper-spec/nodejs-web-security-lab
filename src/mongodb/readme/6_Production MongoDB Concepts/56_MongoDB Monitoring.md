# Lesson 56 – MongoDB Monitoring

## 1. What is Database Monitoring?

Database monitoring is the process of continuously observing database health, performance, resource usage, and operational activity.

### Main goals

1. Identify performance problems.
2. Monitor active connections.
3. Detect slow queries.
4. Monitor CPU and memory usage.
5. Track database operations.
6. Identify errors and failures.
7. Maintain database availability.

### Common production problems

- High database CPU usage.
- Too many connections.
- Slow queries.
- Memory pressure.
- Network problems.
- Inefficient indexes.

---

## 2. Important MongoDB Monitoring Metrics

| Metric | Purpose |
|---|---|
| Connections | Number of active database connections |
| Operations | Number of read and write operations |
| Query execution time | Time taken to execute queries |
| CPU usage | Processor utilization |
| Memory usage | RAM utilization |
| Disk usage | Storage consumption |
| Network traffic | Incoming and outgoing data |
| Replication lag | Delay between primary and secondary |
| Index usage | How effectively indexes are used |
| Lock and contention activity | Whether operations are waiting for resources |

---

## 3. MongoDB serverStatus()

`serverStatus()` provides server-level statistics about MongoDB.

```javascript
db.serverStatus()
```

It returns information about:

- Connections.
- Operations.
- Memory.
- Network.
- Storage engine.
- Replication.
- Database activity.

### 3.1 Check Connection Statistics

```javascript
db.serverStatus().connections
```

Example:

```javascript
{
    current: 12,
    available: 838848,
    totalCreated: 45
}
```

| Field | Meaning |
|---|---|
| current | Current connections |
| available | Additional connections the server can accept |
| totalCreated | Total connections created since startup |

Useful when investigating connection pool problems.

### 3.2 Check Operation Statistics

```javascript
db.serverStatus().opcounters
```

Tracks the following operations:

- insert
- query
- update
- delete
- getmore
- command

**Important:** These are cumulative counters since the server started, not instantaneous requests per second.

### 3.3 Check Network Statistics

```javascript
db.serverStatus().network
```

Provides:

- Bytes received.
- Bytes sent.
- Number of requests.
- Network traffic statistics.

### 3.4 Check Memory Statistics

```javascript
db.serverStatus().mem
```

Provides memory-related information, including virtual and resident memory where available.

**Note:** Exact fields and output can vary depending on MongoDB version and storage engine.

---

## 4. Monitor Database Statistics Using db.stats()

The `db.stats()` command provides statistics about the current database.

```javascript
use company

db.stats()
```

It provides:

- Database size.
- Storage size.
- Number of collections.
- Number of indexes.
- Total index size.
- Number of documents.

Example:

```javascript
{
    db: "company",
    collections: 5,
    objects: 1200,
    indexes: 6,
    indexSize: 65536
}
```

*Values are illustrative.*

**Real-world usage:** Understand how much storage your database consumes and how many collections and indexes it contains.

---

## 5. Monitor Collection Statistics

To inspect a particular collection:

```javascript
db.employees.stats()
```

Important fields:

| Field | Meaning |
|---|---|
| count | Number of documents |
| size | Logical document data size |
| storageSize | Storage allocated to the collection |
| totalIndexSize | Total size of collection indexes |
| nindexes | Number of indexes |

Useful for identifying which collections consume more storage.

---

## 6. Monitor Currently Running Operations

MongoDB provides `db.currentOp()` to inspect in-progress operations.

```javascript
db.currentOp()
```

To inspect operations running longer than five seconds:

```javascript
db.currentOp({
    active: true,
    secs_running: { $gt: 5 }
})
```

This helps identify:

- Long-running queries.
- Active commands.
- Operations waiting for resources.
- Potential performance bottlenecks.

**Important:** Do not automatically terminate operations just because they run for several seconds. First understand what they are doing.

---

## 7. Monitor Slow Queries Using the Database Profiler

MongoDB Database Profiler records database operations according to the configured profiling level.

### Three profiling levels

| Level | Meaning |
|---|---|
| 0 | Profiling disabled |
| 1 | Records operations slower than the configured threshold |
| 2 | Records all operations |

### 7.1 Check Current Profiling Level

```javascript
db.getProfilingStatus()
```

### 7.2 Enable Slow Query Profiling

Example: Record operations taking longer than 100 milliseconds.

```javascript
db.setProfilingLevel(1, {
    slowms: 100
})
```

### 7.3 Inspect Recorded Operations

```javascript
db.system.profile.find().sort({
    ts: -1
}).limit(10)
```

You can inspect:

- Operation type.
- Namespace.
- Execution duration.
- Query information.
- Timestamp.

### 7.4 Disable Profiling

```javascript
db.setProfilingLevel(0)
```

### Production Caution

- Profiling creates overhead.
- Profiling can consume storage.
- Level 2 records every operation.
- Avoid enabling Level 2 casually in production.
- Use appropriate thresholds and retention practices.

---

## 8. Identify Slow Queries Using explain()

`explain()` helps us understand how MongoDB executes a query.

Example query:

```javascript
db.employees.find({
    department: "IT"
})
```

To inspect its execution plan:

```javascript
db.employees.find({
    department: "IT"
}).explain("executionStats")
```

### Important Fields

| Field | Purpose |
|---|---|
| winningPlan | Execution plan selected by MongoDB |
| stage | Execution stage, such as COLLSCAN or IXSCAN |
| totalDocsExamined | Number of documents examined |
| totalKeysExamined | Number of index keys examined |
| nReturned | Number of documents returned |
| executionTimeMillis | Reported execution time in milliseconds |

### COLLSCAN vs IXSCAN

**COLLSCAN – Collection Scan**

MongoDB scans documents in the collection to find matching records.

**IXSCAN – Index Scan**

MongoDB uses an index to locate matching records.

### Create an Index

```javascript
db.employees.createIndex({
    department: 1
})
```

Run explain again:

```javascript
db.employees.find({
    department: "IT"
}).explain("executionStats")
```

Compare execution plans and the number of documents examined.

**Important:**

- An index does not guarantee that every query will use it.
- MongoDB's query planner selects a plan based on the query and available indexes.
- `executionTimeMillis` is a diagnostic measurement, not a guaranteed measure of normal application latency.

---

## 9. Monitor Replication Lag

Replication lag means the delay between when an operation is applied on the primary and when it is applied on a secondary.

Example:

1. Primary receives an update.
2. Secondary has not applied that update yet.
3. Secondary is temporarily behind the primary.

### 9.1 Check Replica Set Status

```javascript
rs.status()
```

Look for:

- Member health.
- Member state.
- Heartbeat information.
- Replication-related timestamps.

### 9.2 Check Replication Information

```javascript
rs.printSecondaryReplicationInfo()
```

Provides information about secondary replication progress.

Check the primary's oplog window:

```javascript
rs.printReplicationInfo()
```

### Why is Replication Lag Important?

- Secondary reads may return stale data.
- Failover and recovery planning can be affected.
- A secondary that falls too far behind may need initial synchronization.

---

## 10. Monitor Index Usage

Indexes improve query performance, but unused indexes consume storage and add overhead to write operations.

MongoDB provides index statistics through `$indexStats`.

```javascript
db.employees.aggregate([
    {
        $indexStats: {}
    }
])
```

This provides index usage information, including access statistics.

You can inspect:

- Index name.
- Number of accesses.
- Time of the most recent access, where available.

**Important:** Do not immediately delete an index because its usage count is low. Consider the monitoring period, workload patterns, and whether the index supports occasional critical queries.

---

## 11. MongoDB Logs

MongoDB logs help investigate:

- Errors.
- Warnings.
- Startup problems.
- Database activity.
- Connection problems.
- Replication issues.

In Windows, the log file location depends on the `systemLog.path` setting in `mongod.cfg`.

Example:

```yaml
systemLog:
  destination: file
  path: C:\Program Files\MongoDB\Server\<version>\log\mongod.log
  logAppend: true
```

### Inspect Logs Using PowerShell

Display the last 50 lines:

```powershell
Get-Content "C:\Path\To\mongod.log" -Tail 50
```

Continuously monitor new log entries:

```powershell
Get-Content "C:\Path\To\mongod.log" -Wait
```

Look for:

- Connection errors.
- Authentication failures.
- Slow operations.
- Replication problems.
- Server startup or shutdown errors.
- Storage and resource warnings.

Replace the example path with your actual configured log file path.

---

## 12. MongoDB Atlas Monitoring

MongoDB Atlas provides a monitoring dashboard for managed MongoDB deployments.

You can monitor:

| Metric | What it tells you |
|---|---|
| Connections | Database connection usage |
| Operations | Read, write, and command activity |
| CPU | Processor utilization |
| Memory | Memory utilization |
| Disk | Storage consumption and performance |
| Network | Incoming and outgoing traffic |
| Query Insights | Query performance and problematic patterns |
| Replication | Replica set health and lag, where available |

### Where to Find Monitoring

1. Log in to MongoDB Atlas.
2. Open your project.
3. Select your database deployment.
4. Open the Metrics or Monitoring section.
5. Choose the time range you want to inspect.

Atlas dashboard features and metric availability depend on the deployment tier.

---

## 13. Configure Alerts in MongoDB Atlas

Monitoring helps you see what is happening. Alerts notify you when something needs attention.

Examples of alert conditions:

- CPU usage becomes high.
- Connections approach the configured limit.
- Disk storage becomes low.
- Replication lag increases.
- A deployment becomes unavailable.

### General Alert Configuration Steps

1. Open your Atlas project.
2. Go to Alerts.
3. Create a new alert.
4. Select the deployment and metric.
5. Configure the threshold and duration.
6. Select a notification method.
7. Save the alert.

Example: Configure an alert when CPU usage remains above 80% for a defined period.

The threshold is illustrative. Real thresholds should be selected based on workload and capacity.

---

## 14. Production Monitoring Architecture

Monitoring is important in real-world Node.js backend applications.

### Architecture

Angular Frontend  
↓  
Node.js Backend  
↓  
MongoDB Database  
↓  
Monitoring and Alerting

### Monitoring Components

**Metrics**

- Connections.
- CPU.
- Memory.

**Logs**

- Errors.
- Warnings.
- Database activity.

**Query Analysis**

- Slow queries.
- Index performance.

**Alerts**

- Threshold notifications.
- Database availability warnings.

The backend and database should be monitored separately. This helps identify whether a performance problem comes from application processing, database queries, or infrastructure.

---

## 15. Monitoring Tools Used in Real Projects

| Tool | Purpose |
|---|---|
| MongoDB Atlas Monitoring | Managed MongoDB metrics and dashboards |
| MongoDB Profiler | Database operation profiling |
| explain() | Query execution analysis |
| MongoDB Logs | Error and activity investigation |
| Prometheus | Metrics collection and monitoring |
| Grafana | Metrics dashboards and visualization |
| Datadog | Application and infrastructure monitoring |
| CloudWatch | AWS resource and application monitoring |

Not every project needs all these tools. Choose based on deployment architecture and monitoring requirements.

---

## 16. Practical Exercise – MongoDB Monitoring

Practise using your existing local MongoDB replica set.

### Task 1 – Check Server Health

```javascript
db.serverStatus()
```

Explore:

- Connections.
- Network.
- Memory.
- Operation statistics.

### Task 2 – Check Database Statistics

```javascript
use company

db.stats()
```

### Task 3 – Check Collection Statistics

```javascript
db.employees.stats()
```

### Task 4 – Check Active Operations

```javascript
db.currentOp({
    active: true
})
```

### Task 5 – Enable Slow Query Profiling

```javascript
db.setProfilingLevel(1, {
    slowms: 100
})
```

Inspect recorded operations:

```javascript
db.system.profile.find().sort({
    ts: -1
}).limit(10)
```

Disable profiling after testing:

```javascript
db.setProfilingLevel(0)
```

### Task 6 – Analyze Query Performance

```javascript
db.employees.find({
    department: "IT"
}).explain("executionStats")
```

Create an index and compare the execution plan:

```javascript
db.employees.createIndex({
    department: 1
})
```

### Task 7 – Check Replica Set Health

```javascript
rs.status()
```

```javascript
rs.printSecondaryReplicationInfo()
```

If you only have one data-bearing member, there will not be a secondary whose replication lag you can measure.

### Task 8 – Check Index Usage

```javascript
db.employees.aggregate([
    {
        $indexStats: {}
    }
])
```

**Exercise Goal:** Understand how to inspect MongoDB health, query performance, connections, indexes, and replication.

---

## 17. Important Interview Questions

### 1. What is MongoDB Monitoring?

MongoDB monitoring is the process of tracking database health, performance, connections, operations, storage, and resource utilization.

### 2. What is serverStatus()?

It is a MongoDB command that provides server-level statistics such as connections, operations, memory, network, and storage-engine information.

### 3. How do you check active database connections?

```javascript
db.serverStatus().connections
```

### 4. How do you monitor currently running operations?

```javascript
db.currentOp()
```

### 5. What is MongoDB Profiler?

The MongoDB Profiler records database operations according to the configured profiling level. It helps investigate slow queries and database activity.

### 6. What are the three profiling levels?

- 0 – Profiling disabled.
- 1 – Records slow operations based on the configured threshold.
- 2 – Records all operations.

### 7. How do you identify slow queries?

Use `explain("executionStats")` to inspect the query execution plan, documents examined, index keys examined, and execution statistics.

### 8. What is the difference between COLLSCAN and IXSCAN?

- COLLSCAN scans documents in a collection.
- IXSCAN scans an index to find matching records.

### 9. What is replication lag?

Replication lag is the delay between an operation being applied on the primary and being applied on a secondary.

### 10. How do you monitor index usage?

Use the `$indexStats` aggregation stage to inspect index access statistics.

### 11. How do you monitor MongoDB Atlas?

Use the Atlas monitoring dashboard to inspect CPU, memory, connections, operations, storage, network, and query performance.

### 12. What is the difference between monitoring and alerting?

Monitoring observes database metrics and health. Alerting notifies administrators when configured conditions or thresholds are reached.

### 13. Why is database monitoring important in production?

It helps detect performance bottlenecks, connection problems, slow queries, storage issues, and availability problems before they cause major application failures.

---

## 18. Lesson 56 Summary

Today we learned:

1. What is MongoDB monitoring?
2. Important database monitoring metrics.
3. `serverStatus()` and its important sections.
4. Database and collection statistics using `db.stats()` and `.stats()`.
5. Monitoring active operations using `currentOp()`.
6. Slow query profiling.
7. Query performance analysis using `explain()`.
8. Replication lag monitoring.
9. Index usage monitoring using `$indexStats`.
10. MongoDB logs and troubleshooting.
11. Atlas monitoring dashboards and alerts.
12. Production monitoring tools such as Prometheus, Grafana, and Datadog.

### Key Interview Takeaway

"In production, I monitor MongoDB using serverStatus, database statistics, currentOp, and the database profiler. I use explain execution statistics to investigate slow queries, monitor replication health, and use MongoDB Atlas dashboards and alerts to identify infrastructure and performance issues."

---

## Next Lesson

**Lesson 57 – MongoDB Performance Optimization**

Suggested topics:

- Query optimization.
- Index optimization.
- Compound indexes.
- Covered queries.
- Query execution plans.
- Avoiding unnecessary collection scans.
- MongoDB performance best practices.