import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filePath = path.join(__dirname, "requests.json");

app.use(cors());
app.use(express.json());


// Read data
const getRequests = () => {
  const data = fs.readFileSync(filePath, "utf-8");

  return JSON.parse(data);
};


// Write data
const saveRequests = (requests) => {
  fs.writeFileSync(
    filePath,
    JSON.stringify(requests, null, 2)
  );
};


// GET all
app.get("/api/requests", (req, res) => {

  const requests = getRequests();

  res.json(requests);

});


// GET by ID
app.get("/api/requests/:id", (req, res) => {

  const requests = getRequests();

  const request = requests.find(
    (item) => item.id === req.params.id
  );

  if (!request) {

    return res.status(404).json({
      message: "Request not found"
    });

  }

  res.json(request);

});


// POST
app.post("/api/requests", (req, res) => {

  const requests = getRequests();

  const {
    studentName,
    email,
    category,
    description,
    priority
  } = req.body;


  if (
    !studentName ||
    !email ||
    !category ||
    !description ||
    !priority
  ) {

    return res.status(400).json({
      message: "All fields are required"
    });

  }


  const newRequest = {

    id: Date.now().toString(),

    studentName,

    email,

    category,

    description,

    priority

  };


  requests.push(newRequest);

  saveRequests(requests);

  res.status(201).json(newRequest);

});


// PUT
app.put("/api/requests/:id", (req, res) => {

  const requests = getRequests();

  const index = requests.findIndex(
    (item) => item.id === req.params.id
  );


  if (index === -1) {

    return res.status(404).json({
      message: "Request not found"
    });

  }


  const {
    studentName,
    email,
    category,
    description,
    priority
  } = req.body;


  requests[index] = {

    id: requests[index].id,

    studentName,

    email,

    category,

    description,

    priority

  };


  saveRequests(requests);

  res.json(requests[index]);

});


// DELETE
app.delete("/api/requests/:id", (req, res) => {

  const requests = getRequests();

  const newRequests = requests.filter(
    (item) => item.id !== req.params.id
  );


  if (
    newRequests.length ===
    requests.length
  ) {

    return res.status(404).json({
      message: "Request not found"
    });

  }


  saveRequests(newRequests);

  res.json({
    message: "Request deleted successfully"
  });

});


// Start server
app.listen(PORT, () => {

  console.log(
    `Server running at http://localhost:${PORT}`
  );

});