import {
  CreateMetalBrushSpecSchema,
  CreatePlasticBrushSpecSchema,
  CreateRollerBrushSpecSchema,
  CreateStripBrushSpecSchema,
  CreateTubeBrushSpecSchema,
} from "../validatiors/specification";
import { CreateOrderSchema } from "../validatiors/order";
import { ApiResponse } from "../dtos/api-response";
import express from "express";
import ValidationException from "../utils/exceptions/validation-exception";
import InvalidArgumentException from "../utils/exceptions/invalid-argument-exception";
import Order from "../domains/order";
import { z } from "zod";
import { auth } from "../middlewares/auth-middleware";
import mongoose from "mongoose";
import MailService from "../services/email-service";
import Customer from "../domains/customer";
import _ from "lodash";
import pug from "pug"
import path from "path";
import { isAuthenticated, isAdmin, isStaff } from "../middlewares/auth-middleware";

const router = express.Router();

function specificationValidatorResolver(baseBrush: string) {
  switch (baseBrush) {
    case "tube-brush":
      return CreateTubeBrushSpecSchema;
    case "strip-brush":
      return CreateStripBrushSpecSchema;
    case "roller-brush":
      return CreateRollerBrushSpecSchema; // Add a new schema for "another-brush"
    case "metal-backed-strip-brush":
      return CreateMetalBrushSpecSchema; // Add a new schema for "yet-another-brush"
    case "plastic-core-roller-brush":
      return CreatePlasticBrushSpecSchema; // Add a new schema for "yet-another-brush"
    default:
      return undefined;
  }
}

router.post("/", async (req, res, next) => {
  try {
    // validate if the payload conforms to the generic order schema
    const orderValidationRes = CreateOrderSchema.safeParse(req.body);

    if (!orderValidationRes.success) {
      // console.log("Order Validation Error:", orderValidationRes.error.format());
      return next(
        new ValidationException<z.infer<typeof CreateOrderSchema>>(
          orderValidationRes.error.format()
        )
      );
    }

    const { purpose, quantity, specification: {baseBrush} } = orderValidationRes.data;

    // use the base brush slug to resolve the specification validator
    const specificationValidator = specificationValidatorResolver(baseBrush);
    if (!specificationValidator) {
      return next(new InvalidArgumentException("Invalid base brush"));
    }

    const specificationValidationRes = specificationValidator.safeParse(
      req.body.specification
    );

    if (!specificationValidationRes.success) {
      return next(
        new ValidationException<z.infer<typeof specificationValidator>>(
          specificationValidationRes.error.format()
        )
      );
    }

    const specification = specificationValidationRes.data;

    let customerId;
    // if the client is signed in as a customer, use the req.auth to retrieve the customer id
    // otherwise, use the customer field in the payload
    if (req.auth) {
      if (
        req.auth.role === "customer" &&
        req.auth.resourceType === "customer"
      ) {
        customerId = req.auth.resourceId;
      }
    } else {
      customerId = req.cookies.customerId;
      res.clearCookie("customerId");
    }
console.log(customerId)
    const customer = await Customer.findById(customerId);

    if (!customer) {
      return next(new InvalidArgumentException("Invalid customer id"));
    }

    const savedOrder = await Order.create({
      customer: customerId,
      specification,
      purpose,
      quantity
    });

    const mailService = await MailService.getMailService();


    const compiled = pug.compileFile(path.resolve(__dirname, "../email-templates/brush-summary.pug"))
    const html = compiled({
      customer,
      order: savedOrder
    })

    await mailService.sendMail(
      customer.email,
      "Brush Summary",
    html
    );

    return res
      .status(200)
      .json(
        new ApiResponse(
          { _id: savedOrder._id },
          undefined,
          "Order submitted",
          undefined
        )
      );
  } catch (err) {
    return next(err);
  }
});
router.get("/customers/me/orders", async (req, res, next) => {
  try {
    // Get the customer ID from the authenticated user or any other source you use for authentication
    const customerId = req.auth.resourceId; // Assuming you have the customer's ID in req.auth
console.log(customerId);
    // Fetch the customer's orders based on their ID from your data source (e.g., a database)
    const orders = await Order.find({ customer: customerId });

    // Send the orders as a JSON response
    res.status(200).json(orders);
  } catch (error) {
    next(error);
  }
});
// // Define a route to retrieve customer orders
// router.get("/customers/:customerId/orders", async (req, res) => {
//   try {
//     const customerId = req.params.customerId;

//     // Fetch orders based on the customer's ObjectId
//     const orders = await Order.find({ customer: customerId });

//     return res.status(200).json(orders);
//   } catch (error) {
//     console.error("Error fetching customer orders:", error);
//     return res.status(500).json({ message: "Internal server error" });
//   }
// });



router.get(
  "/:orderId",
  auth(["customer"], ["customer"]),
  async (req, res, next) => {
    try {
      const orderId = req.params.orderId;
      // Ensure the ID is valid
      if (!mongoose.Types.ObjectId.isValid(orderId)) {
        return res.status(400).json({ message: "Invalid Order ID" });
      }

      const orderDetails = await Order.findById(orderId).exec();

      if (!orderDetails) {
        return res.status(404).json({
          message: "Order details not found for the provided order ID",
        });
      }
      // Check if the user requesting the details is the owner of the order or if they have the right permissions
      if (
        req.auth?.resourceId.toString() !== orderDetails.customer.toString()
      ) {
        return res.status(403).json({ message: "Access denied" });
      }

      return res.status(201).json(orderDetails);
    } catch (error) {
      next(error);
    }
  }
);


router.get(
  "/staff/:id", async (req, res, next) => {
    try {
      const orderId = req.params.id;
   

      const orderDetails = await Order.findById(orderId).exec();

      if (!orderDetails) {
        return res.status(404).json({
          message: "Order details not found for the provided order ID",
        });
      }
   

      return res.status(201).json(orderDetails);
    } catch (error) {
      next(error);
    }
  }
);



// Update order route (without authentication)
router.put("/staff/:Id", async (req, res, next) => {
  try {
    const orderId = req.params.Id;

    // Ensure the ID is valid
    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      console.log("Invalid Order ID:", orderId); // Add this console log
      return res.status(400).json({ message: "Invalid Order ID" });
    }

    // Find the order by ID
    const order = await Order.findById(orderId);

    if (!order) {
      console.log("Order not found for Order ID:", orderId); // Add this console log
      return res.status(404).json({
        message: "Order not found for the provided order ID",
      });
    }

    // Log the received data
    console.log("Received Data:", req.body);

    // Update the order details based on the request body
    const { purpose, specification, quantity } = req.body;

    // Validate the specification against the ISpecification interface
    const isSpecificationValid = validateSpecification(specification);

    if (!isSpecificationValid) {
      console.log("Invalid specification:", specification); // Add this console log
      return res.status(400).json({ message: "Invalid specification" });
    }

    // Update the order document with the new data
    order.purpose = purpose;
    order.specification = specification;
    order.quantity = quantity;

    // Save the updated order to the database
    await order.save();

    // Log the updated data
    console.log("Updated Data:", { purpose, specification, quantity });

    return res.status(200).json({ message: "Order updated successfully" });
  } catch (error) {
    console.error("Error updating order:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});


// Add a GET route to retrieve a list of orders
router.get("/", isAuthenticated, isStaff, async (req, res, next) => {
  try {
    // Retrieve all orders
    const orders = await Order.find();

    // Send the list of orders as a JSON response
    res.status(200).json(orders);
  } catch (err) {
    // Handle errors and pass them to the error-handling middleware
    next(err);
  }
});



// Update order route (without authentication)
router.put("/:Id", async (req, res, next) => {
  try {
    const orderId = req.params.Id;

    // Ensure the ID is valid
    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      console.log("Invalid Order ID:", orderId); // Add this console log
      return res.status(400).json({ message: "Invalid Order ID" });
    }

    // Find the order by ID
    const order = await Order.findById(orderId);

    if (!order) {
      console.log("Order not found for Order ID:", orderId); // Add this console log
      return res.status(404).json({
        message: "Order not found for the provided order ID",
      });
    }

    // Log the received data
    console.log("Received Data:", req.body);

    // Update the order details based on the request body
    const { purpose, specification, quantity } = req.body;

    // Validate the specification against the ISpecification interface
    const isSpecificationValid = validateSpecification(specification);

    if (!isSpecificationValid) {
      console.log("Invalid specification:", specification); // Add this console log
      return res.status(400).json({ message: "Invalid specification" });
    }

    // Update the order document with the new data
    order.purpose = purpose;
    order.specification = specification;
    order.quantity = quantity;

    // Save the updated order to the database
    await order.save();

    // Log the updated data
    console.log("Updated Data:", { purpose, specification, quantity });

    return res.status(200).json({ message: "Order updated successfully" });
  } catch (error) {
    console.error("Error updating order:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// Function to validate the specification against the ISpecification interface
function validateSpecification(specification: any) {
  const requiredSpecificationKeys = [
    "attributes",
    "comment",
   
  ];

  for (const key of requiredSpecificationKeys) {
    if (!(key in specification)) {
      console.log(`Missing key '${key}' in specification:`, specification);
      return false;
    }
  }

  return true;
}

// DELETE route to delete an order by ID
router.delete("/:orderId", async (req, res, next) => {
  try {
    const orderId = req.params.orderId;

    // Ensure the ID is valid
    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      return res.status(400).json({ message: "Invalid Order ID" });
    }

    // Find the order by ID
    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        message: "Order not found for the provided order ID",
      });
    }

    // Delete the order using deleteOne
    await Order.deleteOne({ _id: orderId });

    return res.status(204).json({ message: "Order deleted successfully" });
  } catch (error) {
    next(error);
  }
});

export default router;
