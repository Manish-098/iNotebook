import { useContext, useEffect, useState } from "react";
import NoteContext from "../Context/NoteContext";
import Noteitem from "./Noteitem";
import AddNote from "./AddNote";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";

function Notes({ showAlert }) {
  const { Notes, getAllNotes, editNote } = useContext(NoteContext);

  let navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("token")) {
      getAllNotes();
    } else {
      navigate("/login");
    }
  }, []);

  const [note, setNote] = useState({
    id: "",
    etitle: "",
    edescription: "",
    etag: "",
  });

  const ref = useRef(null);
  const refClose = useRef(null);

  const handleOnchange = (e) => {
    const value = e.target.value;
    setNote({ ...note, [e.target.name]: value });
  };

  const update = (currentNote) => {
    ref.current.click();
    setNote({
      id: currentNote._id,
      etitle: currentNote.title,
      edescription: currentNote.description,
      etag: currentNote.tag,
    });
  };

  const handleUpdateNote = (e) => {
    e.preventDefault();
    editNote(note.id, note.etitle, note.edescription, note.etag);
    refClose.current.click();
    showAlert("Updated successfully", "success");
  };

  return (
    <>
      <AddNote showAlert={showAlert} />
      <button
        ref={ref}
        type="button"
        className="btn btn-primary d-none "
        data-bs-toggle="modal"
        data-bs-target="#exampleModal"
      >
        Launch demo modal
      </button>

      <div
        className="modal fade"
        id="exampleModal"
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="exampleModalLabel">
                Edit Note
              </h1>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <form onSubmit={handleUpdateNote}>
              <div className="modal-body">
                <div className="mb-3">
                  <label htmlFor="etitle" className="form-label">
                    Title
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="etitle"
                    name="etitle"
                    value={note.etitle}
                    onChange={handleOnchange}
                    minLength={5}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="edescription" className="form-label">
                    Description
                  </label>
                  <textarea
                    value={note.edescription}
                    className="form-control"
                    id="edescription"
                    name="edescription"
                    rows={4}
                    onChange={handleOnchange}
                    minLength={5}
                    required
                  ></textarea>
                </div>

                <div className="mb-3">
                  <label htmlFor="etag" className="form-label">
                    Tag
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    value={note.etag}
                    id="etag"
                    name="etag"
                    onChange={handleOnchange}
                    minLength={2}
                    required
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  ref={refClose}
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>
                <button type="submit" className="btn btn-primary">
                  Update Note
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <div className="container my-1">
        <h1>Your Notes</h1>
        <div className="row">
          {Notes.length === 0 && <h3>There is no notes availabe</h3>}
          {Notes.map((note) => {
            return (
              <Noteitem note={note} update={update} showAlert={showAlert} />
            );
          })}
        </div>
      </div>
    </>
  );
}

export default Notes;
