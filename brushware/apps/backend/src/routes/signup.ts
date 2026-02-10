import express from "express";
import bcrypt from "bcrypt";
import config from "../config";
import { Auth } from "../domains/auth";
import { z } from "zod";
import ValidationException from "../utils/exceptions/validation-exception";
import Customer from "../domains/customer";
import InvalidArgumentException from "../utils/exceptions/invalid-argument-exception";

const router = express.Router();

const CustomerSignupSchema = z.object({
  email: z.string().email(),
  phoneNumber: z.string(),
  contactName: z.string(),
  companyName: z.string(),
  address: z.string(),
  region: z.string(),
  city: z.string(),
  postCode: z.string(),
  password: z.string()
});

/**
 * @swagger
 * /signup:
 *  post:
 *   summary: Sign up as a customer
 *  description: Sign up as a customer
 *
 */
router.post("/signup", async (req, res, next) => {
  try {
    // Validate request body
    const valRes = CustomerSignupSchema.safeParse(req.body);
    if (!valRes.success) {
      return next(new ValidationException(valRes.error.format()));
    }

    const newCustomer = valRes.data;

    // Check if customer with email already exists
    const existingCustomer = await Auth.findOne({
      "credentials.key": newCustomer.email,
    });
    if (existingCustomer) {
      return next(
        new InvalidArgumentException("Customer with email already exists")
      );
    }

    // Hash password
    const salt = await bcrypt.genSalt(config.saltRound);
    const hashed = await bcrypt.hash(newCustomer.password, salt);

    // Create new customer
    const savedCustomer = await Customer.create({
      email: newCustomer.email,
      contactName: newCustomer.contactName,
      phoneNumber: newCustomer.phoneNumber,
      companyName: newCustomer.companyName,
      address: newCustomer.address,
      region: newCustomer.region,
      city: newCustomer.city,
      postCode: newCustomer.postCode
    });

    // Create new auth for customer
    const newAuth = await Auth.create({
      resourceId: savedCustomer._id,
      resourceType: "customer",
      role: "customer",
      credentials: [
        {
          key: savedCustomer.email,
          secret: hashed,
          name: "email"
        }
      ]
    });

    // Attach auth to customer
    savedCustomer.auth = newAuth._id;
    await savedCustomer.save();

    return res.status(201).json({ message: "Sign up successful!" });
  } catch (error) {
    return next(error);
  }
});

export default router;
