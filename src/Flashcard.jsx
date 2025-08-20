import React, { useState } from "react";
//import "./Flashcard.css"

function Flashcard() {

    const cards = [
        { question: "Auf welche zentralen Prinzipien basiert die Schweizer Wirtschaftspolitik?", answer: "Marktwirtschaftliche Orientierung, \n Stabilität und Vorhersehbarkeit, \n Offene Volkswirtschaft" },
        { question: "In welche Bereiche lässt sich die Wirtschaftspolitik unterteilen?", answer: "Ordnungspolitik, \n Strukturpolitik, \n Prozesspolitik \n und auch \n Sozialpolitik, \n Währungspolitik" },

        {question: "Was war die Reaktion auf die Weltwirtschaftskrise?", answer: ""},
        {question: "Was machte das Clearingabkommen?", answer: "Es ermöglichte den Handel ohne Devisentransfer"},
        {question: "Was waren die Vorbereitungen auf mögliche Konflikte", answer: "Aufbau strategischer Rohstoffreserven, \n Förderung der landwirtschaftlichen Selbstversorgung, \n Stärkung der Verteidigungsindustrie"},

        { question: "Was war die Höhe in Franken der gesamten Clearingskredite?", answer: "1.5 Milliarden Franken"},
        { question: "Was wurde gemacht um die Arbeitslosigkeit zu bekämpfen?", answer: "Es wurden öffentliche Arbeitsbeschaffungsprogramme durchgeführt und es gab eine Teilmobilisierung"},
        { question: "Um was ging es in der Finanzpolitik?", answer: "Die SNB bedenkte, dass die Kredite die Inflation erhöhen und man dachte dass Deutschland die Kredite nicnt zurückzahlt"},
        { question: "Welche wichtigen Lebensmittel wurden kein Teil des Rationierungssystems", answer: "Geflügel, Fisch und Kartoffeln"},
        { question: "Was für einen positiven Effekt hatte die Anbauschlacht auf die Schweizer Bürger", answer: "Ihre Moral und ihr Durchhaltewille wurde gestärkt"},
        { question: "Wie wuchs die angebaute Fläche (in Hektaren)", answer: "Von 180'000 Hektaren auf 360'000 Hektaren"},
        { question: "Was waren die späteren Anpassungen während des 2. Weltkrieges?", answer: "Nach der Niederlage Deutschlands sperrte der Bundesrat die deutschen Vermögen in der Schweiz"},

        { question: "Von was profitiert die Schweiz in der offenen Volkswirtschaft?", answer: "Sie profitiert von einem liberalen Arbeitsmarkt und einem hohen Mass an wirtschaftlicher Freiheit"},
        { question: "Was ist die Innovationsförderung?", answer: "Der Staat unterstützt Forschung und Entwicklung durch verschiedene Programme und fördert den Wissens- und Technologietransfer zwischen Hochschulen und Unternehmen"}

    ];


    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);


    const handleFlip = () => {
        setIsFlipped(!isFlipped);
    };


    const handleNext = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex < cards.length - 1 ? prevIndex + 1 : 0
        );
        setIsFlipped(false); // Setzt die Karte auf die Vorderseite zurück
    };


    const handlePrev = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex > 0 ? prevIndex - 1 : cards.length - 1
        );
        setIsFlipped(false); // Setzt die Karte auf die Vorderseite zurück
    };

    return (
        <div className="flashcard">
            <h2>Flashcards zum Lernen</h2>
            Auf der Vorderseite sind die Fragen und auf der Rückseite (Klicken) finden Sie die Antworten
            <p/>
            <div className={`card ${isFlipped ? "flipped" : ""}`} onClick={handleFlip}>
                {isFlipped ? cards[currentIndex].answer : cards[currentIndex].question}
            </div>
            <div className="navigation">
                <button onClick={handlePrev} className="nav-button">{"<"}</button>
                <span>{`${currentIndex + 1} / ${cards.length}`}</span>
                <button onClick={handleNext} className="nav-button">{">"}</button>
            </div>
        </div>
    );
}

export default Flashcard;
