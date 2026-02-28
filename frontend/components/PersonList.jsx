import axios from 'axios';
import styles from '../styles/Home.module.css';

const API_URL = 'http://localhost:5000/api';

export default function PersonList({ persons, onPersonDeleted }) {
    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this person?')) return;

        try {
            await axios.delete(`${API_URL}/persons/${id}`);
            onPersonDeleted(id);
        } catch (err) {
            console.error('Error deleting person:', err);
            alert('Failed to delete person. Please try again.');
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleString();
    };

    if (persons.length === 0) {
        return (
            <div className={styles.listContainer}>
                <h2>Persons List (0)</h2>
                <p className={styles.noData}>No persons added yet. Add your first person above!</p>
            </div>
        );
    }

    return (
        <div className={styles.listContainer}>
            <h2>Persons List ({persons.length})</h2>
            <div className={styles.personsList}>
                {persons.map((person) => (
                    <div key={person.id} className={styles.personCard}>
                        <div className={styles.personInfo}>
                            <h3>{person.name}</h3>
                            <p><strong>📞 Phone:</strong> {person.phone}</p>
                            <p><strong>🏙️ City:</strong> {person.city}</p>
                            <small>📅 Added: {formatDate(person.created_at)}</small>
                        </div>
                        <button
                            onClick={() => handleDelete(person.id)}
                            className={styles.deleteBtn}
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}