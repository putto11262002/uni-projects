import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { EAuthActionType, useAuthContext } from "../contexts/AuthContext";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import api from "../utils/api";
import axios from "axios"
import { NotificationStatus, useNotification } from "../contexts/notification-context";
const LoginFormSchema = z.object({
  usernameOrEmail: z.string().nonempty("Please enter your email"),
  password: z.string().nonempty("Please enter your password"),
});

type LoginForm = z.infer<typeof LoginFormSchema>;

function LoginPage() {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<LoginForm>({ resolver: zodResolver(LoginFormSchema) });
  
  const {addNotification} = useNotification()
  const navigate = useNavigate();
  const { dispatch } = useAuthContext();

  const [errorMessage, setErrorMessage] = useState<string | undefined>(undefined)

  const { mutate: handleLogin, isLoading } = useMutation({
    mutationFn: async (formData: LoginForm) => {
        const res = await api.post("/auth/login", {usernameOrEmail: formData.usernameOrEmail, password: formData.password})
        return res.data.auth
    },
    onSuccess: (auth) => {
        if (auth.role !== "staff" && auth.role !== "admin"){
            setErrorMessage("This is not a staff account")
          }else {
          
            dispatch({
                type: EAuthActionType.LOGIN,
                payload: {
                  auth: auth,
                },
              });
            navigate("/");
            addNotification({
              message: "Successfully Logged In",
              status: NotificationStatus.SUCCESS,
            });
          }
    } ,
    onError: (err) => {
        let errorMessage = "Something went wrong. Please try again later"
        if (axios.isAxiosError<{message: string}>(err) && err.response){
            errorMessage = err.response.data.message
        }
        setErrorMessage(errorMessage)
    }
  });

  return (
    <div className="max-w-sm w-full mx-auto pt-[12em]">
      <h2 className="text-2xl font-bold text-primary text-center">
        NZ Brush Staff Dashboard
      </h2>
      <h2 className="text-lg mt-3  text-primary text-center">Login</h2>

      {errorMessage && (
          <div
            className={`my-2 py-2 px-3 bg-error/70 text-center text-sm text-slate-50 rounded-md`}
          >
            {errorMessage}
          </div>
        )}
      <form
        onSubmit={handleSubmit((data) => handleLogin(data))}
        className="flex flex-col gap-4"
      >
        <div>
          <label className="label">Email address</label>
          <input
            {...register("usernameOrEmail")}
            className="input input-bordered w-full"
          />
          {errors["usernameOrEmail"]?.message && (
            <label className="label text-error">
              {errors["usernameOrEmail"].message.toString()}
            </label>
          )}
        </div>

        <div>
          <label className="label">Password</label>
          <input
          type="password"
            {...register("password")}
            className="input input-bordered w-full"
          />
          {errors["password"]?.message && (
            <label className="label text-error">
              {errors["password"].message.toString()}
            </label>
          )}
        </div>

        <button disabled={isLoading} className="btn btn-primary mt-5 btn-md">
          {isLoading ? (
            <div className="loading loading-spinner loading-sm"></div>
          ) : (
            "Login"
          )}
        </button>
      </form>
    </div>
  );
}

export default LoginPage;
