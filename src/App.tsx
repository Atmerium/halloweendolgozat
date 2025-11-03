import { useEffect, useState} from 'react'
import type { LocationProps } from './Address'
import Locations from './Address'
import 'bootstrap/dist/css/bootstrap.css';
import './App.css'
import Summary from './Summary';
import Footer from './Footer';

function App() {
  const [locatons, setLocations] = useState<LocationProps[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const fetchLocations = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('https://retoolapi.dev/kXS4Ej/data');
      if (!response.ok) {
        throw new Error('Hiba a hálózati válaszban vagy a JSON fájl betöltésekor');
      }
      const fetchedData = await response.json();
      setLocations(fetchedData);
    } catch (fetchError: any) {
      setError(fetchError?.message ?? String(fetchError));
      console.error('Hiba a JSON fájl betöltésekor:', fetchError);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCandyRunOut = async (item: number) => {
    const response = await fetch(`https://retoolapi.dev/kXS4Ej/data/${item}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ havecandy: false }),
    });

    if (response.ok) {
        await fetchLocations(); 
    }
  };

  useEffect(() => {
    fetchLocations();
  }, []);
  console.log(locatons);
  if (isLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <p>Betöltés... </p>
      </div>
    );
  }
  if (error) {
    return (
      <div>
        <p>Hiba történt az adatok lekérésekor: {error}</p>
      </div>
    );
  }

  return (
    <>
    {(locatons.length > 0) && (
            <Summary locations={locatons} />
        )}
    <div className='d-flex flex-wrap justify-content-left container mt-4'>
      {(locatons.length > 0)? locatons.map((location, index) => (
        <div key={index} className="m-3">
          <Locations 
            key={index+1}
            id = {location.id}
            name={location.name}
            location={location.location}
            havecandy={location.havecandy}
            sensitivity={location.sensitivity}
            onCandyRunOut={handleCandyRunOut}
          />
        </div>
      )) : <p>Nincsenek elérhető helyek.</p>}
    </div>
    <Footer/>
    </>
  );
}

export default App
