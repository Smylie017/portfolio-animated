import React from 'react';
import "./project.css";
import Card from '../Card/Card';
import mestore from './../../assets/mestore.png';
import aljf from './../../assets/aljf.png';
import mentorpedia from './../../assets/mentorpedia.jpg';
import listenai from './../../assets/listenai.png';
import portfolio from './../../assets/portfolio.png';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

function Project() {
    useGSAP(() => {
     gsap.from(".heading", {
            y:100,
            duration: 1,
            opacity: 0,
            stagger:1,
            scrollTrigger: {
                trigger: ".heading",
                scroll: "body",
                scrub: 2,
                start: "top 80%",
                end:"top 30%"
                
            }
     })
         gsap.from(".slider", {
            y:100,
            duration: 1,
            opacity: 0,
            stagger:1,
            scrollTrigger: {
                trigger: ".slider",
                scroll: "body",
                scrub: 2,
                start: "top 80%",
                end:"top 30%"
                
            }
           })
})
      
  return (
      <div id="project">
          <h1 className='heading'>2+ YEARS EXPERIENCED IN PROJECTS</h1>
          <div className="slider">
              <Card title={"MESTORE"} image={mestore} />
              <Card title={"Aljf-Finance"}image={aljf} />
              <Card title={"Mentorpedia"} image={mentorpedia} />
              <Card  title={"listn.AI"} image={listenai}/>
              <Card title={"Portfolio"} image={portfolio} />
              
              


              
          </div>
    </div>
  )
}

export default Project