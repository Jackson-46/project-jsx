import React from 'react';
import './pls.css';
import myImage from '../assets/image 2.jpg';

function Pls(){


  return(
     <div className='pls'>

        <div>
        <h1>DRIVE.EARN.EMPOWER</h1>
        <h1>YOUR DREAMS</h1>
        </div>
     
        <div>
          <img src={myImage} width="400" height="400" />
        </div>
       
     </div>
  )
}
export default Pls;
