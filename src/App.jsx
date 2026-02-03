import React from "react"
import { Navbar } from "./Component/Navbar"
import { Card } from "./Component/Card";
import { Addpost } from "./Component/AddPost";
import Img from './assets/image1.jpg';
import Img1 from './assets/image2.jpg';
import Img2 from './assets/image3.jpg';
import Img3 from './assets/image4.jpg';
import Snowfall from 'react-snowfall';

import './App.css'
import { RouterProvider } from "react-router-dom";
import { router } from "./Component/Route";
function App() {


  return (
    <>
      <RouterProvider router={router}/>
  
      <Snowfall color="white"/>
    </> 
  )
}

export default App;
