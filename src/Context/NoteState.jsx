import { useState } from "react";
import NoteContext from "./NoteContext";

const NoteState = (props) => {
  const host = "http://localhost:5000";

  const [Notes, setNotes] = useState([]);

  // Fetch All notes function
  const getAllNotes = async () => {
    //API Call
    try {
      const res = await fetch(`${host}/api/notes/fetchallnodes`, {
        method: "get",
        headers: {
          "Content-Type": "application/json",
          authtoken: localStorage.getItem("token"),
        },
      });
      const data = await res.json();
      setNotes(data);
    } catch (error) {
      console.log(error.message);
    }
  };
  // End Fetch All notes function

  //Add a note
  const addNote = async (title, description, tag) => {
    //API Call
    try {
      const res = await fetch(`${host}/api/notes/addnote`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authtoken: localStorage.getItem("token"),
        },
        body: JSON.stringify({ title, description, tag }),
      });

      const note = {
        _id: "692bf2e7b62e7af68fe5c0497899",
        user: "691989196693292d06928a56",
        title: title,
        description: description,
        tag: tag,
        date: "2025-11-30T07:31:51.589Z",
        __v: 0,
      };
      setNotes(Notes.concat(note));
    } catch (error) {
      console.log(error.message);
    }
  };
  // End Add note function

  //Delete a note
  const deleteNote = async (id) => {
    // API CALL
    try {
      const res = await fetch(`${host}/api/notes/deletenote/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          authtoken: localStorage.getItem("token"),
        },
      });
      const newNotes = Notes.filter((note) => note._id !== id);
      setNotes(newNotes);
    } catch (error) {
      console.log(error.message);
    }
  };
  //End delete note

  //Start Edit a note
  const editNote = async (id, title, description, tag) => {
    //API Call
    try {
      const res = await fetch(`${host}/api/notes/updatenote/${id}`, {
        method: "put",
        headers: {
          "Content-Type": "application/json",
          authtoken: localStorage.getItem("token"),
        },
        body: JSON.stringify({ title, description, tag }),
      });

      const data = await res.json();
    } catch (error) {
      console.log(error.message);
    }
    let newNotes = JSON.parse(JSON.stringify(Notes));
    for (let index = 0; index < newNotes.length; index++) {
      let element = newNotes[index];
      if (element._id == id) {
        newNotes[index].title = title;
        newNotes[index].description = description;
        newNotes[index].tag = tag;
        break;
      }
    }
    setNotes(newNotes);
  };
  //End Edit a note

  return (
    <NoteContext.Provider
      value={{ Notes, getAllNotes, addNote, deleteNote, editNote }}
    >
      {props.children}
    </NoteContext.Provider>
  );
};

export default NoteState;
