const express = require("express");
const router = express.Router();
const fetchuser = require("../middleware/fetchuser");
const Note = require("../Models/Note");
const { body, validationResult } = require("express-validator");

//Router 1: get all notes using: get "api/notes/fetchallnotes". login required
router.get("/fetchallnodes", fetchuser, async (req, res) => {
  try {
    //Finding notes of particular user from the database
    const notes = await Note.find({ user: req.user.id });
    //Sending the notes as a response
    res.json(notes);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Internal Server Error");
  }
});

//Router 2: Add a note using: post "api/notes/addnote". login required
router.post(
  "/addnote",
  fetchuser,
  //condition to check that user has filled these feilds  properly or not. if not return a error with message
  [
    body("title")
      .trim()
      .notEmpty()
      .withMessage("Title is required")
      .isLength({ min: 2 })
      .withMessage("Title must be at least 2 chars"),
    body("description")
      .isLength({ min: 3 })
      .withMessage("Description must be >= 3 chars"),
    body("tag").optional().trim(),
  ],
  async (req, res) => {
    //If there are errors, return Bad request and the errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      // send structured error response
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      //Destructuring the req.body from the request according to our Note schema
      const { title, description, tag } = req.body;
      //Creating a new note object
      const note = new Note({
        title: req.body.title,
        description: req.body.description,
        tag: req.body.tag,
        user: req.user.id,
      });
      //Saving the note to the database
      const savedNote = await note.save();
      //Sending the saved note as a response
      res.json(savedNote);
    } catch (err) {
      //Securely handling error
      console.error(err.message);
      //Error message for internal server error
      res.status(500).send("Internal Server Error");
    }
  }
);

//Router 3: Updating a note using: put "api/notes/updatenote". login required
router.put("/updatenote/:id", fetchuser, async (req, res) => {
  // res.send("Update an existing note");
  const { title, description, tag } = req.body;
  try {
    // Create a newNote object
    const newNote = {};
    //Store data in newNote object if user updates any feild
    if (title) {
      newNote.title = title;
    }
    if (description) {
      newNote.description = description;
    }
    if (tag) {
      newNote.tag = tag;
    }
    // Find the note to be updated and update it
    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).send("Not Found");
    }
    // Allow updation only if user owns this Note
    if (note.user.toString() !== req.user.id) {
      return res.status(401).send("Not Allowed");
    }
    // Find the note to be updated and update it
    const updatenote = await Note.findByIdAndUpdate(
      req.params.id,
      { $set: newNote },
      { new: true }
    );
    //Sending the updated note as a response
    res.json(updatenote);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Internal Server Error");
  }
});

//Router 4: delete a note using: delete "api/notes/deletenote". login required
router.delete("/deletenote/:id", fetchuser, async (req, res) => {
  try {
    // res.send("Delete an existing note");
    const note = await Note.findById(req.params.id);
    //If note not found
    if (!note) {
      return res.status(404).send("Not Found");
    }
    // Allow deletion only if user owns this Note
    if (note.user.toString() !== req.user.id) {
      return res.status(401).send("Not Allowed");
    }
    // Find the note to be deleted and delete it
    const deletedNote = await Note.findByIdAndDelete(req.params.id);
    //Sending the deleted note as a response
    res.json({ deletedNote: deletedNote });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Internal Server Error");
  }
});
module.exports = router;
