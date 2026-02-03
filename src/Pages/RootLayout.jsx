import { Outlet } from "react-router-dom";
import { Navbar } from "../Component/Navbar";
import Footer from "../Component/Footer";
import EditModal from "../Component/EditProfileModal";

export default function RootLayout(){
    return(
    <>        <Navbar/>
        {/*defind ested routes */}
            <Outlet/>
                
            <Footer/>
            

    </>

    )
}