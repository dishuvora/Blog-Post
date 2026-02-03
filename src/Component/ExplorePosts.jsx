import { useContext, useEffect, useState } from "react";
import "./ExplorePosts.css";
import { FaSearch } from "react-icons/fa";
import { Card } from "./Card";
import { CgEnter } from "react-icons/cg";
import Pagination from "./Pagination";
import ConformationModel from "./ConformationModel";
import { toast } from "react-toastify";
import ModeContext from "../Context/ModeContext";

export default function ExplorePost() {

  

  const [createFormData,setCreateFormData]=useState({
    title:"",
    body:"",
    image:"",
  });

  const [posts,setPosts]=useState([]);
  const [loading,setLoading]=useState(true);
  const [search,setSearch]=useState("");
  const [filteredPosts,setFilteredPosts]=useState([]);

  const [currentPage,setCurrentPage]=useState(1);
  const [postPerPage,setPostPerPage]=useState(10);
  const [errors, setErrors] = useState({});
  
  const [showForm,setShowForm]=useState(false);

  const startIndex=(currentPage-1)*postPerPage;
  const totalPage=Math.ceil(filteredPosts.length / postPerPage);
  const [editPostId, setEditPostId] = useState(null);

  const [showDeleteModal,setShowDeleteModal]=useState(false);
  const [deleteId,setDeleteId]=useState(null);

  const openDeleteModal = (id) =>{
    setDeleteId(id);
    setShowDeleteModal(true);
  };
  
  const closeDeleteModal = () =>{
    setShowDeleteModal(false);
    setDeleteId(null);
  };



  const handlesearch = (e) =>{
    const value = e.target.value;
    setSearch(value);

    setCurrentPage(1);
    const result = posts.filter(
      (item) =>
    item.title.toLowerCase().includes(value.
      toLowerCase()) ||
      item.body.toLowerCase().includes(value.toLowerCase())
    );
    console.log({result});
    
    setFilteredPosts(result);
  };

  const fetchData = async ()=>{
  const response= await fetch("https://696b4a8b624d7ddccaa0b6da.mockapi.io/postdata",{
    method:"GET"
  })

  console.log({response});
  if(!response.ok){
    alert("Something went wrong !!!");
    return;
  }

  const data = await response.json()

  console.log({data});
  const reversedData = [...data].reverse();
  setPosts(reversedData);
  setFilteredPosts(reversedData);
  setLoading(false);
  }
  useEffect(()=>{
    console.log("UseEffect Running...");
    fetchData()
  },[]);

  const validateForm = () => {
    let newErrors = {};
  
    if (!createFormData.title.trim()) {
      newErrors.title = "Title is required";
    }
  
    if (!createFormData.body.trim()) {
      newErrors.body = "Body is required";
    } else if (createFormData.body.length < 10) {
      newErrors.body = "Body must be at least 10 characters";
    }
  
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const postDataGetById = async (id) =>{
    try{
      setLoading(true);
      setEditPostId(id);
      const response = await fetch(
        `https://696b4a8b624d7ddccaa0b6da.mockapi.io/postdata/${id}`,
        {method:"GET"}
      );
      if(!response.ok){
        Toaster.error("Failed to fetch post by Id");
      }
      const data = await response.json();
      setCreateFormData({
        title: data.title || "",
        body: data.body || "",
        image: data.image || "" 
      });
      setShowForm(true)
    }catch(error){
      console.error("GET BY ID API Error:",error.message);
    }finally{
      setLoading(false);
    }
  };
  

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    if (!validateForm()) return;
  
    try {
      setLoading(true);
  
      const isEdit = editPostId !== null;
  
      const url = isEdit
        ? `https://696b4a8b624d7ddccaa0b6da.mockapi.io/postdata/${editPostId}`
        : `https://696b4a8b624d7ddccaa0b6da.mockapi.io/postdata`;
  
      const method = isEdit ? "PUT" : "POST";
  
      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: createFormData.title,
          body: createFormData.body,
          image:
            createFormData.image ||
            `https://picsum.photos/seed/${Date.now()}/200/300`,
        }),
      });
  
      if (!response.ok) {
        throw new Error("API Error");
      }
  
      await response.json();
  
      alert(isEdit ? "Post Updated Successfully" : "Post Added Successfully");
  
      // reset form
      setCreateFormData({
        title: "",
        body: "",
        image: "",
      });
  
      setEditPostId(null);
      setErrors({});
      setShowForm(false);
  
      fetchData(); // 🔥 refresh list
  
    } catch (error) {
      console.error(error);
      alert("Post Save Failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () =>{
    try{
      setLoading(true);
      const res = await fetch(
        `https://696b4a8b624d7ddccaa0b6da.mockapi.io/postdata/${deleteId}`,
        {method: "DELETE"}
      );
      if (!res.ok) throw new Error("Delete failed");

      toast.success("Post Deleteed Succussfully");
      fetchData();
      closeDeleteModal();

    }catch (error){
        toast.error("Delete Failed");
    }finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setCreateFormData({
        title : "",
        body : "",
    });

    setErrors({});

    setEditPostId(null);

  };

  const handleChange = (e) => {
    const { name , value } = e.target;
    setCreateFormData({...createFormData, [name]: value });

    setErrors((prev) => ({...prev, [name]: "" }));
  };
  
  
  return (
    <>
      <div className="explore-container">
        <h2>Explore Posts</h2>

        <div className="search-box">
          <FaSearch className="search-icon" />
          <input type="text" placeholder="Search item" value={search} onChange={handlesearch} />
        </div>
      </div>

<div className="main-form">
    <button className="formbtn" onClick={()=>setShowForm(true)}>Create Form</button>
      {showForm && (<form onSubmit={handleSubmit}>


     <div className="form-data">
    <input type="text" placeholder="Enter Title"
      name="title"     
      value={createFormData.title}
      onChange={handleChange}
    />
    {errors.title && <small className="error">{errors.title}</small>}

    <textarea placeholder="Enter Body"
      name="body"
      value={createFormData.body}
      onChange={handleChange}
    />
    {errors.body && <small className="error">{errors.body}</small>}
  </div>

  <div className="btn-sub-can">
    <button type="submit" className="sub">Submit</button>
    <button type="button" className="can" onClick={handleCancel}>Cancel</button>
  </div>
</form>)}
</div>

      <div className="explore-grid">
        {loading ? (
          <h1 style={{textAlign:"center"}}>Loading...</h1>
        ) :filteredPosts.length === 0 ?(
          <h2 style={{textAlign: "center" ,color: "gray"}}>No Data Found</h2>
        ): (
        filteredPosts
        .slice(startIndex,startIndex + postPerPage)
        .map((item, index) => (
          

          <Card
            key={index}
            image={item.image} 
            title={item.title} 
            desc={item.body}
            id={item.id}
            from={"explore"}
            onEdit={()=>postDataGetById(item.id)}
            onDelete={()=>openDeleteModal(item.id)}
          />)
          )
        )}
        </div>

        <Pagination
          currentPage={currentPage}
          totalPage={totalPage}
          onPrev={()=>setCurrentPage((p) => p-1)}
          onNext={()=>setCurrentPage((p)=> p+1)}
          postPerPage={postPerPage}
          onPageSizeChange={(size)=>{
              setPostPerPage(size);
              setCurrentPage(1);
          }}
        />

{showDeleteModal && (
          <ConformationModel
            title="Delete Post?"
            desc="are youn sure you want to delete this post?"
            onClose={() =>{setShowDeleteModal(false); setEditPostId(null)}}
            onConfrim={handleDelete}
            confirmBtnText="Delete"

          />

        )}
    </>
       
  );
}
