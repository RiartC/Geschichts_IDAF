import React from "react";
import { Link } from "react-router-dom";
//import "./Navbar.css";

function Navbar() {


    return (
        <nav className="navbar">
            <ul>
                <li>
                    <img src="assets/Logo5FR.png" width={35}/>
                </li>
                <li>
                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/Vorgeschichte">Vorgeschichte</Link>
                </li>
                <li>
                    <Link to="/Hauptteil">Während 2. Weltkrieg</Link>
                </li>
                <li>
                    <Link to="/Gegenwartsbezug">Gegenwartsbezug</Link>
                </li>
                <li>
                    <Link to="/flashcard">Flashcard</Link>
                </li>
                <li>
                    <Link to="/aboutus">Über uns</Link>
                </li>

            </ul>
        </nav>
    );
}

export default Navbar;
