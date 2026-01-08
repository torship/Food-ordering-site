import React from 'react'
import "./home.css"
import Header from '../../component/Header/Header'
import ExploreMenu from '../../component/ExploreMenu/ExploreMenu'
import { useState } from 'react'
import DisplayFood from '../../component/DisplayFood/DisplayFood'

 



const Home = () => {
   const[catagory, setCategory] = useState("all")
  return (
    <div>
        <Header/>
        <ExploreMenu catagory={catagory} setCategory={setCategory}/>
        <DisplayFood catagory={catagory} />
    </div>
  )
}

export default Home