import { responseSuccess } from "../common/helpers/response.helper.js"
import rate_restService from "../services/rate_res.service.js"

const rate_resController = {
    rateListByRestId: async(req, res, next) => { 
        try {
            const rateList = await rate_restService.rateListByRestId(req)

            const resData = responseSuccess(rateList, `Get rate list by RestId successfully!`, 200)

            return res.status(resData.code).json(resData)
        } catch (error) {
            next(error)
        }
     },
     rateListByUserId: async(req, res, next) => { 
        try {
            const rateList = await rate_restService.rateListByUserId(req)

            const resData = responseSuccess(rateList, `Get rate list by UserId successfully!`, 200)

            return res.status(resData.code).json(resData)
        } catch (error) {
            next(error)
        }
     },
     rate: async(req, res, next) => { 
        try {
            const rate = await rate_restService.rate(req)

            const resData = responseSuccess(rate, `Rate successfully!`, 200)

            return res.status(resData.code).json(resData)
        } catch (error) {
            next(error)
        }
     }

}

export default rate_resController