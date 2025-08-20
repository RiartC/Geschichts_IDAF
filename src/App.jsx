import React from 'react';
import Flashcard from './Flashcard';
import Footer from './Footer';
import "./App.css"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home.jsx";
import AboutUs from "./AboutUs.jsx";
import Header from "./Header.jsx";
import Vorgeschichte from "./Vorgeschichte.jsx";
import Hauptteil from "./Hauptteil.jsx";
import Gegenwartsbezug from "./Gegenwartsbezug.jsx";

function App() {
    return (
        <div className="App">
            <Header title="Wirtschaftspolitik der Schweiz im 2. Weltkrieg"/>

            <Router>
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/Vorgeschichte" element={<Vorgeschichte />} />
                    <Route path="/Hauptteil" element={<Hauptteil />} />
                    <Route path="/Gegenwartsbezug" element={<Gegenwartsbezug />} />
                    <Route path="/flashcard" element={<Flashcard />} />
                    <Route path="/aboutus" element={<AboutUs/>} />
                </Routes>

            </Router>

            {/*<Flashcard question="Auf der Vorderseite sind die Fragen" answer="Auf der Seite sind die Lösungen"/>*/}
            <Footer/>
        </div>
    );
}

export default App;
