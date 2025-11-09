import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';

function CompteList() {
    // Déclaration d'un état pour stocker les comptes
    const [comptes, setComptes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Utilisation de useEffect pour effectuer un appel à l'API dès le chargement
    useEffect(() => {
        axios.get(`${API_BASE_URL}/comptes`)
            .then(response => {
                setComptes(response.data); // Mise à jour de l'état avec les données récupérées
                setLoading(false);
            })
            .catch(error => {
                console.error(error);
                setError(error.message);
                setLoading(false);
            }); // Gestion des erreurs
    }, []); // Le tableau vide indique que l'effet s'exécute uniquement au montage du composant

    if (loading) {
        return <div className="container mt-4"><p>Chargement des comptes...</p></div>;
    }

    if (error) {
        return <div className="container mt-4"><div className="alert alert-danger">Erreur: {error}</div></div>;
    }

    return (
        <div className="container mt-4">
            <h2>Liste des Comptes</h2>
            {comptes.length === 0 ? (
                <p>Aucun compte trouvé.</p>
            ) : (
                <table className="table table-bordered">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Solde</th>
                            <th>Date de Création</th>
                            <th>Type</th>
                        </tr>
                    </thead>
                    <tbody>
                        {comptes.map(compte => (
                            <tr key={compte.id}>
                                <td>{compte.id}</td>
                                <td>{compte.solde}</td>
                                <td>{compte.dateCreation}</td>
                                <td>{compte.type}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default CompteList;
