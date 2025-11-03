import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.css';

export interface LocationProps {
  id : number;
  name: string;
  location: string;
  havecandy: boolean;
  sensitivity: string;
  onCandyRunOut: (id: number) => Promise<void>;
}

const switchSensitivity = (sensitivity: string) => {
    switch (sensitivity) {
        case 'glutén':
            return <p>Allergies: glutén 🌾</p>;
        case 'laktóz':
            return <p>Allergies: laktóz 🥛</p>;
        default:
            return <p>Allergies: - ⚠</p>;
    }
}

const boxcolor = (havecandy: boolean) => {
    return havecandy ? 'bg-light' : 'bg-secondary text-white';
}

const Locations: React.FC<LocationProps> = ({ id,  name, location, havecandy, sensitivity, onCandyRunOut}) => {
    const [isLoading, setIsLoading] = useState(false);
    const handleRunOut = async () => {
        setIsLoading(true);
        try {
            await onCandyRunOut(id); 
        } catch (error) {
            console.error("Hiba az édesség elfogyása jelzésében:", error);
            alert("Hiba történt a frissítés során.");
        } finally {
            setIsLoading(false);
        }
    };
    const boxClass = boxcolor(havecandy);
    return (

        <div className={'location-card'+ boxClass} style={{maxWidth: '320px' }}>
            <div className="card-header text-center">{name}</div>
            <div className="card-body d-flex flex-column justify-content-between">
                <div>
                    <h5 className="card-title text-light mb-2">{location}</h5>
                    <p className="card-text">
                        <span className="badge sensitivity-badge">{switchSensitivity(sensitivity)}</span>
                    </p>
                </div>

            {havecandy && (
                <button
                    className="btn btn-candy w-100 mt-3"
                    onClick={handleRunOut}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <>
                            <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                            Töltés...
                        </>
                    ) : (
                        "Elfogyott az édesség 🚨"
                    )}
                </button>
            )}
            {!havecandy && (
                <button
                    className="btn btn-danger mt-2"
                    disabled={true}
                >
                    Már elfogyott 💀
                </button>
            )}
            </div>
        </div>
    );
}

export default Locations;