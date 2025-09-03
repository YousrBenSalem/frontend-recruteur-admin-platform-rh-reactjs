import React from 'react';
import { Table, Badge } from 'react-bootstrap';

const StatsTable = ({ offers }) => (
  <div className="bg-white p-3 rounded shadow-sm">
    <div className="d-flex justify-content-between mb-3">
      <h5>Détails par offre</h5>
      <button className="btn btn-sm btn-outline-primary">
        Exporter en CSV
      </button>
    </div>
    
    <Table striped hover responsive>
      <thead>
        <tr>
          <th>Référence</th>
          <th>Intitulé</th>
          <th>Statut</th>
          <th>Candidatures</th>
          <th>Taux conversion</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {offers.map(offer => (
          <tr key={offer.id}>
            <td>{offer.reference}</td>
            <td>{offer.title}</td>
            <td>
              <Badge bg={offer.status === 'active' ? 'success' : 'secondary'}>
                {offer.status === 'active' ? 'Active' : 'Clôturée'}
              </Badge>
            </td>
            <td>{offer.applications}</td>
            <td>{offer.conversionRate}%</td>
            <td>
              <button className="btn btn-sm btn-outline-primary">
                Détails
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  </div>
);

export default StatsTable;