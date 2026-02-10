import { Link } from "react-router-dom";
import { EAuthActionType, useAuthContext } from "../contexts/AuthContext";
import api from "../utils/api";
import Loader from "./Loader";
import {
  NotificationStatus,
  useNotification,
} from "../contexts/notification-context";
import { InfoCircle } from "react-bootstrap-icons";

const links: { path: string, label: string }[] = [

];
function NavBar() {
  const { state: auth, dispatch } = useAuthContext();
  const {addNotification} = useNotification();
  async function handleLogout() {
    try {
      const res = await api.post("/auth/logout")
      const data = res.data;
      dispatch({ type: EAuthActionType.LOGOUT })
      addNotification({
        message: "Successfully Logged Out",
        status: NotificationStatus.INFO,
      });
    } catch (err) {
      console.error(err)
    }
  }
  return (
    <nav className="navbar px-5 shadow-md">
      <div className="navbar-start">
        <Link to={"/"} className="cursor-pointer">
        
          <img
            className="h-6 md:h-10 w-auto object-cover"
            src="/images/nz-brush-logo.svg"
            alt="NZ Brush Logo"
          />
        
        </Link>
      </div>

      <div className="navbar-end flex justify-end gap-3">
    


    

        {
          auth.init ?
            (auth.isLoggedIn && <>
              <div>
                <Link
                  className="bg-base-100 border-base-100 btn"
                  to="/brush-selection">
                  New Order
                </Link>
              </div>
              <div>
                <Link
                  className="btn bg-base-100 border-base-100 "
                  to="/myOrder">
                  My Orders
                </Link>
              </div>
              <div>
                <Link
                  className="btn bg-base-100 border-base-100 "
                  to="/contact-us">
                  Contact Us
                </Link>
              </div>

             <div>
             
              <button className="btn bg-base-100 border-base-100" onClick={handleLogout}>Logout</button>
            
             </div>

          
            </>) :
            <Loader />
        }

<div>
          <Link to={"/helpPage"}>
            <button
              tabIndex={1}
              className="rounded-full h-10 w-10 bg-base-200 flex items-center justify-center"
            >
             <InfoCircle className="h-5 w-5"/>
            </button>
          </Link>
        </div>

        {/* <div className="dropdown md:hidden">
          <label tabIndex={1} className="btn px-1 h-10 min-h-10 w-12">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="30"
              height="30"
              fill="currentColor"
              className="bi bi-list"
              viewBox="0 0 16 16"
            >
              <path
                fill-rule="evenodd"
                d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5z"
              />
            </svg>
          </label>
          <div tabIndex={1} className="dropdown-content z-10 bg-base-100 mt-2 w-[20em]">
         
          </div>
        </div> */}
      </div>
    </nav>
  );
}

export default NavBar;
