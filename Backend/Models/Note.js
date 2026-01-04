const mongoose = require("mongoose");
const { Schema } = mongoose;

const noteSchema = new Schema({
  //Creating Schema
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },

  tag: {
    type: String,
    default: "General",
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

const Note = mongoose.model("note", noteSchema); //mongoose.model(modelName, schema);
Note.createIndexes();
module.exports = Note; // exports model
