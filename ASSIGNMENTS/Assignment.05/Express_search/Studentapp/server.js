const express = require('express');
const mongoose=require('mongoose');
const app = express();
//read html from
app.use(express.urlencoded({extended: true}));
//connect mongodb
mongoose.connect("mongodb://127.0.0.1:27017//studentsdb")
.then(()=>console.log("mongodbconnection successful"))
.catch((err)=>console.log(err));
//create student schema
const studentSchema=new mongoose.Schema({
    name: String,
    email: String,
    rollno: String,
    branch: String
});
//create student model
const Student = mongoose.model('Student', studentSchema);
//display html page
const path=require('path');
app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"/index.html"));
});
//store student data in mongodb
app.post("/addstudent",(req,res)=>{
    const student=new Student({
        name:req.body.name,
        email:req.body.email,
        rollno:req.body.rollno,
        branch:req.body.branch
    });
    student.save()
    .then(()=>res.send("Student added successfully"))
    .catch((err)=>res.send("Error adding student"));
});
app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})