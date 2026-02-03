import { FaRoad } from 'react-icons/fa'
import './Login.css'
import  login from '../assets/img-login.png'
import { ToastContainer, toast } from 'react-toastify';
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';

export function Login(){

    const [mobile,setMobile] = useState("")
    const [role,setRole] = useState("")
    const [otp,setOtp] = useState("")

    const [mobileValidation,setMobileValidation] = useState("")
    const [roleValidation,setRoleValidation] = useState("")
    const [otpValidation,setOtpValidation] = useState("")
    const [generateOtp,setGenerateOtp] = useState("")

    const [loading,setLoading]=useState(true);

    const navigate = useNavigate()

    const random = Math.floor(1000 + Math.random() * 9000)


    const handleMobile = (event) => {
        const value = event.target.value;
    
        if (/^\d*$/.test(value) && value.length <= 10) {
            setMobile(value);
            if (value.length === 10) {
                setMobileValidation(""); 
            }
        }
    };
    const handleRole=(event) =>{
        if(event.target.value){
            setRoleValidation("")
        }
        setRole(event.target.value)
    }

    const handleOtp=(event) =>{
        event.preventDefault()

        setOtp(random.toString());
        alert("One time Password:" + random);
        setGenerateOtp(random.toString())

        if(event.target.value){
            setOtpValidation("")
        }
    }


    const LoginClick=  async (event) => {

        event.preventDefault();

        if(!mobile){
            setMobileValidation("Mobile Number is Required.")
        }

        else if (!/^\d{10}$/.test(mobile)) {
            setMobileValidation("Please enter a valid 10-digit mobile number!");
            return; 
        }
    
        if(!role){
            setRoleValidation("Role is Required.")
        }
        if(!otp){
            setOtpValidation("Otp is Required.")
        }

        else if(generateOtp != otp){
            toast.error("Invalid OTP");
            return;
        }
        if(!mobile||!role||!otp){
            return;
        }

        
        
        //toast.info("All fiele Required !");
        //toast.error("Not Login");
        
        //toast.warning("Not Upload!");
        //toast.success("Login SuccessFully 👍");

        const formData={mobile,role,otp}
        /* console.log(formData);
        console.log("Form Submited"); */

        try{

            const res = await fetch(
                "https://696b4a8b624d7ddccaa0b6da.mockapi.io/users"
            );

            const users = await res.json();

            const existingUser =users?.find(
                (user) =>
                    user.mobile == mobile && 
                    user.role == role
            );

            if(existingUser) {
                const userExistingData = existingUser;
                toast.success("Login Successfully");
                setTimeout(() => {
                    localStorage.setItem("loginData" , JSON.stringify(userExistingData));
                    navigate("/");
                },2000);
            }else{

            setLoading(true);
            const url= 'https://696b4a8b624d7ddccaa0b6da.mockapi.io/users';
            const method="POST";
            const response= await fetch(url,{
                method,
                headers:{
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            console.log(response,"res");
            if(!response.ok) {
                toast.error("Invalid Request")
            }
            const data = await response.json();
            console.log("Form Submitted:",data);
            toast.success("Login Successfully");
            setTimeout(() =>{
                localStorage.setItem("loginData",JSON.stringify(data));
                navigate("/")
            },2000);
        }
        } catch {

        }
    }; 
    
    return(
        <> 
            <div className='login-container'>
                <div className='login-left'> 
                    <img src={login} alt='Login'></img>
                </div>

                <div className='login-right'>
                    <h2>Hello Again</h2>
                    <p className='subtitle'>Welcome back,let's get started!</p>

                    <form className='login-form' onSubmit={LoginClick}>
                        <input
                            type='tel'
                            placeholder='Mobile Number'
                            className='input'
                            onChange={handleMobile}
                            value={mobile}
                        />
                        {mobileValidation && (<p className='error'>{mobileValidation}</p>)}
                        <ToastContainer />

                        <select className='input' onChange={handleRole}  value={role}> 
                            
                        
                            <option value="">Select a Role</option>
                            <option value="Admin">Admin</option>
                            <option value="User">User</option>
                        
                        </select>
                        {roleValidation && (<p className='error'>{roleValidation}</p>)}
                        
                        <button className='btn-otp' onClick={handleOtp} type='button'>Generate OTP</button>

                        <input 
                            type='text'
                            placeholder='Enter OTP'
                            className='input'
                            onChange={(event) => setOtp(event.target.value)}
                            value={otp}
                            maxLength={4}
                        />
                        {otpValidation && (<p className='error'>{otpValidation}</p>)}

                        <button className='btn-login'>
                       Login</button>

                    </form>
                </div>

            </div>
        </>
    )

}