import express from 'express'
import orderController from '../controllers/order.controller.js'

const orderRouter = express.Router()

orderRouter.post(`/orderfood`,orderController.orderFood)

export default orderRouter