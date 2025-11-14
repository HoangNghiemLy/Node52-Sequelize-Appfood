import { responseError } from "./response.helper.js"

export const handleError = (err, req, res, next) => { 

    const resData = responseError(err.message,err.code, err.stack)

    return res.status(resData.code).json(resData)
 }

 export class BadRequestException extends Error {
    constructor(message =`BadRequestException`){
        super(message)
        this.code = 400
    }
 } 

 export class ForbiddenRequestException extends Error {
    constructor(message =`BadRequestException`){
        super(message)
        this.code = 400
    }
 }