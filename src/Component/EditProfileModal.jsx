import { useEffect, useState } from "react";
import "./EditProfileModal.css";

export default function EditModal({ onClose , userId}) {

    const [formData, setFormData] = useState({
        name: "",
        mobile: "",
        role: "",
        otp: ""
    });

    const [loading, setLoading] = useState (true);
    const [editProfileId, setEditProfileId] = useState();
    useEffect(()=>{
        if(userId){
            fetchUserById();
        }
    },[userId])

    const fetchUserById = async () => {
        try{
            setLoading(true);
            const response = await fetch(
                `https://696b4a8b624d7ddccaa0b6da.mockapi.io/users/${userId}`
            );
            const data = await response.json();
            setFormData({
                name:data?.name||"",
                mobile : data?.mobile || "",
                role : data?.role || "",
                otp : data?.otp,
            });
        }catch{
            console.error("Fetch user error:",errors);
        }finally{
            setLoading(false);
        }
    };
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        let errorMsg = "";

        
        if (name === "name" && !value.trim()) {
            errorMsg = "Full name is required";
        }

        if (name === "mobile") {
            if (!value) errorMsg = "Mobile number is required";
            else if (!/^[0-9]{10}$/.test(value))
                errorMsg = "Enter valid 10 digit number";
        }

        if (name === "otp") {
            if (!value) errorMsg = "OTP is required";
            else if (!/^[0-9]+$/.test(value))
                errorMsg = "OTP must be numbers only";
        }

        setFormData({
            ...formData,
            [name]: value
        });

        setErrors({
            ...errors,
            [name]: errorMsg
        });
    };

    const validateOnSubmit = () => {
        let newErrors = {};

        if (!formData.name.trim())
            newErrors.name = "Full name is required";

        if (!formData.mobile)
            newErrors.mobile = "Mobile number is required";
        else if (!/^[0-9]{10}$/.test(formData.mobile))
            newErrors.mobile = "Enter valid 10 digit number";

        if (!formData.role)
            newErrors.role = "Please select a role";

        if (!formData.otp)
            newErrors.otp = "OTP is required";
        else if (!/^[0-9]+$/.test(formData.otp))
            newErrors.otp = "OTP must be numbers only";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try{
            setLoading(true);
            const response = await fetch(
                `https://696b4a8b624d7ddccaa0b6da.mockapi.io/users/${userId}`,
                {
                    method: "PUT",
                    headers:{
                        "Content-Type":"application/json",
                    },
                    body:JSON.stringify(formData),
                }
            );
            if(response.ok){
                const updatedUser = {
                    id: userId,
                    ...formData
                };
                localStorage.setItem("loginData",JSON.stringify(updatedUser));

                alert("Data Save Successfully");
                onClose();
            }else{
                alert("Data not save");
            }
                }catch(error){
                    console.error("Update Error:",error);
                    alert("Server Connection Error");
                }finally{
                    setLoading(false);
                }

                
        if (validateOnSubmit()) {
            console.log("Saved Data  successfully!:", formData);
          
            onClose();
        }
    };

   

    return (
        <form className="edit-container" onSubmit={handleSubmit}>
            <div className="edit-modal">
                <h2>Edit Profile</h2>

                <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                />
                {errors.name && <span className="error">{errors.name}</span>}

                <input
                    type="text"
                    name="mobile"
                    placeholder="Mobile Number"
                    value={formData.mobile}
                    onChange={handleChange}
                />
                {errors.mobile && <span className="error">{errors.mobile}</span>}

                <select
                    className="role"
                    name="role"
                    value={formData.role}
                    onChange={(e) => {
                        setFormData({ ...formData, role: e.target.value });
                        setErrors({ ...errors, role: "" });
                    }}
                    disabled={true}
                >
                    <option value="">Select a Role</option>
                    <option value="Admin">Admin</option>
                    <option value="User">User</option>
                </select>
                {errors.role && <span className="error">{errors.role}</span>}

                <input
                    type="text"
                    name="otp"
                    placeholder="Enter OTP"
                    value={formData.otp}
                    onChange={handleChange}
                    disabled={true}
                />
                {errors.otp && <span className="error">{errors.otp}</span>}

                <div className="editprofile-button">
                    <button
                        type="button"
                        className="canclebtn"
                        onClick={onClose}
                    >
                        Cancel
                    </button>
                    <button 
                        type="submit" 
                        className="savebtn">
                        Save
                    </button>
                </div>
            </div>
        </form>
    );
}
