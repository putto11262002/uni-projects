import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import LandingPage from "./HomePage";
import FormPage from "./FormPage";
import FormPageStripBrush from "./FormPageStripBrush";
import FormPageTubeBrush from "./FormPageTubeBrush";
import MetalBrushForm from "./FormPageMetalBrush";
import RollerBrushForm from "./FormPageRollerBrush";
import PlasticRollerBrushForm from "./FormPagePlasticRollerBrush";
import Login from "./Login";
import SignUp from "./SignUp";
import BrushSelect from "./BrushSelect";
import MyOrder from "./myOrder";
import BrushDetails from "./BrushDetails";
import ContinueGuest from "./ContinueGuest";
import api from "./utils/api";
import { EAuthActionType, useAuthContext } from "./contexts/AuthContext";
import dayjs from "dayjs";
import BrushSelection from "./BrushSelection";
import Contact from "./Contact";
import CustomerDashboard from "./CustomerDash";
import Educate from "./EducateCustomers";
import HelpPage from "./HelpPage";
import OrderConfirmation from "./OrderConfirmation";
import PrimaryLayout from "./components/PrimaryLayout";
import { IAuth } from "./types/auth";

// all the imports for the new pages

function App() {
  const { dispatch } = useAuthContext();

  let timer: NodeJS.Timeout;

  async function checkAuthStatus() {
    try {
      let res = await api.post("/auth/token");
      let data = res.data;
      data = res.data;
      // const exp = dayjs(data.exp);
      api.defaults.headers.common.Authorization = `Bearer ${data.accessToken}`;
      res = await api.get("/auth/me");
      const auth = res.data.auth as IAuth;

      if (auth.role !== "customer") {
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

  async function refreshToken(timeout: number) {
    console.log("refreshing token in", timeout / 60000);
    timer = setTimeout(async () => {
      const res = await api.post("/auth/token");
      const data = res.data;
      const exp = dayjs(data.exp);
      api.defaults.headers.common.Authorization = `Bearer ${data.accessToken}`;
      refreshToken(exp.diff(dayjs(), "millisecond") - 120000);
    }, timeout);
  }

  useEffect(() => {
    try {
      checkAuthStatus();
    } catch (err) {
      console.error(err);
    }
    return () => clearTimeout(timer);
  }, []);

  // State to track the selected brush
  const [selectedBrush, setSelectedBrush] = useState("");

  // Function to handle brush selection
  const handleBrushSelect = (brushType: React.SetStateAction<string>) => {
    setSelectedBrush(brushType);
  };
  return (

    <>

      <Routes>
      
        {/* Other routes */}
        <Route element={<PrimaryLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/form" element={<FormPage />} />

          <Route path="/form-tube-brush" element={<FormPageTubeBrush />} />
          <Route path="/order-confirmation" element={<OrderConfirmation />} />
          <Route path="/brush-selection" element={<BrushSelection />} />


          <Route path="/form-strip-brush" element={<FormPageStripBrush />} />
          <Route
            path="/form-metal-backed-strip-brush"
            element={<MetalBrushForm />}
          />
          <Route path="/form-roller-brush" element={<RollerBrushForm />} />
          <Route
            path="/form-plastic-core-roller-brush"
            element={<PlasticRollerBrushForm />}
          />
          <Route path="/cust-dash" element={<CustomerDashboard />} />

          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/continue-guest" element={<ContinueGuest />} />

          <Route path="/myOrder" element={<MyOrder />} />
          <Route path="/brush-details/:id" element={<BrushDetails />} />
          <Route path="/contact-us" element={<Contact />} />

          <Route
            path="/brushselect"
            element={
              <BrushSelect
                selectedBrush={selectedBrush}
                onSelect={handleBrushSelect}
              />
            }
          />
          <Route path="/educate" element={<Educate />} />
          <Route path="/helpPage" element={<HelpPage />} />
        </Route>
      </Routes>

    </>
  );
}

export default App;
