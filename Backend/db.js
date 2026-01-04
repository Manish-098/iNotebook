const mongoose = require("mongoose");
const mongooseURI = "mongodb://localhost:27017/inotebook";

const connnectToMongo = async () => {
  // 👉 Local MongoDB (agar tumne apne system me install kiya hai)
  const conn = await mongoose.connect(mongooseURI);
  console.log(`✅ MongoDB connected: ${conn.connection.host}`);
};

module.exports = connnectToMongo;
