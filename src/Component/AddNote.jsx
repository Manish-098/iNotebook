import { useContext, useState } from "react";
import NoteContext from "../Context/NoteContext";

function AddNote({ showAlert }) {
  const { addNote } = useContext(NoteContext);

  const [note, setNote] = useState({ title: "", description: "", tag: "" });

  const handleAddNote = (e) => {
    e.preventDefault();
    addNote(note.title, note.description, note.tag);
    setNote({ title: "", description: "", tag: "" });
    showAlert("Added successfully", "success");
  };

  const handleOnchange = (e) => {
    const value = e.target.value;
    setNote({ ...note, [e.target.name]: value });
  };

  return (
    <div className="container my-2">
      <h1>Add a note</h1>
      <form onSubmit={handleAddNote}>
        <div className="mb-3">
          <label htmlFor="title" className="form-label">
            Title
          </label>
          <input
            type="text"
            className="form-control"
            id="title"
            name="title"
            onChange={handleOnchange}
            minLength={5}
            required
            value={note.title}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="description" className="form-label">
            Description
          </label>
          <textarea
            className="form-control"
            id="description"
            name="description"
            rows={4}
            onChange={handleOnchange}
            minLength={5}
            required
            value={note.description}
          ></textarea>
        </div>

        <div className="mb-3">
          <label htmlFor="tag" className="form-label">
            Tag
          </label>
          <input
            type="text"
            className="form-control"
            id="tag"
            name="tag"
            value={note.tag}
            onChange={handleOnchange}
            minLength={2}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
}

export default AddNote;
