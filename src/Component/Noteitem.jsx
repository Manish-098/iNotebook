import { MdDelete } from "react-icons/md";
import { GrUpdate } from "react-icons/gr";
import { useContext } from "react";
import NoteContext from "../Context/NoteContext";

function Noteitem({ note, update, showAlert }) {
  const { deleteNote } = useContext(NoteContext);

  return (
    <div className="col-md-3">
      <div className="card my-3">
        <div className="card-body">
          <h5 className="card-title">{note.title}</h5>
          <p className="card-text">{note.description}</p>
        </div>
        <div className="m-2">
          <button className="btn btn-info me-4" onClick={() => update(note)}>
            Update <GrUpdate />
          </button>
          <button
            className="btn btn-danger"
            onClick={() => {
              deleteNote(note._id);
              showAlert("Deleted Successfully", "success");
            }}
          >
            Delete <MdDelete />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Noteitem;
