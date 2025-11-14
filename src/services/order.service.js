import { BadRequestException } from "../common/helpers/error.helper.js"
import models from "../common/sequelize/init.sequelize.js"

const orderService = {
    orderFood: async(req) => { 
        const{user_id, food_id, amount, code, arr_sub_id}= req.body

        //check if null
        if(!user_id || !food_id || !amount){
            throw new BadRequestException(`Please fullfill all fields!`)
        }

        const order = await models.order.create({
            user_id, 
            food_id, 
            amount, 
            code, 
            arr_sub_id
        },
        {
            fields: ['user_id', 'food_id','amount','code','arr_sub_id'] // Specify only the fields to insert
          }
         )
         return order
     }
}

export default orderService