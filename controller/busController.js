
const db=require('../utils/db')

const addBusEntry=(req,res)=>{
    const{busNumber,totalSeats,availableSeats}=req.body
    const addBusQuery="INSERT INTO buses (busNumber,totalSeats,availableSeats) VALUES (?,?,?)"
    db.execute(addBusQuery,[busNumber,totalSeats,availableSeats],(err)=>{
        if(err){
            console.log(err.message)
            res.status(500).send(err.message)
            return
        }
        res.status(200).send('Bus added with total seats and available seats')
    })
}

const getBusesWithSeats=(req,res)=>{
  
    const getQuery="SELECT * FROM buses WHERE availableSeats>10"
    db.execute(getQuery,(err,result)=>{
        if(err){
            console.log(err.message)
        res.status(500).send(err.message)
        return
        }
        res.status(200).json(result)
    })
}

module.exports={
    addBusEntry,
    getBusesWithSeats
}
