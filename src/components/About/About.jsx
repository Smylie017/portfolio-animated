import React from "react";
import "./about.css";
import Card from "../Card/Card";
import reactdev from './../../assets/reactdeveloper.jpg';
import uidev from "./../../assets/uiimg.jpg";
import figma from "./../../assets/uidesugn.jpg";
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);
function About() {
     useGSAP(() => {
        gsap.from(".circle", {
            x: -100,
            duration: 1,
            opacity: 0,
            scrollTrigger: {
                trigger: ".circle",
                scroll: "body",
                scrub: 2,
                start: "top 50%",
                end:"top 20%"
                
            }
        })
         
          gsap.from(".line", {
            x: -100,
            duration: 1,
            opacity: 0,
            stagger:1,
            scrollTrigger: {
                trigger: ".line",
                scroll: "body",
                scrub: 2,
                start: "top 60%",
                end:"top 30%"
                
            }
          })
           gsap.from(".aboutdetail h1", {
            x: -100,
            duration: 1,
            opacity: 0,
            stagger:1,
            scrollTrigger: {
                trigger: ".aboutdetail h1",
                scroll: "body",
                scrub: 2,
                start: "top 60%",
                end:"top 30%"
                
            }
           })
         
          gsap.from(".aboutdetail ul", {
            y: 100,
            duration: 1,
            opacity: 0,
            stagger:1,
            scrollTrigger: {
                trigger: ".aboutdetail ul",
                scroll: "body",
                scrub: 2,
                start: "top 60%",
                end:"top 30%"
                
            }
          })
         
          gsap.from(".rightabout", {
            x: 100,
            duration: 1,
            opacity: 0,
            stagger:1,
            scrollTrigger: {
                trigger: ".rightabout",
                scroll: "body",
                scrub: 2,
                start: "top 60%",
                end:"top 30%"
                
            }
        })
         
         
         
         
         
       
        
    })
  return (
    <div id="about">
      <div className="leftabout">
        <div className="circle-line">
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
        </div>
        <div className="aboutdetail">
          <div className="personalinfo">
            <h1>Personal Info</h1>
                      <ul>
                           <li>
              <span>Name</span>: SMYLIE
            </li>
            <li>
              <span>E-MAIL</span>: smyliearora@gmail.com
            </li>

            <li>
              <span>Language</span>: English , Hindi , Punjabi
            </li>
</ul>
           
                  </div>
                  <div className="personalinfo">
                      <h1>Education</h1>
                      <ul>
                            <li>
              <span>Degree</span>: B.Tech
                      </li>
                       <li>
              <span>Branch</span>: Computer Science Engineering
            </li>
            <li>
              <span>CGPA</span>: 8.8
            </li>
                      </ul>

          

           
                  </div>
                  <div className="personalinfo">
                      <h1>Skills</h1>
                      <ul>
                            <li>
           Html , Css , Javascipt
            </li>
            <li>
              React.js , Redux -saga , State Management
            </li>

                      <li>
                          UI/UX Design -Figma
            </li>
                      </ul>

          
          </div>
        </div>
      </div>
          <div className="rightabout">
              <Card title={"React.js Developer"} image={reactdev} />
              <Card title={"UI developer"} image={uidev}/>
               <Card title={"Figma"} image={figma}/>
      </div>
    </div>
  );
}

export default About;
