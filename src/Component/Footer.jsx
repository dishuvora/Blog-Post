import { useContext } from "react";
import "./Footer.css";
import ModeContext from "../Context/ModeContext";
export default function Footer(){

    const curretYear=new Date().getFullYear();//currentYear
    const ctx = useContext(ModeContext);  
      
    return(
        <>
            <div className={`footer ${ctx.mode === "dark" ? "foot-dark" : "foot-light"}`}>
            <p>&copy; {curretYear} All right are reserved <b>BlogPost.</b></p>
            </div>
        </>
    )
}