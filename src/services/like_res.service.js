
import { BadRequestException } from "../common/helpers/error.helper.js"
import models from "../common/sequelize/init.sequelize.js"

const like_resService = {
    likeListByRestId: async (req) => { 
        const {id} = req.params

        const likeList = await models.like_res.findAll({
            attributes: { exclude: ['id'] }, // Loại bỏ trường 'id'
            raw:true,
            where:{
                res_id: id
            }
          },
        )

        if(!likeList[0]){
            throw new BadRequestException(`No data found!`)
        }

        return likeList
     },
     likeListByUserId: async (req) => { 
        const {id} = req.params

        const likeList = await models.like_res.findAll({
            attributes: { exclude: ['id'] }, // Loại bỏ trường 'id'
            raw:true,
            where:{
                user_id: id
            }
          },
        )

        if(!likeList[0]){
            throw new BadRequestException(`No data found!`)
        }

        return likeList
     },
     like: async (req) => { 
        const {user_id, res_id} = req.body

        //check đã like trước đó chưa
        const existLike = await models.like_res.findAll({
            attributes: { exclude: ['id'] }, // Loại bỏ trường 'id'
            raw:true,
            where:{
                user_id: user_id,
                res_id: res_id
            }
          },
        )
        if(existLike[0]){
            throw new BadRequestException(`user has already liked this restaurant before!`)
        }

        const like = await models.like_res.create({
            user_id: user_id,
            res_id: res_id,
            date_like: new Date()
          },
          {
            fields: ['user_id', 'res_id','date_like'] // Specify only the fields to insert
          }
        )

        return like
     },
     unlike: async (req) => { 
        const {user_id, res_id} = req.body

        //check đã like trước đó chưa
        const existLike = await models.like_res.findAll({
            attributes: { exclude: ['id'] }, // Loại bỏ trường 'id'
            raw:true,
            where:{
                user_id: user_id,
                res_id: res_id
            }
          },
        )
        if(!existLike[0]){
            throw new BadRequestException(`Cannot unlike because user has not liked before!`)
        }

        const unlike = await models.like_res.destroy({
            where:{
                user_id: user_id,
                res_id: res_id
            }
          }
        )

        return unlike
     }

}

export default like_resService