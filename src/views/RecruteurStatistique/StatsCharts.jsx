import React, { useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';

const StatsCharts = ({ evolutionData, repartitionData }) => {
  const evolutionChartRef = useRef(null);
  const repartitionChartRef = useRef(null);

  useEffect(() => {
    if (evolutionChartRef.current) {
      new Chart(evolutionChartRef.current, {
        type: 'line',
        data: {
          labels: evolutionData.months,
          datasets: [{
            label: 'Offres publiées',
            data: evolutionData.values,
            borderColor: '#3498db',
            backgroundColor: 'rgba(52, 152, 219, 0.1)',
            tension: 0.4
          }]
        }
      });
    }

    if (repartitionChartRef.current) {
      new Chart(repartitionChartRef.current, {
        type: 'doughnut',
        data: {
          labels: repartitionData.labels,
          datasets: [{
            data: repartitionData.values,
            backgroundColor: [
              '#3498db', '#2ecc71', '#f39c12', '#9b59b6'
            ]
          }]
        }
      });
    }
  }, [evolutionData, repartitionData]);

  return (
    <Row className="mb-4 g-4">
      <Col md={6}>
        <div className="bg-white p-3 rounded shadow-sm">
          <h5 className="mb-3">Évolution des offres</h5>
          <canvas ref={evolutionChartRef} height="250"></canvas>
        </div>
      </Col>
      <Col md={6}>
        <div className="bg-white p-3 rounded shadow-sm">
          <h5 className="mb-3">Répartition par type</h5>
          <canvas ref={repartitionChartRef} height="250"></canvas>
        </div>
      </Col>
    </Row>
  );
};

export default StatsCharts;