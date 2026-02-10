import React from "react";
import { useForm } from "react-hook-form";
import { ArrowLeft } from "react-bootstrap-icons";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import api from "../utils/api";
import { useNavigate } from "react-router-dom";
import {
  NotificationStatus,
  useNotification,
} from "../contexts/notification-context";
import axios from "axios";

const zod_1 = require("zod");
const StaffAddSchema = z
  .object({
    firstName: zod_1.z.string().nonempty("First name is required"),
    lastName: zod_1.z.string().nonempty("Last name is required"),
    email: zod_1.z.string().email().nonempty("Email is required"),
    password: zod_1.z.string().nonempty("Password is required"),
    confirmPassword: zod_1.z.string().nonempty("Please confirm your password"),
    type: zod_1.z.enum(["admin", "staff"]),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Passwords do not match",
        path: ["confirmPassword"],
      });
    }
  });

type CreateStaffForm = z.infer<typeof StaffAddSchema>;

export default function AddStaff() {
  const navigate = useNavigate();
  const { addNotification } = useNotification();
  const {
    reset,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateStaffForm>({
    resolver: zodResolver(StaffAddSchema),
    defaultValues: {},
  });

  async function handleCreateStaff(formData: CreateStaffForm) {
    try {
      console.log("Sending POST request to", "/signup/staff");
      console.log("Form Data:", formData);
      const res = await api.post("/signup/staff", formData);
      const data = res.data;
      console.log("Received response from /signup/staff", res);
      reset();
      addNotification({
        message: data.message,
        status: NotificationStatus.SUCCESS,
      });
    } catch (err) {
      console.error("Error occurred while sending POST request:", err);
      let errorMessage = "Something went wrong. Please try again later";
      if (
        axios.isAxiosError<{ message: string }>(err) &&
        err.response?.data.message
      ) {
        errorMessage = err.response.data.message;
      }
      addNotification({
        message: errorMessage,
        status: NotificationStatus.ERROR,
      });
    }
  }

  return (
    <div>
      <div className="md:px-5">
        <button onClick={() => navigate(-1)} className="btn btn-sm btn-circle">
          <ArrowLeft className="w-3 h-3" />
        </button>
      </div>
      <form
        onSubmit={handleSubmit(handleCreateStaff)}
        className="grid grid-cols-2 gap-3 max-w-md mx-auto"
      >
        <div className="form-control col-span-1">
          <FormInput
            label="First name"
            inputProps={{ ...register("firstName") }}
            helperText={errors?.firstName?.message?.toString()}
          />
        </div>

        <div className="form-control col-span-1">
          <FormInput
            label="Last name"
            inputProps={{ ...register("lastName") }}
          />
        </div>

        <div className="form-control col-span-2">
          <FormInput
            label="Email"
            inputProps={{ ...register("email") }}
            helperText={errors?.email?.message?.toString()}
          />
        </div>

        <div className="form-control col-span-2">
          <FormInput
            label="Password"
            inputProps={{ ...register("password"), type: "password" }}
            helperText={errors.password?.message?.toString()}
          />
        </div>

        <div className="form-control col-span-2">
          <FormInput
            label="Confirm password"
            inputProps={{ ...register("confirmPassword"), type: "password" }}
            helperText={errors.confirmPassword?.message?.toString()}
          />
        </div>

        <div className="form-control col-span-2">
          <label className="label">Type</label>

          <select {...register("type")} className="select select-bordered">
            <option value="staff">Staff</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <div className="col-span-2 flex justify-center">
          <button className="btn" type="submit">
            Add
          </button>
        </div>
      </form>
    </div>
  );
}

function FormInput({
  inputProps,
  label,
  helperText,
}: {
  inputProps: React.DetailedHTMLProps<
    React.InputHTMLAttributes<HTMLInputElement>,
    HTMLInputElement
  >;
  label?: string;
  helperText?: string;
}) {
  return (
    <div className="form-control">
      {label && <label className="label">{label}</label>}
      <input {...inputProps} className="input input-bordered" />
      {helperText && <div className="text-red-500 text-xs">{helperText}</div>}
    </div>
  );
}
