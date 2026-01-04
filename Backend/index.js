const connnectToMongo = require("./db"); //import database
const express = require("express"); //import express
const cors = require("cors");

connnectToMongo();

const app = express(); //Store method and variable into app variable from express() function
const port = 5000;

app.use(cors()); // allows all domains
app.use(express.json());

//Available Routes
app.use("/api/auth", require("./Routes/auth")); //import Routes
app.use("/api/notes", require("./Routes/notes")); //import Routes

//This is a way to create route but not manageable; so an another way to manage route
// app.get("/login", (req, res) => {
//   res.send("Hello login!"); //Send Response
// });

// app.get("/signup", (req, res) => {
//   res.send("Hello signup");
// });

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`); //link to access response
});
