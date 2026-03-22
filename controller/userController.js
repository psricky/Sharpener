
const db=require('../utils/db')

const addUserEntry=(req,res)=>{
    const {name,email}=req.body
    const addQuery="INSERT INTO users (name,email) VALUES (?,?)"

    db.execute(addQuery,[name,email],(err)=>{
        if(err){
            console.log(err.message)
            res.status(500).send(err.message)
            db.end()
            return
        }
        res.status(200).send('User added')
    })

}
const getUsers=(req,res)=>{
    const getQuery="SELECT * FROM users"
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
    addUserEntry,
    getUsers
}
