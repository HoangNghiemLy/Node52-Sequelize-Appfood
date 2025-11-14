import { responseSuccess } from "../common/helpers/response.helper.js"
import orderService from "../services/order.service.js"

const orderController = {
    orderFood: async (req, res , next) => { 
       try {
        const order = await orderService.orderFood(req)
        const resData = responseSuccess(order, `Order food successfully`,  200)
        return res.status(resData.code).json(resData)
       } catch (error) {
        next(error)
       }


     }
}

export default orderController