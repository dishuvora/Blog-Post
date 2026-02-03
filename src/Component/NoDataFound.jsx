import { Navbar } from "./Navbar";
import Error from "../assets/Error404.gif";
import { PiX } from "react-icons/pi";
import "./NoDataFound.css";

export default function NotFound(){
    return(
        <>
            <Navbar/>
            <div className="error1">
                <h2>404 - Page Not Found</h2>
                <h3>The Page you are looking for does not exist</h3>        
                <img src={Error} alt="Error"/>
            </div>
   
        </>
    )
}