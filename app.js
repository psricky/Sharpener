const express=require('express')
const app=express()
const mysql=require('mysql2')

const connection=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'Waheguru@083',
    database:'busbookingsystemdb'
})

connection.connect((err)=>{
    if(err){
        console.log(err)
        return
    }
    console.log('Database connected')
})

const usersTable=`
CREATE TABLE Users(
    id INT  PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL
)`

connection.query(usersTable,(err)=>{
    if(err){
        console.log(err)
        return
    }
    console.log('Users table created')
})

const busesTable=`
    CREATE TABLE Buses(
    id INT PRIMARY KEY AUTO_INCREMENT,
    busNumber VARCHAR(255) NOT NULL,
    totalSeats INT NOT NULL,
    availableSeats INT NOT NULL
)`

connection.query(busesTable,(err)=>{
    if(err){
        console.log(err)
        return
    }
    console.log('Buses table created')
})

const bookingsTable=`
    CREATE TABLE Bookings(
        id INT PRIMARY KEY AUTO_INCREMENT,
        seatNumber INT NOT NULL
)`

connection.query(bookingsTable,(err)=>{
    if(err){
        console.log(err)
        return
    }
    console.log('Bookings table created')
})

const paymentsTable=`
    CREATE TABLE Payments(
        id INT PRIMARY KEY AUTO_INCREMENT,
        amountPaid DECIMAL(10,2) NOT NULL,
        paymentStatus VARCHAR(255) NOT NULL
)`

connection.query(paymentsTable,(err)=>{
    if(err){
        console.log(err)
    }
    console.log('Payments table created')
})

app.listen(3000,()=>{
    console.log('Server is running')
})