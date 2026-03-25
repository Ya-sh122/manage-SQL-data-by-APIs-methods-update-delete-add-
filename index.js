const express = require('express');  //imports Express.js
const db = require('./utils/db-connection');
const studentRoutess = require('./routes/studentRoutes');
const app = express();

app.use(express.json());



// Creates a route
app.use('/students', studentRoutess);



app.listen(3000,(err)=>{
    console.log('Server is running')
})



