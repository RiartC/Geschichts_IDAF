import React from "react";
import Clearing from "./assets/Clearingabkommen.png"

function Vorgeschichte() {
    return (
        <section className="Vorgeschichte">
            <h2>Vorgeschichte</h2>
            <p>
                Die Wirtschaftspolitik der Schweiz war vor dem Zweiten Weltkrieg von der Weltwirtschaftskrise und den Bemühungen, die wirtschaftliche Stabilität des Landes zu erhalten, geprägt. Hier ist ein Überblick über die wichtigsten Aspekte:

                <h2>Aussenhandelsorientierung</h2>
                Seit dem 19. Jahrhundert war die Schweiz schon eine aussenhandelorientierte Volkswirtschaft. Als industriell entwickeltes Land mit kleinem Binnenmarkt (Gemeinsamer Markt) war sie stark auf den internationalen Handel angewiesen. Diese Ausrichtung machte die Schweiz anfällig für wirtschaftliche Schwankungen.
                <h2>Reaktion auf die Weltwirtschaftskrise</h2>
                Die Weltwirtschaftskrise von 1929 traf hart und führte zu einer Reihe von wirtschaftspolitischen Massnahmen für die Schweiz:
                <li>Währungspolitik: Die Schweiz hatte Deflation und Exportprobleme wegen des Goldstandards.</li>
                <li>Arbeitsmarktpolitik: Massnahmen wurden ergriffen, um die Arbeitslosigkeit zu bekämpfen, wie öffentliche Arbeitsbeschaffungsprogramme.</li>
                <li>Protektionismus: Massnahmen wurden eingeführt, um die heimische Wirtschaft zu schützen.</li>

                <h2>Clearingabkommen</h2>
                In den 1930er Jahren schloss die Schweiz mehrere Clearingabkommen (einen Vertrag, der es ermöglicht, Geldforderungen zwischen Gläubigern und Schuldern auszugleichen), insbesondere mit Deutschland. Diese Abkommen ermöglichten den Handel ohne Devisentransfer (Das heisst, es muss immer eine Währung mit einer anderen getauscht werden.) und erleichterten so den Austausch von Waren zwischen den Ländern.


                <p/>
                <img src={Clearing} width={500}/>
                <br/>
                Quelle: hls-dhs-dss

                <h2>Industriepolitik</h2>
                Die Schweizer Regierung unterstützte bestimmte Industriezweige, die als wichtig für die nationale Wirtschaft erachtet wurden. Dies geschah durch Zollschutz und staatliche Aufträge.

                <h2>Vorbereitung auf mögliche Konflikte</h2>
                In den späten 1930er Jahren begann die Schweiz, sich auf mögliche internationale Konflikte vorzubereiten. Nämlich:
                <li>Aufbau strategischer Rohstoffreserven</li>
                <li>Förderung der landwirtschaftlichen Selbstversorgung</li>
                <li>Stärkung der Verteidigungsindustrie</li>

            </p>
            <div className="image-placeholder"></div>
        </section>
    );
}

export default Vorgeschichte;
