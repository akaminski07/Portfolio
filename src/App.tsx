// import { useState } from 'react';



import { Navbar } from './components/Navbar.tsx';
import { Hero } from './components/Hero.tsx';
import { About } from './components/About.tsx';
import { Projects } from './components/Projects.tsx';
import { Contact } from './components/Contact.tsx';
import { Footer } from './components/Footer.tsx';
import './styles/index.scss'

export default function App() {
    return (
        <>
            <nav className="navbar fixed-top navbar-expand-lg navbar-dark">
                <div className="container px-4">
                    <Navbar/>
                </div>
            </nav>

            <div id="home" className="container">
                <Hero/>
            </div>

            <div id="about" className="container">
                <About/>
            </div>

            <div id="projects" className="container">
                <Projects/>
            </div>

            <div id="contact" className="container">
                <Contact/>
            </div>
            <footer id="footer" className="container">
                <Footer/>
            </footer>
        </>
    )

    /*
  const [count, setCount] = useState(0)


      <>

          <h1 className="text-success">Test</h1>
          <button
              type="button"
              className="counter"
              onClick={() => setCount((count) => count + 1)}
          >
              Count is {count}
          </button>
       */

}
