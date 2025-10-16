import React from 'react'
import "./contact.css";
import contact from "./../../assets/conatct.svg";
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

function Contact() {
      useGSAP(() => {
     gsap.from(".leftcontact img", {
            x:-100,
            duration: 1,
            opacity: 0,
            stagger:1,
            scrollTrigger: {
                trigger: ".leftcontact img",
                scroll: "body",
                scrub: 2,
                start: "top 80%",
                end:"top 30%"
                
            }
     })
           gsap.from(".form", {
            x:100,
            duration: 1,
            opacity: 0,
            stagger:1,
            scrollTrigger: {
                trigger: "form",
                scroll: "body",
                scrub: 2,
                start: "top 80%",
                end:"top 30%"
                
            }
     })
       
})
  return (
      <div id='contact'>
          <div className="leftcontact">
              <img src={contact} />
          </div>
          <div className="rightcontact">
              <form action="https://formspree.io/f/xrbyyqqe" method='POST' className='form'>
                  <input name='username' type='text' placeholder='Name' />
                  <input name='email' type='email' placeholder='E-mail' />
                  <textarea name='message' id='textarea' placeholder='Message' />
                  <input type="submit"  id='btn' />
                  
                  
              </form>
              

          </div>
    </div>
  )
}

export default Contact