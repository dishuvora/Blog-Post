import React, { createRef, use, useContext, useEffect, useState } from "react";
import './AddPost.css';
import { useLocation, useNavigate } from "react-router-dom";
import { ToastContainer,toast } from "react-toastify";
import { v4 as uuidv4 } from 'uuid';
import loaderGif from "../assets/Loading.gif";
import ModeContext from "../Context/ModeContext";



export function Addpost(){


    
    const navigate=useNavigate()
    const location=useLocation();
    console.log(location,"Location Value")
    const editPostId=location.state?.id ||null;

    const [loading,setLoading] = useState(false);


    console.log({editPostId});

    const [createPostFormData,setCreatePostFormData] = useState({
        title:"",
        body:"",
        image:"",
    });

    const [error,setError] = useState({});

    const handleChange=(field,value)=>{
        console.log({field,value});

        //clear error when value is entered
        setError((e)=>({...e,[field]:""}));

        //store form value is state
        setCreatePostFormData({...createPostFormData,[field]:value});
    };
    
        console.log("createPostFormData",createPostFormData);

        console.log("editPostId",editPostId);

        useEffect(() =>{
            if(!editPostId) return;
            const posts = JSON.parse(localStorage.getItem("postData")) || [];
            const postToEdit = posts.find((p) => p.id === editPostId);
            console.log(postToEdit,"post data")
            if(postToEdit) {
                setCreatePostFormData({
                    title:postToEdit.title,
                    body:postToEdit.body,
                    image:postToEdit.image,
                });
            }
        },[editPostId]);

        const handleImageChange = (file) =>{
            if(!file)return;
            console.log({file});

            //file upload validation

            const allowedTypes=["image/jpeg","image/png","image/jpg"];

            if(!allowedTypes.includes(file.type)){
                setError((e)=>({
                    ...e,
                    image:"only JPG,JPEG,PNG images are allowed",
                }));
                return;
            }

            const reader = new FileReader();
            reader.onloadend = () =>{
                setCreatePostFormData({...createPostFormData, image: reader.result});
                setError((e) => ({...e, image:""}));
            }

            reader.readAsDataURL(file);
        };

        console.log(createPostFormData.image);

        const handleSubmit = (e) =>{
            e.preventDefault();
            const newErrors ={};
            if(!createPostFormData.title.trim())newErrors.title="Title is required";

            if(!createPostFormData.body.trim())newErrors.body="Bodypart is required";

            if(!createPostFormData.image.trim())newErrors.image="Image is required";
            setError(newErrors);
            console.log("Object Keys",Object.keys(newErrors));

            if(Object.keys(newErrors).length>0)
                return;

             // Show loader overlay
    setLoading(true);

    setTimeout(() => {
      const existingPosts = JSON.parse(localStorage.getItem("postData")) || [];

      if (editPostId) {
        const updatedPosts = existingPosts.map((p) =>
          p.id === editPostId ? { ...p, ...createPostFormData } : p
        );
        localStorage.setItem("postData", JSON.stringify(updatedPosts));
        toast.success("Post Updated Successfully.🤗");
      } else {
        const updatePosts = [...existingPosts, { id: uuidv4(), ...createPostFormData }];
        localStorage.setItem("postData", JSON.stringify(updatePosts));
        toast.success("Post Added Successfully.🤗");
      }

      // navigate home
      navigate("/");
    }, 2000); // loader show for 2 seconds
  };


    return(
        <>
           <div className="addpost">
        <h1 className="posth1">{editPostId ? "Let's Create Edit Post" : "Let's Create New Post" }</h1><br/>
            <form className="post-main" onSubmit={handleSubmit}>

            <input 
                type="text" 
                placeholder="Enter Title"
                value={createPostFormData.title}
                onChange={(e) => handleChange("title" , e.target.value)} 
            /><br/>
            

            {error.title && <span className="error">{error.title}</span>}

            <textarea 
                type="text" 
                placeholder="Enter Body"
                value={createPostFormData.body}
                onChange={(e) => handleChange("body" , e.target.value)}
            /><br/>

            {error.body && <span className="error">{error.body}</span>}

            <input 
                type="file"
                placeholder="Enter Image"
                accept="image/jpeg , image/jpg , image/png"
                onChange={(e) => handleImageChange(e.target.files[0])}
            /><br/>

            {error.image && <span className="error">{error.image}</span>}

             {createPostFormData.image && (
                <img
                    src={createPostFormData.image}
                    alt="preview"
                    style={{width: 200 ,borderRadius:10}}
                ></img>
            )} 

            <div className="btn-group">
                 {editPostId && (<button className="btncancle" onClick={() => navigate("/")}>Cancel</button>)}
               <button className="btnpost">{editPostId ? "Update post" : "Add Post"}</button>
            </div>
                
            <ToastContainer/>

            </form>

            {/* ✅ Loader overlay */}
      {loading && (
        <div
          style={{
            position: "absolute",
            top: 0, left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(255,255,255,0.7)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <img src={loaderGif} alt="loading" style={{ width: 150 }} />
        </div>
      )}

        </div>

        </>
    )
}