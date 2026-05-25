const express = require('express');
const mongoose = require('mongoose');
const Student = require('./src/model/student');
const app =express();
const PORT = 3000;

app.use(express.json());
const  cors = require('cors');
app.use(cors({origin:'http://localhost:3001'}));

mongoose.connect('mongodb://localhost:27017/student')
.then(()=>  console.log('MongoDB connected successfully'))
.catch(err =>console.log(err));

//server connection
app.listen(PORT,()=>{
    console.log(`server is running on http://localhost:${PORT}`);
});

// Get All Students
app.get('/students', async (req, res) => {
    const students = await Student.find();
    res.send(students);
  });

   // Get Single Student
   app.get('/students/:id', async (req, res) => {
    const student = await Student.findById(req.params.id);
    res.send(student);
  });

  // Update Student
  app.put('/students/:id', async (req, res) => {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new:true });
    res.send(student,{message:'Student Information has been updated'});
  });

  // Delete Student
  app.delete('/students/:id', async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.send({ message:'Student Information has been deleted' });
  });

  app.post('/students', async (req, res) => {
    const student = new Student(req.body);
    await student.save();
    res.send(student);
  });
  
