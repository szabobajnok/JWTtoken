import { useState } from 'react';
import './App.css';

function App() {
  const [uName, setUName] = useState('');
  const [pass, setPass] = useState('');
  const [token, setToken] = useState('');
  const [protectedData, setProtectedData] = useState(null);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await fetch('https://simpletokengenerator.onrender.com/api/Users/Login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ uName, pass }),
      });

      if (!response.ok) {
        throw new Error('Hibás felhasználónév vagy jelszó!');
      }

      const data = await response.json();
      setToken(data.token);
      console.log('Sikeres bejelentkezés, token:', data.token);
    } catch (err) {
      setError(err.message);
    }
  };

  const fetchProtectedData = async () => {
    setError('');
    try {
      const response = await fetch('https://simpletokengenerator.onrender.com/api/Users', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error('Hiba a védett végpont elérésekor!');
      }

      const data = await response.json();
      setProtectedData(data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="App">
      <h1>JWT Login Feladat</h1>
      
      {!token ? (
        <form onSubmit={handleLogin} className="login-form">
          <h2>Bejelentkezés</h2>
          <div>
            <label>Felhasználónév (pl. zoli01):</label>
            <input 
              type="text" 
              value={uName} 
              onChange={(e) => setUName(e.target.value)} 
            />
          </div>
          <div>
            <label>Jelszó (pl. Alma123@):</label>
            <input 
              type="password" 
              value={pass} 
              onChange={(e) => setPass(e.target.value)} 
            />
          </div>
          <button type="submit">Belépés</button>
        </form>
      ) : (
        <div className="protected-section">
          <h2>Sikeresen bejelentkezve!</h2>
          <p>Megvan a tokenünk, most már lehívhatjuk a védett adatokat.</p>
          <button onClick={fetchProtectedData}>Védett adatok lekérdezése</button>
        </div>
      )}

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {protectedData && (
        <div className="data-result">
          <h3>Lekérdezett adatok:</h3>
          <pre>{JSON.stringify(protectedData, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default App;
