import { useState, useEffect } from 'react';
import axios from 'axios';
import PersonForm from '../components/PersonForm';
import PersonList from '../components/PersonList';
import styles from '../styles/Home.module.css';

const API_URL = 'http://localhost:5000/api';

export default function Home() {
    const [persons, setPersons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchPersons();
    }, []);

    const fetchPersons = async () => {
        try {
            const response = await axios.get(`${API_URL}/persons`);
            setPersons(response.data);
            setError('');
        } catch (err) {
            console.error('Error fetching persons:', err);
            setError('Failed to fetch persons. Please make sure the backend is running on port 5000.');
        } finally {
            setLoading(false);
        }
    };

    const handlePersonAdded = (newPerson) => {
        setPersons(prevPersons => [newPerson, ...prevPersons]);
    };

    const handlePersonDeleted = (deletedPersonId) => {
        setPersons(prevPersons => prevPersons.filter(person => person.id !== deletedPersonId));
    };

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>📋 Person Management System</h1>

            {error && <div className={styles.errorMessage}>{error}</div>}

            <PersonForm onPersonAdded={handlePersonAdded} />

            {loading ? (
                <div className={styles.loading}>Loading persons...</div>
            ) : (
                <PersonList
                    persons={persons}
                    onPersonDeleted={handlePersonDeleted}
                />
            )}
        </div>
    );
}