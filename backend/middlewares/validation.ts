import {Request,Response, NextFunction} from 'express'
import {z,ZodError} from 'zod'

export const validateData = (schema: z.ZodObject<any,any>) => {
    return ((req:Request, res:Response, next:NextFunction) => {
       let parsedData; 
        try {
            parsedData = schema.parse({
              body: req.body,
              params: req.params,
              query: req.query,
            });
            res.locals.validateData = parsedData;
            next()
        } catch (error) {
            if(error instanceof ZodError){
                return res.status(400).json({
                    status:"fail",
                    errors: error.issues.map((issue) => ({
                        field: issue.path.join("."),
                        message:issue.message
                    }))
                })
            }
            next(error);
        }
    })
}