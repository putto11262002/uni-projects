import express from "express"
import { z } from "zod"
import { PaginatedQuerySchema } from "../validatiors/paginated-query"
import ValidationException from "../utils/exceptions/validation-exception"
import mongoose from "mongoose"
import Customer from "../domains/customer"
import { ICustomer } from "../types/customer"
import { PaginatedData } from "../dtos/paginated-data"

const GetCustomersQuerySchema = z.intersection(PaginatedQuerySchema, z.object({
    customerId: z.string().optional().transform((val, ctx) => {
        if(!val) return val
       if (mongoose.Types.ObjectId.isValid(val)){
            return mongoose.Types.ObjectId.createFromHexString(val)
       }
       ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Invalid customer id",
       })
    })
}))

export async function getCustomers(req: express.Request, res: express.Response, next: express.NextFunction) {
  try{
    const queryVal = GetCustomersQuerySchema.safeParse(req.query)
    if(!queryVal.success){
        return next(new ValidationException(queryVal.error.format()));
    }
    const {page, pageSize, customerId} = queryVal.data

    const filter: mongoose.FilterQuery<ICustomer>  = {}

    if (customerId){
        filter._id  = customerId
    }

    const [customers, total] = await Promise.all([
        Customer.find(filter).skip(page * pageSize).limit(pageSize),
        Customer.countDocuments(filter)
    ])

    const hasNextPage = total - page * pageSize > 0
    const hasPrevPage = page > 1

    const nextPage = hasNextPage ? page + 1 : undefined
    const prevPage = hasPrevPage ? page - 1: undefined

    const totalPage = Math.ceil(total / pageSize)

    const paginatedData = new PaginatedData<ICustomer>(
        customers,
        page, 
        prevPage,
        nextPage,
        hasNextPage,
        hasPrevPage,
        total,
        totalPage
    )
    return res.json({...paginatedData})
  }catch(err){
    return next(err);
  }
}