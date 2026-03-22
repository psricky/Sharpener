
const express=require('express')
const router=express.Router()

const busController=require('../controller/busController')

router.post('/add',busController.addBusEntry)
router.get('/:availableSeats',busController.getBusesWithSeats)

module.exports=router
