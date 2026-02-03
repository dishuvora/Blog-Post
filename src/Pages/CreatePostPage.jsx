import { useContext } from "react";
import { Addpost } from "../Component/AddPost";
import ModeContext from "../Context/ModeContext";

export function CreatePostPage(){
    const ctx = useContext(ModeContext)
  console.log(ctx,"Context Value");

    return(
        <>
            <div className={ctx.mode == "dark" ? "post-dark" : "post-light"}>
        
            <Addpost/>

            </div>
            
        </>
    );
}