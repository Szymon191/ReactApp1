import { useState, useEffect } from 'react';
import './App.css';

function App() {
    const [formData, setFormData] = useState({
        fullName: "",
        mobile: "",
        email: "",
        age: 0,
        address: ""
    });

    const [candidates, setCandidates] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    // Pobieranie kandydatów
    const fetchCandidates = async () => {
        setIsLoading(true);
        try {
            const response = await fetch("http://localhost:5282/api/dcandidate");
            if (!response.ok) throw new Error('Problem z pobraniem danych');
            const data = await response.json();
            setCandidates(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    // Dodawanie nowego kandydata
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch("http://localhost:5282/api/dcandidate", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.title || 'B³¹d podczas zapisywania');
            }

            const result = await response.json();
            console.log("Dodano kandydata:", result);

            // Odœwie¿ listê po dodaniu
            await fetchCandidates();

            // Reset formularza
            setFormData({
                fullName: "",
                mobile: "",
                email: "",
                age: 0,
                address: ""
            });

        } catch (error) {
            console.error("B³¹d:", error);
            alert(error.message);
        }
    };

    // Efekt do pierwszego za³adowania danych
    useEffect(() => {
        fetchCandidates();
    }, []);

    return (
        <div className="app-container">
            <h1>System Kandydatów</h1>

            {/* Formularz dodawania */}
            <form onSubmit={handleSubmit} className="candidate-form">
                <h2>Dodaj nowego kandydata</h2>
                <input type="text" placeholder="Imiê i nazwisko" value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} required />

                <input type="text" placeholder="Telefon" value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })} required />

                <input type="email" placeholder="Email" value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />

                <input type="number" placeholder="Wiek" value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 0 })} min="18" required />

                <input type="text" placeholder="Adres" value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })} required />

                <button type="submit">Zapisz kandydata</button>
            </form>

            {/* Lista kandydatów */}
            <div className="candidates-list">
                <h2>Lista kandydatów</h2>

                <button onClick={fetchCandidates} disabled={isLoading}>
                    {isLoading ? '£adowanie...' : 'Odœwie¿ listê'}
                </button>

                {error && <p className="error">B³¹d: {error}</p>}

                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Imiê i nazwisko</th>
                            <th>Email</th>
                            <th>Wiek</th>
                            <th>Akcje</th>
                        </tr>
                    </thead>
                    <tbody>
                        {candidates.length > 0 ? (
                            candidates.map(candidate => (
                                <tr key={candidate.id}>
                                    <td>{candidate.id}</td>
                                    <td>{candidate.fullName}</td>
                                    <td>{candidate.email}</td>
                                    <td>{candidate.age}</td>
                                    <td>
                                        <button onClick={() => {/* Tutaj mo¿esz dodaæ edycjê */ }}>
                                            Edytuj
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5">
                                    {isLoading ? '£adowanie...' : 'Brak kandydatów'}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default App;