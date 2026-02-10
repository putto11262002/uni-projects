import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react"; // Import React
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import Input from "./components/Input";
import api from "./utils/api";
import axios from "axios";
import {
  NotificationStatus,
  useNotification,
} from "./contexts/notification-context";

const CustomerSignupSchema = z
  .object({
    email: z.string().email("Please enter a valid email"),
    phoneNumber: z.string().nonempty("Please enter a phone number"),
    contactName: z.string().nonempty("Please enter a contact name"),
    companyName: z.string().nonempty("Please enter a company name"),
    address: z.string().nonempty("Please enter an address"),
    region: z.string().nonempty("Please enter a region"),
    city: z.string().nonempty("Please enter a city"),
    postCode: z.string().nonempty("Please enter a post code"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().nonempty("Please confirm your password"),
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

type CustomerSignupFormType = z.infer<typeof CustomerSignupSchema>;

function SignUp() {
  const { addNotification } = useNotification();
  const navigate = useNavigate();
  const [message, setMessage] = useState<
    { message: string; status: "error" | "success" } | undefined
  >(undefined);
  const [loading, setLoading] = useState(false);

  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<CustomerSignupFormType>({
    resolver: zodResolver(CustomerSignupSchema),
  });
  const handleSignup = async (formData: CustomerSignupFormType) => {
    try {
      setLoading(true);
      const res = await api.post(`/signup`, formData);
      setMessage({ message: res.data.message, status: "success" });
      addNotification({
        message: "Successfully Signed Up",
        status: NotificationStatus.SUCCESS,
      });
      navigate("/login");
    } catch (error) {
      if (
        axios.isAxiosError<{ message: string }>(error) &&
        error?.response?.data
      ) {
        let errorMessage: string = error.response.data.message;
        setMessage({ message: errorMessage, status: "error" });
      } else {
        setMessage({
          message: "Something went wrong, please try again",
          status: "error",
        });
      }
      setLoading(false);
      window.scrollTo(0, 0);
    }
  };

  return (
    <div className="max-w-sm w-full mx-auto">
      <h2 className="text-2xl font-bold text-primary text-center mt-5 mb-4">
        Sign Up
      </h2>

      {message && (
        <div
          className={`my-2 py-2 px-3 bg-error/70 text-center text-sm text-slate-50 rounded-md`}
        >
          {message.message}
        </div>
      )}
      <form
        onSubmit={handleSubmit((data) => handleSignup(data))}
        className="flex flex-col gap-3"
      >
        <div className="">
          <Input
            label="Email"
            inputProps={{ ...register("email") }}
            helpText={errors["email"]?.message?.toString()}
          />
        </div>
        <div className="">
          <Input
            label="Phone Number"
            helpText={errors["phoneNumber"]?.message?.toString()}
            inputProps={{ ...register("phoneNumber") }}
          />
        </div>
        <div>
          <Input
            label="Contact Name"
            helpText={errors["contactName"]?.message?.toString()}
            inputProps={{ ...register("contactName") }}
          />
        </div>

        <div>
          <Input
            label="Company Name"
            helpText={errors["companyName"]?.message?.toString()}
            inputProps={{ ...register("companyName") }}
          />
        </div>
        <div>
          <Input
            label="Address"
            helpText={errors["address"]?.message?.toString()}
            inputProps={{ ...register("address") }}
          />
        </div>
        <div>
          <Input
            label="Region"
            helpText={errors["region"]?.message?.toString()}
            inputProps={{ ...register("region") }}
          />
        </div>
        <div>
          <Input
            label="City"
            helpText={errors["city"]?.message?.toString()}
            inputProps={{ ...register("city") }}
          />
        </div>
        <div>
          <Input
            label="Post Code"
            helpText={errors["postCode"]?.message?.toString()}
            inputProps={{ ...register("postCode") }}
          />
        </div>
        <div>
          <Input
            label="Password"
            helpText={errors["password"]?.message?.toString()}
            inputProps={{ ...register("password"), type: "password" }}
          />
        </div>
        <div>
          <Input
            label="Confirm Password"
            helpText={errors["confirmPassword"]?.message?.toString()}
            inputProps={{ ...register("confirmPassword"), type: "password" }}
          />
        </div>
        <div className="flex justify-center col-span-2 mt-3">
          <button disabled={loading} className="btn btn-primary">
            Signup
          </button>
        </div>
      </form>
    </div>
  );
}
export default SignUp;
