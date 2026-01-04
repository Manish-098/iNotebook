const mongoose = require("mongoose");
const { Schema } = mongoose;

const userSchema = new Schema({
  //Creating Schema
  name: {
    type: String,
    required: true,
  }, // key: {type: datatype} or key:datatype
  email: {
    type: String,
    required: true,
    unique: true,
  },

  password: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

const User = mongoose.model("user", userSchema); //mongoose.model(modelName, schema);
User.createIndexes();
module.exports = User; // exports model
