import { useState } from 'react';
import './Luces.css';

function Luces() {
    const [color, setColor] = useState("luz-verde");

    const alternarColor = () => {
        if (color === "luz-verde") {
            setColor("luz-amarilla");
        } else if (color === "luz-amarilla") {
            setColor("luz-roja");
        } else {
            setColor("luz-verde");
        }
    }
   

    return (
        <div>
            <div className={"luz-verde " + (color === "luz-verde" ? "encendido" : "")}
                onClick={() => setColor("luz-verde")}>.</div>
            <div className={'luz-amarilla ' + (color === "luz-amarilla" ? "encendido" : "")}
                onClick={() => setColor("luz-amarilla")}>.</div>
            <div className={"luz-roja " + (color === "luz-roja" ? "encendido" : "")}
                onClick={() => setColor("luz-roja")}>.</div>
            <button onClick={alternarColor}>alternar</button>

        </div>
    )
}

export default Luces