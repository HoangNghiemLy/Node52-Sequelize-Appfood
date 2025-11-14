import { responseSuccess } from "../common/helpers/response.helper.js"
import like_resService from "../services/like_res.service.js"

const like_resController = {
    likeListByRestId: async (req, res, next) => { 
        try {
            const likeList = await like_resService.likeListByRestId(req)
            const resData = responseSuccess(likeList, `Get like list by Rest successfully!`, 200)

            return res.status(resData.code).json(resData)
        } catch (error) {
            next(error)
        }
     },
     likeListByUserId: async (req, res, next) => { 
        try {
            const likeList = await like_resService.likeListByUserId(req)
            const resData = responseSuccess(likeList, `Get like list by User successfully!`, 200)

            return res.status(resData.code).json(resData)
        } catch (error) {
            next(error)
        }
     },
     like: async (req, res, next) => { 
        try {
            const likeRes = await like_resService.like(req)
            const resData = responseSuccess(likeRes, `like successfully!`, 200)

            return res.status(resData.code).json(resData)
        } catch (error) {
            next(error)
        }
     },
     unlike: async (req, res, next) => { 
        try {
            const unlikeRes = await like_resService.unlike(req)
            const resData = responseSuccess(unlikeRes, `unlike successfully!`, 200)

            return res.status(resData.code).json(resData)
        } catch (error) {
            next(error)
        }
     }


}

export default like_resController