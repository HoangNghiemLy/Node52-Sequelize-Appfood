import express from 'express'
import rate_resController from '../controllers/rate_res.controller.js'

const rate_resRouter = express.Router()

rate_resRouter.get(`/restaurant/:id`,rate_resController.rateListByRestId)

rate_resRouter.get(`/user/:id`,rate_resController.rateListByUserId)

rate_resRouter.post(`/rate`,rate_resController.rate)


//rate_resRouter.get(`/user`,rate_resController.rateListByUserId)

export default rate_resRouter