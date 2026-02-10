import React from "react";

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

  return (
    <AuthContext.Provider value={{ state: auth, dispatch: dispatch }}>
      {children}
    </AuthContext.Provider>
  );
}
