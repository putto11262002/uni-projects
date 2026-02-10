import express from "express";
import Staff  from "../domains/staff";
import Customer  from "../domains/customer";


const router = express.Router();

console.log("Setting up /user-type route");
router.get("/get-user-type", async (req, res, next) => {
  try {
    const { email } = req.query; // Get the email from the query parameters

    // const user = await Staff.findOne({ email }).lean() || await Customer.findOne({ email }).lean();
    // console.log("Fetched user:", user);

    console.log(email)

    const staff = await Staff.findOne({ email }).lean()
    const customer = await Customer.findOne({ email }).lean()

    console.log(customer)
    if (staff) {
      return res.json({ role: "staff" });
    } else if (customer) {
      return res.json({ role: "customer" });
    } else  {
      return res.status(404).json({ message: "User not found" });
    }

  } catch (err) {
    console.error("Error fetching user role:", err);
    next(err);
  }
});



export default router;
