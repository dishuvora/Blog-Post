import React, { useEffect, useState } from "react";
import "./PostDetail.css";
import ConformationModel from "./ConformationModel";
import { useParams, useNavigate } from "react-router-dom";

export default function PostDetail() {

  const loggedInUserData= JSON.parse(localStorage.getItem("loginData")) || {} ;
  console.log(loggedInUserData);

  const [showModal, setShowModal] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [currentPost, setCurrentPost] = useState(null);

  const { postId } = useParams();
  const navigate = useNavigate();

  const postData = JSON.parse(localStorage.getItem("postData")) || [];

  // 🔹 Load current post
  useEffect(() => {
    const filtered = postData.find(
      (item) => String(item.id) === String(postId)
    );
    if (filtered) {
      setCurrentPost(filtered);
    }
  }, [postId]);

  // 🔹 Open delete modal
  const openDeleteModal = (index) => {
    setSelectedIndex(index);
    setShowModal(true);
  };

  // 🔹 Confirm delete
  const confirmDelete = () => {
    const updatedPostData = postData.filter(
      (_, i) => i !== selectedIndex
    );

    localStorage.setItem("postData", JSON.stringify(updatedPostData));
    setShowModal(false);
    navigate("/");
  };

  if (!currentPost) {
    return <p className="no">No Data Found</p>;
  }

  const handleEdit = (id) =>{
    console.log({id});
    navigate("/new-post",{state:{id}});
  }

  return (
    <>
     
      <div className="container">
       
        <div className="image-section">
          <img src={currentPost.image} alt={currentPost.title}  className="page-image "/>
        </div>

       
        <div className="description-section">
          <h1>{currentPost.title}</h1>
          <p>{currentPost.body}</p>

          {loggedInUserData?.role === "Admin" ?
          <button className="edt-btn" onClick={() => handleEdit(currentPost.id)}>Edit</button>:<></>}

          
          {loggedInUserData?.role === "Admin" ?
          <button
            className="dlt-btn"
            onClick={() =>
              openDeleteModal(
                postData.findIndex(
                  (item) => String(item.id) === String(postId)
                )
              )
            }
          >
            Delete
            </button>:<></>}
          
        </div>
      </div>

 
      {showModal && (
        <ConformationModel
          title="Delete Post?"
          desc="Are you sure you want to delete this post?"
          onClose={() => setShowModal(false)}
          onConfrim={confirmDelete}
          confirmBtnText="Delete"
        />
      )}
    </>
  );
}
