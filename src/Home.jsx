import React from 'react';
import Freihandel from "./assets/Freihandelsabkommen.png";


function Home({ title }) {
    return (
        <div>
            <h2>Was ist Wirtschaftspolitik?</h2>
            Die Wirtschaftspolitik der Schweiz ist ein komplexes Zusammenspiel von Massnahmen und Strategien,
            die darauf abzielen, ein stabiles und wettbewerbsfähiges wirtschaftliches Umfeld zu schaffen.
            Diese Politik ist stark von den Prinzipien der Marktwirtschaft und dem liberalen Ansatz geprägt.

            <p/>

            <iframe width="560" height="315" src="https://www.youtube.com/embed/pOY-WkoIpQk?si=eVymXuwmjkDfmq91"
                    title="YouTube video player" frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
            <p/>

            <h2>Grundprinzipien</h2>
            Die Schweizer Wirtschaftspolitik basiert auf mehreren zentralen Prinzipien:
            <li>Marktwirtschaftliche Orientierung: Die Schweiz verfolgt eine marktwirtschaftliche Ordnung, die auf
                freiem Wettbewerb und Eigenverantwortung beruht. Der Staat greift nur in Ausnahmefällen
                regulierend ein, um Marktversagen zu verhindern oder soziale Gerechtigkeit zu fördern.</li>
            <li>Stabilität und Vorhersehbarkeit: Ein wichtiges Ziel ist es, wirtschaftliche Stabilität zu
                gewährleisten. Dies umfasst sowohl die Preisniveaustabilität als auch ein ausgewogenes
                Verhältnis zwischen Angebot und Nachfrage.
            </li>
            <li>Offene Volkswirtschaft: Die Schweiz ist stark exportorientiert und hat zahlreiche
                Freihandelsabkommen abgeschlossen, um den Zugang zu internationalen Märkten zu sichern. Dies
                wird durch bilaterale Verträge mit der Europäischen Union sowie über 30 Freihandelsabkommen mit
                anderen Ländern unterstützt.
            </li>
            <p/>
            <a href="https://de.wikipedia.org/wiki/Wirtschaftspolitik"
               target="_blank" rel="noopener noreferrer">
                Quelle: Wikipedia
            </a>
            <br/>
            <a href="https://www.swissmem.ch/de/themen/wirtschaftspolitik.html"
               target="_blank" rel="noopener noreferrer">
                Quelle: SwissMem
            </a>
            <p/>
            <img src={Freihandel} width={500}/>
            <br/>
            <a href="https://www.seco.admin.ch/seco/de/home/Aussenwirtschaftspolitik_Wirtschaftliche_Zusammenarbeit/Wirtschaftsbeziehungen/Freihandelsabkommen/partner_fha.html"
               target="_blank" rel="noopener noreferrer">
                Quelle: Seco-Admin
            </a>            <p/>
            <h2>Struktur der Wirtschaftspolitik</h2>
            Die Wirtschaftspolitik in der Schweiz lässt sich in verschiedene Bereiche unterteilen:
            <li>Ordnungspolitik: Regelt die Rahmenbedingungen für wirtschaftliche Aktivitäten</li>
            <li>Strukturpolitik: Bezieht sich auf Eingriffe in die Branchenstruktur und regionale Entwicklungen.
            </li>
            <li>Prozesspolitik: Umfasst Massnahmen zur Stabilisierung der gesamtwirtschaftlichen Entwicklung, wie
                Geld- und Fiskalpolitik.
            </li>
            Ebenso gehören auch diese Gebiete dazu:
            <li>Sozialpolitik</li>
            <li>Währungspolitik</li>
            <p/>
            <a href="https://de.wikipedia.org/wiki/Wirtschaftspolitik"
               target="_blank" rel="noopener noreferrer">
                Quelle Wikipedia
            </a>

        </div>

    );
}

export default Home;
