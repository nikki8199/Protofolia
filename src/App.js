import {BrowserRouter ,Routes , Route , Link} from "react-router-dom";
import './App.css';
import Header from "./Header";
import Skills from "./Skills";
import Contacts from "./Contacts";
import Home from "./Home";
import Projects from "./Projects";

function App() {
  return (
    <>
    <BrowserRouter>
    <Header/>
    <Routes>
      <Route exact path="/" Component={Home}/>
      <Route exact path="/skills" Component={Skills}/>
      <Route exact path="/Projects" Component={Projects}/>
      <Route exact path="/Contacts" Component={Contacts}/>
    </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
