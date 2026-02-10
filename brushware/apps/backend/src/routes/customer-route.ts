import express, { Request, Response } from "express";
import { z } from "zod";
import ValidationException from "../utils/exceptions/validation-exception";
import { Auth } from "../domains/auth";
import InvalidArgumentException from "../utils/exceptions/invalid-argument-exception";
import Customer from "../domains/customer";
import { PaginatedQuerySchema } from "../validatiors/paginated-query";
import { auth } from "../middlewares/auth-middleware";
import Order from "../domains/order";
import mongoose from "mongoose";
import { IOrder } from "../types/order";
import { PaginatedData } from "../dtos/paginated-data";

const router = express.Router();

const CreateGuestCustomerSchema = z.object({
  email: z.string().email(),
  phoneNumber: z.string(),
  companyName: z.string(),
  contactName: z.string(),
  address: z.string(),
  region: z.string(),
  city: z.string(),
  postCode: z.string(),
});

router.post("/guests", async (req: Request, res: Response, next) => {
  try {
    const valRes = CreateGuestCustomerSchema.safeParse(req.body);
    if (!valRes.success) {
      return next(new ValidationException(valRes.error.format()));
    }

    const guestPayload = valRes.data;

    // Check if a non-guest customer with the same email exists
    const existingCustomer = await Auth.findOne({
      "credentials.key": guestPayload.email,
    });

    if (existingCustomer) {
      return next(
        new InvalidArgumentException(
          "A customer with this email already have an accout. Please login instead."
        )
      );
    }

    // Create a new guest customer
    const customer = new Customer({
      email: guestPayload.email,
      contactName: guestPayload.contactName,
      companyName: guestPayload.companyName,
      phoneNumber: guestPayload.phoneNumber,
      address: guestPayload.address,
      region: guestPayload.region,
      city: guestPayload.city,
      postCode: guestPayload.postCode,
    });

    // Save geust customer to db
    await customer.save();

    res.cookie("customerId", customer._id.toHexString(), { httpOnly: true });

    return res
      .status(201)
      .json({ message: "Guest registered successfully", data: customer });
  } catch (error) {
    next(error);
  }
});

router.get(
  "/me/orders",
  auth(["customer"], ["customer"]),
  async (req, res, next) => {
    try {
      const queryValRes = PaginatedQuerySchema.safeParse(req.query);
      if (!queryValRes.success) {
        return next(new ValidationException(queryValRes.error.format()));
      }

      const { page, pageSize } = queryValRes.data;

      const customerId = req.auth?.resourceId;

      const filter: mongoose.FilterQuery<IOrder> = {
        customer: customerId,
      };

      const [orders, total] = await Promise.all([
        Order.find(filter)
          .skip((page - 1) * pageSize)
          .limit(pageSize)
          .exec(),
        Order.countDocuments(filter),
      ]);

      const hasNextPage = total - page * pageSize > 0;

      const hasPrevPage = page > 1;

      const nextPage = hasNextPage ? page + 1 : undefined;
      const prevPage = hasPrevPage ? page - 1 : undefined;

      const totalPage = Math.ceil(total / pageSize);

      const paginatedData = new PaginatedData<IOrder>(
        orders,
        page,
        prevPage,
        nextPage,
        hasNextPage,
        hasPrevPage,
        total,
        totalPage
      );

      return res.json({ ...paginatedData });
    } catch (err) {
      return next(err);
    }
  }
);

router.get("/:id", async (req, res, next) => {
  try{
    const id = req.params.id
    const customer = await Customer.findById(id)
    if (!customer) {
      return next(new InvalidArgumentException("invalid customer id"))
    }    
    res.json(customer)
  }catch(err){
    return next(err)
  }
});

export = router;
