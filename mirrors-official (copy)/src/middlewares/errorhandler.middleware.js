function errorHandlerFunc (err , req , res ,  next){
    console.log("handler")
    const status = err.statusCode || 500
    const isOperational =  err.isOperational || false

    console.log("================ERROR================")
    console.error(err.message || "Interval server error")
    const response = {
        success:false,
        message:isOperational? err.message : 'Internal server error'
    }
    res.status(status).json(response)

}

export const errorHandler = errorHandlerFunc