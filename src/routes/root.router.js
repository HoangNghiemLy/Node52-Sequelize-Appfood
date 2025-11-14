import express from 'express'
import like_resRouter from './like_res.router.js'
import rate_resRouter from './rate_res.router.js'
import orderRouter from './order.router.js'


const rootRouter = express.Router()

// check server
rootRouter.get(`/`,(req, res, next) => { res.json(`Check Server BT Res OK!`) })

// like res
rootRouter.use(`/like_res`,like_resRouter)

// rate res
rootRouter.use(`/rate_res`,rate_resRouter)

// order
rootRouter.use(`/order`,orderRouter)

export default rootRouter