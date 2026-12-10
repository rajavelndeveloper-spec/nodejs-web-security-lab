const { MongoClient } = require("mongodb");

const client = new MongoClient(process.env.MONGODB_URI, {
    maxPoolSize: 20,
    minPoolSize: 2
});

async function connectDB() {
    await client.connect();

    console.log("Connected to MongoDB Atlas");

    return client.db("sample_mflix");
}

module.exports = {
    connectDB,
    client
};