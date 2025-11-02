import { Link } from "react-router-dom";
import { MenuItem } from "../menuitems/MenuItems";
import  "./Navbar.css";
import { Component } from "react";

// function Navbar ()
class Navbar extends Component
{
    state = {clicked: false};
    handleClick = () =>{
        this.setState({ clicked: !this.state.clicked})
    }
    render(){
    
    return(
        <nav className="NavbarItems">
            <h1 className="navbar-logo">Bundelkhand</h1>
           
           <div className="menu-icons" onClick={this.handleClick}>
            <i className= {this.state.clicked ? "fas fa-times" : "fas fa-bars"}>
            </i>
           </div>


            <ul className={this.state.clicked ? "nav-menu active" : "nav-menu"}>
                {MenuItem.map((item, index) => {
                    return (
                        <li key={index}>
                            <Link className={item.cName} to={item.url}>
                                <i></i>
                                {item.title} 
                                </Link>
                        </li>
                    );
                })}
                <button>Sign Up</button> 
            </ul>
        </nav>
    )}
}
export default Navbar;