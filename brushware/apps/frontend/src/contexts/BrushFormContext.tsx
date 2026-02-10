import React from "react";

export enum FormActionType {
  UPDATE = "update",
  CLEAR = "cleaer",
}

export type FormState = {
  purpose?: string;
  quantity?: number;
  baseBrush?: string;
  attributes?: { [key: string]: any };
  comment?: string;
};

export type FormAction =
  | { type: FormActionType.UPDATE; payload: Partial<FormState> }
  | { type: FormActionType.CLEAR };

function formReducer(state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case FormActionType.CLEAR:
      return {};
    case FormActionType.UPDATE:
      return { ...state, ...action.payload };
    default:
      return state;
  }
}

const initialFormState: FormState = {};

const FormContext = React.createContext<{
  dispatch: React.Dispatch<FormAction>;
  state: FormState;
}>({ dispatch: () => null, state: initialFormState });

export const useFormContext = () => React.useContext(FormContext);

export default function FormContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [form, dispatch] = React.useReducer(formReducer, initialFormState);

  return (
    <FormContext.Provider value={{ state: form, dispatch: dispatch }}>
      {children}
    </FormContext.Provider>
  );
}
