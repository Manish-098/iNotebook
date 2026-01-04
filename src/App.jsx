import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./Component/About";
import NoteState from "./Context/NoteState";
import Home from "./Component/Home";
import Header from "./Component/Header";
import Alert from "./Component/Alert";
import Singup from "./Component/Singup";
import Login from "./Component/Login";
import { useState } from "react";

function App() {
  const [alert, setAlert] = useState(null);

  let showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type,
    });

    setTimeout(() => {
      setAlert(null);
    }, 1500);
  };
  return (
    <>
      <NoteState>
        <BrowserRouter>
          <Header />
          <Alert alert={alert} />
          <Routes>
            <Route path="/" element={<Home showAlert={showAlert} />} />
            <Route path="/about" element={<About />} />
            <Route path="/Login" element={<Login showAlert={showAlert} />} />
            <Route path="/Singup" element={<Singup showAlert={showAlert} />} />
          </Routes>
        </BrowserRouter>
      </NoteState>
    </>
  );
}

export default App;
