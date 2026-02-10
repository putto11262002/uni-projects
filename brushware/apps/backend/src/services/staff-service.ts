import  config  from "../config";
import { Auth } from "../domains/auth";
import Staff from "../domains/staff";
import InvalidArgumentException from "../utils/exceptions/invalid-argument-exception";
import bcrypt from "bcrypt"

export interface ICreateStaff {
    type: "admin" | "staff";
    firstName: string;
    lastName: string;
    email: string;
    password: string;
}
export const createStaffService = async (staff: ICreateStaff) => {
     // Check if staff with email already exists
     const existingStaff = await Auth.findOne({
        "credentials.key": staff.email,
      });
      if (existingStaff) {
        throw new InvalidArgumentException("Staff with email already exists")
        
      }
  
      // Hash password
      const salt = await bcrypt.genSalt(config.saltRound);
      const hashed = await bcrypt.hash(staff.password, salt);
  
      // Create new staff member
      const savedStaff = await Staff.create({
        email: staff.email,
        firstName: staff.firstName,
        lastName: staff.lastName,
        type: staff.type,
      });
  
      // Create new auth for staff
      const newAuth = await Auth.create({
        resourceId: savedStaff._id,
        resourceType: "staff",
        role: staff.type,
        credentials: [
          {
            key: savedStaff.email,
            secret: hashed,
            name: "email",
          },
        ],
      });
  
      // Attach auth to staff
      savedStaff.auth = newAuth._id;
      await savedStaff.save();

      return savedStaff

}

