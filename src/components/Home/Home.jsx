import React from "react";
import "./home.css";
import { TypeAnimation } from "react-type-animation";
import resume from "./../../assets/resume.svg";
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
function Home() {
     useGSAP(() => {
        let tli = gsap.timeline()
        tli.from(".line1", {
            y: 80,
            duration: 1,
            opacity:0
        })
        tli.from(".line2", {
             y: 80,
            duration: 1,
            opacity: 0,
            
        })
          tli.from(".line3", {
             y: 80,
            duration: 1,
            opacity: 0,
      
          })
         gsap.from(".righthome img", {
             x: 200,
             duration: 1,
             opacity:0
             
         })
           
           
         
        
    })
   
  return (
    <div id="home">
      <div className="lefthome">
        <div className="homedetail">
          <div className="line1">I' M</div>
          <div className="line2">SMYLIE</div>
          <div className="line3">
            <TypeAnimation
              sequence={["WEB DEVELOPER", 500]}
              speed={20}
              style={{ fontSize: "1em" }}
              repeat={Infinity}
              cursor={"_"}
            />
                  </div>
                  <button >Hire Me </button>
        </div>
      </div>
      <div className="righthome">
        <img src={resume} />
      </div>
    </div>
  );
}

export default Home;
