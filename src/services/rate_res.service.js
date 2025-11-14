import { now } from "sequelize/lib/utils"
import { BadRequestException } from "../common/helpers/error.helper.js"
import models from "../common/sequelize/init.sequelize.js"

const rate_restService = {
    rateListByRestId: async (req) => { 
        const {id} = req.params
        const rateList = await models.rate_res.findAll({
            attributes: { exclude: ['id'] }, // Loại bỏ trường 'id'
            raw:true,
            where:{
                res_id: id
            }
        })
        if(!rateList[0]){
            throw new BadRequestException('Data not found!')
        }
        return rateList
     },
     rateListByUserId: async (req) => { 
        const {id} = req.params
        const rateList = await models.rate_res.findAll({
            attributes: { exclude: ['id'] }, // Loại bỏ trường 'id'
            raw:true,
            where:{
                user_id: id
            }
        })
        if(!rateList[0]){
            throw new BadRequestException('Data not found!')
        }
        return rateList
     },
     rate: async (req) => { 
        const {user_id, res_id, amount} = req.body
        //Check rate if exist
        const rateExist = await models.rate_res.findAll({
            attributes: { exclude: ['id'] }, // Loại bỏ trường 'id'
            raw:true,
            where:{
                user_id,
                res_id
            }
        })

        if(rateExist){
            throw new BadRequestException('You have rate this restaurant!')
        }

        const rate = await models.rate_res.create({
            user_id,
            res_id,
            amount,
            date_rate: new Date()
        },
        {
            fields: ['user_id', 'res_id','amount','date_rate'] // Specify only the fields to insert
          })
        return rate
     }

}

export default rate_restService