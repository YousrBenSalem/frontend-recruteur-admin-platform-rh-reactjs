import React, { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import StatsCards from './StatsCards';
import StatsCharts from './StatsCharts';
import StatsTable from './StatsTable';
import api from '../../services/api';

const StatsRecruteur = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    periode: '30j',
    typeContrat: 'all',
    statut: 'all'
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/recruteur/stats', { params: filters });
        setStats(response.data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [filters]);

  if (loading) return <div className="text-center my-5">Chargement...</div>;
  if (!stats) return <div className="text-center my-5">Aucune donnée disponible</div>;

  return (
    <Container fluid className="py-4">
      <h2 className="mb-4">Statistiques des Offres</h2>
      
      {/* Filtres */}
      <FilterControls filters={filters} setFilters={setFilters} />
      
      {/* Cartes Statistiques */}
      <StatsCards data={stats.summary} />
      
      {/* Graphiques */}
      <StatsCharts 
        evolutionData={stats.evolution} 
        repartitionData={stats.repartition} 
      />
      
      {/* Tableau détaillé */}
      <StatsTable offers={stats.offers} />
    </Container>
  );
};

const FilterControls = ({ filters, setFilters }) => (
  <Row className="mb-4 g-3">
    <Col md={3}>
      <select 
        className="form-select"
        value={filters.periode}
        onChange={(e) => setFilters({...filters, periode: e.target.value})}
      >
        <option value="30j">30 derniers jours</option>
        <option value="3m">3 derniers mois</option>
        <option value="6m">6 derniers mois</option>
        <option value="12m">12 derniers mois</option>
      </select>
    </Col>
    {/* Ajouter les autres filtres de la même manière */}
  </Row>
);

export default StatsRecruteur;