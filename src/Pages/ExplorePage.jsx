import { useContext } from "react";
import ExplorePost from "../Component/ExplorePosts";
import Pagination from "../Component/Pagination";
import ModeContext from "../Context/ModeContext";

export default function Explor_Post(){

    const ctx = useContext(ModeContext)
  console.log(ctx,"Context Value");
    return(
        <>
        <div className={ctx.mode == "dark" ? "expost-dark" : "expost-light"}>
            <ExplorePost/>
            </div>

        </>
    )
}