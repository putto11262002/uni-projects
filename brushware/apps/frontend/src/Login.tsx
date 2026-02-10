import React from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { EAuthActionType, useAuthContext } from "./contexts/AuthContext";
import api from "./utils/api";
import {
  NotificationStatus,
  useNotification,
} from "./contexts/notification-context";

function Login() {
  const { addNotification } = useNotification();
  const [message, setMessage] = React.useState<
    undefined | { message: string; status: "success" | "error" }
  >(undefined);
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const navigate = useNavigate();
  const { dispatch } = useAuthContext();

  const handleLogin = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    setIsLoading(true);

    console.log("Attempting login...");

    try {
      const response = await api.post("/auth/login", {
        usernameOrEmail: email,
        password: password,
      });

      const auth = response.data.auth;

      if(auth.role == "customer"){
        dispatch({
          type: EAuthActionType.LOGIN,
          payload: {
            auth: auth,
          },
        });
      }
      setIsLoading(false);
      if (auth.role !== "customer"){
        setMessage({message: "This is not a customer account", status: "error"})
      }else {
        addNotification({
          message: "Successfully Logged In",
          status: NotificationStatus.SUCCESS,
        });
        navigate("/")
      }
    } catch (error) {
      console.error("Error during login:", error);
      if (
        axios.isAxiosError<{ message: string }>(error) &&
        error?.response?.data
      ) {
        console.log("Login error message:", error.response.data.message);
        const errorMessage: string = error.response.data.message;
        setMessage({ message: errorMessage, status: "error" });
      } else {
        console.log("Login error: Something went wrong");
        setMessage({
          message: "Something went wrong, please try again",
          status: "error",
        });
      }
      setIsLoading(false);
    }
  };

  return (
  
      <div className="max-w-sm w-full mx-auto mt-20">
        <h2 className="text-2xl font-bold text-primary text-center">Login</h2>

        {message && (
          <div
            className={`my-2 py-2 px-3 bg-error/70 text-center text-sm text-slate-50 rounded-md`}
          >
            {message.message}
          </div>
        )}
        <form onSubmit={handleLogin}>
          <div className="flex flex-col gap-4 ">
            <div>
              <label className="label">Email address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input input-bordered w-full"
              />
            </div>

            <div>
              <label className="label">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input input-bordered w-full"
              />
            </div>

            <button
              disabled={isLoading}
              className="btn btn-primary mt-5 btn-md"
            >
              {isLoading ? (
                <div className="loading loading-spinner loading-sm"></div>
              ) : (
                "Login"
              )}
            </button>
          </div>
        </form>

        <div className="mt-3">
          <ul className="text-center">
            <li>
              <Link className="underline text-secondary" to={"/"}>
                Forgot password
              </Link>
            </li>
          </ul>
        </div>
      </div>
   
  );
}

export default Login;
