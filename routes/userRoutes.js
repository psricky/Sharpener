
const express=require('express')
const router=express.Router()

const userController=require('../controller/userController')

router.post('/add',userController.addUserEntry)
router.get('/',userController.getUsers)


module.exports=router
