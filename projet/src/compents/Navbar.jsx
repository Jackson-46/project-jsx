import React from "react";
import './Navbar.css'

function Navbar(){


    return(

        <div className="nav">
          <div className="john">
            <h2>My App</h2>
          </div>
          <div className="ben">
           <a href="">Home</a>
            <a href="">About</a>
            <a href="">Contact</a>
            <a href="">more</a>
          </div>
        </div>
    )
}

export default Navbar;