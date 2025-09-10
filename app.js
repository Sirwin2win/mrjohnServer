const express = require("express");
const DBConnection = require("./config/db");
const dotenv = require("dotenv").config();
const categoryRoute = require("./routes/categoryRoutes");
const productRoute = require("./routes/productRoutes");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express();

DBConnection();

const students = [
  { id: 1, name: "John Doe", email: "johndoe@gmail.com" },
  { id: 2, name: "Peter Doe", email: "peterdoe@gmail.com" },
  { id: 3, name: "Jane Doe", email: "janedoe@gmail.com" },
  { id: 4, name: "Mary Doe", email: "marydoe@gmail.com" },
];
const stud = [
  { id: 1, name: "John Doe", email: "johndoe@gmail.com" },
  { id: 2, name: "Peter Doe", email: "peterdoe@gmail.com" },
  { id: 3, name: "Jane Doe", email: "janedoe@gmail.com" },
  { id: 4, name: "Mary Doe", email: "marydoe@gmail.com" },
];
stud.map((v) => {
  students.push(v);
});

app.use(express.json());
app.use(bodyParser.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: false }));
app.use(cors());
app.use(express.static("public"));
app.use("/api/category", categoryRoute);
app.use("/api/products", productRoute);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/greet", (request, response) => {
  response.send("Good evening, what a day");
});

// Getting all the students
app.get("/students", (req, res) => {
  res.send(students);
});
// Getting specific student
app.get("/student/:id", (req, res) => {
  const { id } = req.params;
  const student = students.find((v) => {
    return v.id == id;
  });
  res.send(student);
});
// Posting more students into the student array
app.post("/students", (req, res) => {
  const student = {
    id: students.length + 1,
    name: req.body.name,
    email: req.body.email,
  };
  students.push(student);
  if (student) {
    res.send(student);
  } else {
    res.status(404).send("Something went wrong");
  }
});

// Updating the students array
app.put("/student/:id", (req, res) => {
  const { id } = req.params;
  let student = students.find((v) => {
    return v.id == id;
  });
  student.name = req.body.name;
  student.email = req.body.email;
  res.send(student);
});
// Delete a student
app.delete("/student/:id", (req, res) => {
  const { id } = req.params;
  const student = students.filter((v) => {
    return v.id != id;
  });
  if (student) {
    res.status(200).json({
      success: true,
      message: "Student deleted successfully",
      student,
    });
  } else {
    res.send("Student not found");
  }
});

const port = process.env.PORT || 7000;

app.listen(port, () => {
  console.log(`http://localhost:${port}`);
});
