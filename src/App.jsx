import {useState} from 'react';
import Logo from './Logo';
import Home from './Home';
import AboutUs from './AboutUs';
import Contact from './Contact';

function App(){
    const [page,setPage] = useState("home");
    return(
        <div>
            <Logo />
            <button onClick={()=>setPage("home")}>Home</button>
            <button onClick={()=>setPage("aboutus")}>About Us</button>
            <button onClick={()=>setPage("contact")}>Contact</button>
            {page === "home" && <Home />}
            {page === "aboutus" && <AboutUs />}
            {page === "contact" && <Contact />}
        </div>
    )
}
export default App;

