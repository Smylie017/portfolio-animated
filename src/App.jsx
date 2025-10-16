import Nav from "./components/Nav/Nav"
import Home from "./components/Home/Home"
import About from "./components/About/About"
import Project from "./components/Projects/Project"
import Contact from "./components/Contact/Contact"
import Footer from "./components/Footer/Footer"
function App() {


  return (
    <>
      <Nav />
      <div>
 <Home />
      <About />
      <Project />
        <Contact />
        <Footer/>
      </div>
     
     
    </>
  )
}

export default App
