import React from 'react';
import { Card, Row, Col } from 'react-bootstrap';

const StatsCards = ({ data }) => (
  <Row className="mb-4 g-4">
    <Col md={3}>
      <StatCard 
        value={data.totalOffres} 
        label="Offres publiées" 
        variation={data.variationTotal} 
        type="primary" 
      />
    </Col>
    {/* Répéter pour les autres cartes */}
  </Row>
);

const StatCard = ({ value, label, variation, type }) => {
  const colors = {
    primary: { bg: 'bg-primary', text: 'text-white' },
    success: { bg: 'bg-success', text: 'text-white' },
    warning: { bg: 'bg-warning', text: 'text-dark' },
    danger: { bg: 'bg-danger', text: 'text-white' }
  };

  return (
    <Card className={`${colors[type].bg} ${colors[type].text} shadow-sm`}>
      <Card.Body className="text-center">
        <h2 className="mb-1">{value}</h2>
        <p className="mb-2">{label}</p>
        <small>
          {variation > 0 ? '↑' : '↓'} {Math.abs(variation)}% vs période précédente
        </small>
      </Card.Body>
    </Card>
  );
};

export default StatsCards;