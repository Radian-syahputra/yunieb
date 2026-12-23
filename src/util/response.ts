import {Response} from 'express'


export const successResponse = (res : Response, message : string, data : unknown = null, statusCode : number = 200) => {
    return res.status(statusCode).json({
        success : true,
        message : message,
        data : data
    })
}

export const errorResponse = (res : Response, message : string, statusCode : number = 400 ) => {
    return res.status(statusCode).json({
        success : false,
        message : message,
        data : null
    })
}