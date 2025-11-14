
import express from 'express'
import like_resController from '../controllers/like_res.controller.js'

const like_resRouter = express.Router()

like_resRouter.get(`/restaurant/:id`, like_resController.likeListByRestId)

like_resRouter.get(`/user/:id`,like_resController.likeListByUserId)

like_resRouter.post(`/like`,like_resController.like)

like_resRouter.post(`/unlike`,like_resController.unlike)

export default like_resRouter