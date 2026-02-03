import React, { useContext, useState } from "react";
import './Navbar.css'
import { BsFillMoonStarsFill } from "react-icons/bs";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import ConformationModel from "./ConformationModel";
import EditModal from "./EditProfileModal";
import ModeContext from "../Context/ModeContext";
export function Navbar(){

    const [showEdit,setShowEdit] = useState(false);

    const navigate = useNavigate();

    const ctx = useContext(ModeContext)
    console.log(ctx,"Context Value");

    const loggedInUserData= JSON.parse(localStorage.getItem("loginData")) || {} ;
    console.log(loggedInUserData);

    const[showModal,setShowModal] = useState(false);

    const showModalHandler = () =>{
        setShowModal(true);
    }
    const hideModalHandler = () =>{
        setShowModal(false);
    }

    const handleLogout = () =>{
        localStorage.removeItem("loginData");
        setShowModal(false)

        toast.success("Logout Successfully ");

        setTimeout(() =>{
            navigate("/login");
        },2000);

    };

    return(
        <>    
        <nav>
        <div className={`navbar-main ${ctx.mode == "dark" ? "nav-dark" : "nav-light"}`}>

             <h1 className="logo">BlogPost</h1>
            
            <div className="menu">
                <ul>
                    <li>
                        <NavLink 
                            to="/" 
                            className={({isActive})=>(isActive ? "Active_link" : "font")}>
                            Home
                        </NavLink>
                    </li>
                    {loggedInUserData?.role === "Admin" ?
                    <li>  
                        <NavLink 
                            to="/new-post" 
                            className={({isActive})=>(isActive ? "Active_link" : "font")}>
                            New Post
                        </NavLink>
                    </li>:<></>}

                    <li>
                    <NavLink 
                            to="/explore-post" 
                            className={({isActive})=>(isActive ? "Active_link" : "font")}>
                            Explore Posts
                    </NavLink>
                    </li>
                    
                    <li> 
                        <span
                            className="color"
                            onClick={showModalHandler}
                            style={{cursor:"pointer"}}
                        >
                            Logout
                        </span>
                            
                    </li>
                </ul>
             </div>
             <div className="mode">
                <BsFillMoonStarsFill size={15} />&nbsp;
             <p onClick={ctx.toggleMode}>{ctx.mode ==="dark" ? "Light" : "Dark"} 
                 &nbsp;&nbsp;
                {loggedInUserData.role && (
                  <span className="role-shape" onClick={() => setShowEdit(true)}>
                    {loggedInUserData.role.charAt(0).toUpperCase()}
                  </span>
                )}
              </p>
            </div>

            </div>
        
        </nav>
         <ToastContainer position="top-right"/>
        {showModal && (
            <ConformationModel
                title="Logout?"
                desc="You are about to log out, are you sure?"
                onClose={hideModalHandler}
                onConfrim={handleLogout}
                confirmBtnText="Logout"
            />
        )}

        {showEdit && 
        <EditModal 
            onClose={() => setShowEdit(false)}
            userId={loggedInUserData?.id}
            />}
         </>

    ); 
}