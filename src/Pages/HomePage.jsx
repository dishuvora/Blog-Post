import { Card } from "../Component/Card";
import ConformationModel from "../Component/ConformationModel";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowUp } from "react-icons/fa";
import ModeContext from "../Context/ModeContext";


export function HomePage() {

  const ctx = useContext(ModeContext);  
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const allPostData = JSON.parse(localStorage.getItem("postData")) || [];

  const openDeleteModal = (index) => {
    setSelectedIndex(index);
    setShowModal(true);
  };

  const confirmDelete = () => {
    const updatedPostData = allPostData.filter(
      (_, i) => i !== selectedIndex
    );
    localStorage.setItem("postData", JSON.stringify(updatedPostData));
    setShowModal(false);
  };

  const clickHandler = (id) => {
    navigate(`/posts/${id}`);
  };

  const handleEdit = (id) => {
    navigate("/new-post", { state: { id } });
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      
      <span id="top"></span>
        
     
      <div className={`card-display ${ctx.mode === "dark" ? "dark" : "light"}`}>

      
      <h1 style={{marginTop:"20px"}}>Created Post</h1>

        <div className="card-display">
          {allPostData.length === 0 ? (
            <p>No Data Found</p>
          ) : (
            allPostData.map((item, index) => (
              <Card
                key={index}
                image={item.image}
                title={item.title}
                desc={item.body}
                onDelete={() => openDeleteModal(index)}
                onRedirect={() => clickHandler(item.id)}
                onEdit={() => handleEdit(item.id)}
              />
            ))
          )}
        </div>

       
        <FaArrowUp
          onClick={() => scrollToSection("top")}
          className="scroll-top-icon"
        />
      </div>

     
      {showModal && (
        <ConformationModel
          title="Delete?"
          desc="Are you sure you want to delete this post?"
          onClose={() => setShowModal(false)}
          onConfrim={confirmDelete}
          confirmBtnText="Delete"
        />
      )}
    </>
  );
}
