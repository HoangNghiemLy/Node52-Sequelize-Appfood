export const responseSuccess = (metadata = null, message = `OK`,code = 200) => { 

    if(typeof code !== `number`){
        code = 200
    }

    const resData = {
        status: `success`,
        code: code,
        message: message,
        metadata: metadata,       
        doc: `api.domain.com/doc`
    }
    return resData
 }

 export const responseError = (message = `Internal Server Error`, code = 500, stack = null) => { 
    if(typeof code !== `number`){
        code = 500
    }

    const resData = {
        status: `error`,
        code: code,
        message: message,  
        stack: stack
    }
    return resData

  }