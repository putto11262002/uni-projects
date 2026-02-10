import bcrypt from "bcrypt";
import config from "../config";
import { Auth } from "../domains/auth";
import { z } from "zod";
import ValidationException from "../utils/exceptions/validation-exception";
import Staff from "../domains/staff";
import InvalidArgumentException from "../utils/exceptions/invalid-argument-exception";
import { Request, Response, NextFunction, Router } from 'express';
import Message from "../domains/message";
import mongoose from "mongoose";
import { isAuthenticated, isAdmin, isStaff } from "../middlewares/auth-middleware";
import { createStaffService } from "../services/staff-service";


const router = Router();


const getStaffQueryValidator = z.object({
  page: z
    .string()
    .optional()
    .transform((arg) => {
      if (!arg) return 1;
      const parsed = parseInt(arg);
      if (isNaN(parsed)) {
        return 1;
      }
      return parsed;
    }),
  pageSize: z
    .string()
    .optional()
    .transform((arg) => {
      if (!arg) return 20;
      const parsed = parseInt(arg);
      if (isNaN(parsed)) {
        return 20;
      }
      return parsed;
    }),
});

const StaffSignupSchema = z.object({
  firstName: z.string().nonempty("First name is required"),
  lastName: z.string().nonempty("Last name is required"),
  email: z.string().email(),
  password: z.string().nonempty("Password is required"),
  type: z.enum(["admin", "staff"]),
});

/**
 * @swagger
 * /signup/staff:
 *  post:
 *   summary: Sign up as a staff member
 *   description: Sign up as a staff member
 */
router.post("/signup/staff", isAuthenticated, isStaff, async (req: Request, res: Response, next) => {
  try {
    // Validate request body
    const valRes = StaffSignupSchema.safeParse(req.body);
    if (!valRes.success) {
      return next(new ValidationException(valRes.error.format()));
    }

    const newStaff = valRes.data;

    await createStaffService(newStaff)

    return res.status(201).json({ message: "Staff signup successful!" });
  } catch (error) {
    return next(error);
  }
});

// Add a GET route to retrieve a list of staff
router.get("/admin/staff", isAuthenticated, isStaff, async (req, res, next) => {
  try {
    // Retrieve all staff objects
    const staff = await Staff.find();

    // Send the list of orders as a JSON response
    res.status(200).json(staff);
  } catch (err) {
    // Handle errors and pass them to the error-handling middleware
    next(err);
  }
});

router.post("/messages", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { message, email, subject } = req.body;
    // Save the message to the database
    const newMessage = new Message({
      email: email,
      content: message,
      subject: subject
    });
    await newMessage.save(); // Don't worry about red line

    console.log('Received message:', subject , ' from user ', email);

    // Respond to the client
    res.status(201).json({ status: 'Message received and saved!' });
  } catch (error) {
    console.error("Error saving message:", error);
    res.status(500).json({ status: 'Error saving message' });
  }
});

router.get("/messages", isAuthenticated, isStaff, async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Retrieve user submitted messages
    const messages = await Message.find().exec();
    // Send messages to front end
    return res.status(200).json(messages);
  } catch (err) {
    next(err);
  }
});

// DELETE route to delete an message by ID
router.delete("/messages/:messageId", isAuthenticated, isStaff, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const messageId = req.params.messageId;
    // Ensure the ID is valid
    if (!mongoose.Types.ObjectId.isValid(messageId)) {
      return res.status(400).json({ message: "Invalid Message ID" });
    }
    // Find the message by ID
    const messageToDelete = await Message.findById(messageId);

    if (!messageToDelete) {
      return res.status(404).json({
        message: "Message not found for the provided ID",
      });
    }

    // Delete the message using deleteOne
    await Message.deleteOne({ _id: messageId });

    return res.status(204);
  } catch (error) {
    next(error);
  }
});

export default router;
