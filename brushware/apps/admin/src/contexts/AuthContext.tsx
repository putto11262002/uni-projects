import React, { useEffect } from "react";
import api from "../utils/api";

export enum EAuthActionType {
  LOGIN = "LOGIN",
  LOGOUT = "LOGOUT",
}

export type AuthState = {
  auth?: any;
  isLoggedIn: boolean;
  init: boolean;
  //   // userType?: string; // Add userType property
  //   contactName?: string; // Add contactName property
};

export type AuthAction =
  | {
      type: EAuthActionType.LOGOUT;
    }
  | {
      type: EAuthActionType.LOGIN;
      payload: Pick<
        Required<AuthState>,
        "auth" 
      >;
    };

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case EAuthActionType.LOGOUT:
      return { isLoggedIn: false, init: true };
    case EAuthActionType.LOGIN:
      return {
        ...state,
        ...action.payload,
        init: true,
        isLoggedIn: true
      };
    default:
      return state;
  }
}

const initialAuthState: AuthState = {
  isLoggedIn: false,
  init: false,
};

const AuthContext = React.createContext<{
  dispatch: React.Dispatch<AuthAction>;
  state: AuthState;
}>({ dispatch: () => null, state: initialAuthState });

// call the hook to consume the context
export const useAuthContext = () => React.useContext(AuthContext);

// wrappe the provider around the component that needs to consume the context
export default function AuthContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [auth, dispatch] = React.useReducer(authReducer, initialAuthState);

  useEffect(() => {
    checkAuthStatus()

  }, [])

  async function checkAuthStatus() {
    try {
      let res = await api.post("/auth/token");
      let data = res.data;
      data = res.data;
      // const exp = dayjs(data.exp);
      api.defaults.headers.common.Authorization = `Bearer ${data.accessToken}`;
      res = await api.get("/auth/me");
      const auth = res.data.auth

      if (auth.role !== "staff" && auth.role !== "admin") {
        dispatch({ type: EAuthActionType.LOGOUT });
        return;
      }

      dispatch({
        type: EAuthActionType.LOGIN,
        payload: {
          auth: auth,
        },
      });

      // refreshToken(exp.diff(dayjs(), 'millisecond') - 120000)
    } catch (err) {
      dispatch({ type: EAuthActionType.LOGOUT });
    }
  }

  return (
    <AuthContext.Provider value={{ state: auth, dispatch: dispatch }}>
      {children}
    </AuthContext.Provider>
  );
}
