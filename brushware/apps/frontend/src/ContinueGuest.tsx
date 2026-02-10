import { useNavigate } from "react-router-dom";
import api from "./utils/api";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "./components/Input";
import axios from "axios";



const CreateGuestCustomerSchema = z.object({
  email: z
    .string()
    .email("Please enter a valid email")
    .nonempty("Please enter a valid email"),
  contactName: z.string().nonempty("Please enter a contact name"),
  phoneNumber: z.string().nonempty("Please enter a phone number"),
  companyName: z.string().nonempty("Please enter a company name"),
  address: z.string().nonempty("Please enter an address"),
  region: z.string().nonempty("Please enter a region"),
  city: z.string().nonempty("Please enter a city"),
  postCode: z.string().nonempty("Please enter a post code"),
});

type CreateGuestCustomerSchemaType = z.infer<typeof CreateGuestCustomerSchema>;



function ContinueGuest() {
  const navigate = useNavigate();
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<CreateGuestCustomerSchemaType>({
    resolver: zodResolver(CreateGuestCustomerSchema),
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<
    { message: string; status: "error" | "success" } | undefined
  >(undefined);

  

  const handleCreateGuestCustomer = async (
    formData: CreateGuestCustomerSchemaType
  ) => {
    try {
      await api.post("/customers/guests", formData);
      navigate("/brush-selection")
    } catch (error) {
      if (axios.isAxiosError<{ message: string }>(error) && error.response) {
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
    <div className="">
      <div className="max-w-sm w-full mx-auto mt-15">
        <h2 className="text-2xl font-bold text-primary text-center">
          Guest Details
        </h2>
        {message && (
          <div
            className={`my-2 py-2 px-3 bg-error/70 text-center text-sm text-slate-50 rounded-md`}
          >
            {message.message}
          </div>
        )}
        <form
          onSubmit={handleSubmit((data) => handleCreateGuestCustomer(data))}
        >
          <div className="flex flex-col gap-3">
            <div>
              <Input
                label="Email"
                helpText={errors["email"]?.message?.toString()}
                inputProps={{ ...register("email") }}
              />
            </div>
            <div>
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

            <div className="flex justify-center mt-5">
            <button
              disabled={loading}
              type="submit"
              className="btn btn-primary btn-md"
            >
              Next
            </button>
          </div>
          </div>

         
        </form>
      </div>
    </div>
  );
}

export default ContinueGuest;
