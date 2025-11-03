import 'bootstrap/dist/css/bootstrap.css';
import type { LocationProps } from './Address';

interface StatisticsProps {
  locations: LocationProps[];
}

function Summary({ locations }: StatisticsProps) {
  const totalLocations = locations.length;
  const locationsWithCandy = locations.filter(loc => loc.havecandy).length;

  const sensitivityCounts = locations.reduce((acc, loc) => {
    const sensitivityType = loc.sensitivity; 


    acc[sensitivityType] = (acc[sensitivityType] || 0) + 1;
    
    return acc;
  }, {} as { [key: string]: number });


  return (
    <header>
        <div className="container mt-4">
            <div className="card summary-card">
                <h3 className="mb-3 text-center">Kísértet-Statisztika</h3>
                <div className="mb-3">
                    <h5 className="mb-1 text-light">
                        Összes ház: {totalLocations} db
                    </h5>
                    <h5 className="mb-0 text-light">
                        Ahol még van édesség: {locationsWithCandy} db
                    </h5>
                </div>
                <hr style={{borderColor: '#ff6600'}} />
                <div>
                    <h5 className="mb-2">Allergén-Figyelmő (Házak száma):</h5>
                    {Object.keys(sensitivityCounts).length > 0 ? (
                        <ul className="list-group list-group-flush">
                            {Object.entries(sensitivityCounts).map(([sensitivityType, count]) => (
                                <li key={sensitivityType} className="list-group-item d-flex justify-content-between align-items-center">
                                    {(() => {
                                      switch (sensitivityType) {
                                        case 'glutén': return "Glutén 🌾";
                                        case 'laktóz': return "Laktóz 🥛";
                                        default: return "Nem tudnak figyelni ⚠";
                                      }
                                    })()}
                                    <span className="badge rounded-pill">{count} ház</span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-light">Nincsenek adatok az érzékenységekről.</p>
                    )}
                </div>
            </div>
        </div>
    </header>
  );
}

export default Summary;