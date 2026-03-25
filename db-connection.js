const mysql = require('mysql2');  //imports MySQL driver for Node


//Create database connection
const connection = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'root123',
    database:'testdb'
})


connection.connect((err)=>{
    if(err){
        console.log(err);
        return;
    }
    console.log('Connection has been created');

    const creationQuery = `create table IF NOT EXISTS students(
    id int auto_increment primary key,
    name varchar(20),
    email varchar(20)
    )`
    
    connection.execute(creationQuery,(err)=>{
        if(err){
            console.log(err);
            connection.end();
            return;
        }
        console.log('Table is created')
    })
})


module.exports = connection;