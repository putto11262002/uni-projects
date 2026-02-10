import AuthContextProvider  from "./AuthContext";
import FormContextProvider from "./BrushFormContext";

export default function AppContextProvider({children}: {children: React.ReactNode}){
    return <>
    <AuthContextProvider>
       <FormContextProvider>

       {children}
       </FormContextProvider>
    </AuthContextProvider>
    </>
}