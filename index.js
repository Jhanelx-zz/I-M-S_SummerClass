const express = require("express"); 
const mongoose = require("mongoose");
const port = 3000;

// Load environment variables right under the port declaration
require("dotenv").config(); 

const { add, subtract } = require("./helpers/math");
console.log(subtract(90, 12)); // Expected output: 78

const { result } = require("./helpers/loggers/result");
console.log(result()); // Expected output: The logic process is successfully loaded

const connectionString = process.env.CONNECT_STRING;
const app = express();

mongoose
  .connect(connectionString)  
  .then(() => console.log("Connected to MongoDB")) 
  .catch((err) => console.log(err));  
  
app.get("/", (req, res) => {
	res.send("This is the Main");
});

app.get("/about", (req, res) => {
	res.send("This is the About Page");
});

app.get("/contact", (req, res) => {
	res.send("This is the Contact Page");
});

app.get("/home", (req, res) => {
	res.send("This is the Home Page");
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`); 
});



//password mongodb: 123456

//password mongodb: 78-P5Gw:52Z6X_W

//username: mariaeloisebernesejaranilla_db_user