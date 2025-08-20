import React from "react";
import Tabelle from "./assets/Tabelle.jpg";

function Hauptteil() {
    return (
        <div>
        <section className="Hauptteil">
            <h2>Während des 2. Weltkriegs</h2>
            <p>
                Die Wirtschaftspolitik der Schweiz während des Zweiten Weltkriegs war geprägt von den Herausforderungen
                der Neutralität und dem Bestreben, die wirtschaftliche Stabilität des Landes zu sichern. Hier sind die
                wichtigsten Aspekte:

                <h2>Clearingabkommen</h2>
                Das Clearingabkommen, das schon vor dem Zweiten Weltkrieg gemacht wurde, gilt immer noch auch während
                des Zweiten Weltkriegs. Es ermöglichten der Schweiz immer noch den Handel ohne Devisentransfer.

                <h2>Clearingkredite an die Achsenmächte</h2>
                Der Bundesrat gewährte Deutschland und Italien Clearingkredite. Insgesamt wurden Kredite in Höhe von 1.5
                Milliarden Franken vergeben. Diese Kredite dienten hauptsächlich der Finanzierung von
                Kriegsmateriallieferungen und stellten einen Verstoss gegen das Neutralitätsrecht dar.

                <h2>Anpassung an die Kriegswirtschaft</h2>
                Die Schweizer Wirtschaft passte sich den Kriegsbedingungen an. Während einige Branchen wie die
                Textilindustrie unter der Krise litten, erlebten andere wie die Chemie-, Maschinen-, Uhren- und
                Instrumentenindustrie einen Boom, insbesondere zwischen 1940 und 1943.

                <h2>Arbeitsmarktpolitik</h2>
                Um die Arbeitslosigkeit zu bekämpfen, wurden öffentliche Arbeitsbeschaffungsprogramme durchgeführt.
                Zudem erfolgte eine Teildemobilisierung der Armee von 450'000 auf 150'000 Mann zwischen Juli und Herbst
                1940, um Arbeitskräfte für die Wirtschaft freizusetzen.

                <h2>Finanzpolitik</h2>
                Die Nationalbank und einige Politiker äusserten intern Bedenken bezüglich der Exportkredite, da diese die
                Inflation erhöhen und man davon ausging, dass Deutschland die Kredite nicht zurückzahlen würde.

                <p/>
                <a href="https://www.uek.ch/de/schlussbericht/Publikationen/Zusammenfassungenpdf/10d.pdf"
                   target="_blank" rel="noopener noreferrer">
                    Quelle: uek.ch
                </a>

                <h2>Rationierung</h2>
                Jede Person erhielt eine Rationskarte, welche man mit einer bestimmten Menge eines bestimmten
                Lebensmittels umtauschen konnte. In 1942 wurden alle wichtigen
                <br/> Lebensmittel ausser Geflügel, Fisch und Kartoffeln Teil des Rationierungssystems. Es wurde bei
                den Rationen Rücksicht auf verschiedene Gruppen genommen.
                <br/> Zwischen Kindern, Schwangeren, Normalverbrauchern und Schwerarbeitern wurde den Bedürfnissen
                angepasst rationiert.
                <p/> Es wurde knapp rationiert. Je nach Versorgungslage wurde mehr oder weniger rationiert. Die
                Lebensmittel mussten trotzdem bezahlt werden. Die Preise waren aber bezahlbar.
                <p/>
                <img src={Tabelle} width={600}/>
                <br/>
                Quelle: Schweizer Geschichtsbuch Band 3-4
                <p/> Die finanzielle Lage von manchen Familien, bei denen der Vater in den Militärdienst einrücken musste,
                wurde kritisch. Deshalb erhielten sie ab dem 1. Februar 1940 Lohnersatz.
                Finanziert wurde dieser Lohnersatz durch Arbeitgeber- und Arbeitnehmer-Beiträge und durch Zahlungen des
                Bundes und der Kantone. Die Militärdienstleistenden erhielten rund 85% des ausgefallenen Lohnes.
                <p/>


                <h2>Die Anbauschlacht</h2>
                <p>Seit dem 19. Jahrhundert war der Ackerbau von der Vieh- und Milchwirtschaft übernommen worden. Deshalb
                war die Schweiz vom Import von Getreide und anderen Nahrungsmitteln aus dem Ausland abhängig. Aufgrund
                der aussenpolitischen Lage seit Anfang des Zweiten Weltkrieges war der Import von Getreide und anderen Nahrungsmitteln schwieriger.
                    Deshalb beschloss der Bundesrat, dass sich die Bauern wieder auf die Landwirtschaft fokussieren sollen.
                    Während des Zweiten Weltkrieges wuchs die
                    angebaute Fläche von 180'000 Hektaren auf 360'000 Hektaren. Das zusätzliche Anbauen kostete rund
                    7 Millionen zusätzliche Arbeitsstunden pro Jahr. Bürger zwischen 16 und 65 Jahren hatten eine Arbeitspflicht.
                    Durch das viele Anbauen (Anbauschlacht) wurde der Durchhaltewille und die Moral der Schweizer Bürger gestärkt und
                </p>
                <p>Quelle: Schweizer Geschichtsbuch Band 3-4</p>


                <h2>Spätere Anpassungen</h2>
                Gegen Ende des Krieges, als sich die Niederlage Deutschlands abzeichnete, begann die Schweiz ihre
                Politik anzupassen. Am 16. Februar 1945 sperrte der Bundesrat unter dem Druck der Alliierten die
                deutschen Vermögen in der Schweiz.


                Die Kriegswirtschaft war im Gegensatz zum Ersten Weltkrieg gut vorbereitet worden. Am 1. November
                1939 trat die Rationierung von Grundnahrungsmitteln ein.
                <br/>

                <a href="https://www.uek.ch/de/schlussbericht/Publikationen/Zusammenfassungenpdf/10d.pdf"
                   target="_blank" rel="noopener noreferrer">
                    Quelle uek.ch
                </a>

            </p>
        </section>
        </div>
    );
}

export default Hauptteil;
