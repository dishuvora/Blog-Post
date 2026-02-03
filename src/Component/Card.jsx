import React, { useContext, useState } from "react";
import "./Card.css";
import ConformationModel from "./ConformationModel";
import ModeContext from "../Context/ModeContext";

export function Card(props){

    const loggedInUserData= JSON.parse(localStorage.getItem("loginData")) || {} ;
    console.log(loggedInUserData);

    const ctx = useContext(ModeContext);  
  
     
    return(
        <>
            
            <div className={`card-container ${ctx.mode === "dark" ? "dark" : "light"}`}>
            <div className="card" onClick={props.onRedirect}>
                <img src={props.image ? props.image :`https://picsum.photos/id/${props.id}/500/300`} alt="image"/>
            </div>

                <div className="card-sub">
                    <h1>{props.title}</h1>
                    <p>{props.desc.length > 100 ? props.desc.substring(0,100) +"..." : props.desc}</p>
                </div>

                 {loggedInUserData?.role === "Admin" &&(
                <div className="btn-con">
                    <button className="edit" onClick={props.onEdit}>Edit</button>
                    <button className="delete" onClick={props.onDelete}>Delete</button>
                </div>)}

            </div>

           
        </>
    );
        
}