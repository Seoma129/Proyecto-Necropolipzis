import React from 'react';
import { Card, Row, Col } from 'react-bootstrap';

function Mutaciones() {
  const mutaciones = [
    { nombre: "Hunter", imagen: "https://via.placeholder.com/300", descripcion: "Descripción breve." },
    { nombre: "Tunner", imagen: "https://via.placeholder.com/300", descripcion: "Descripción breve." }
  ];

  return (
    <div>
      <h1>Mutaciones</h1>

      <Row xs={1} md={2} className="g-4">
        {mutaciones.map((m, idx) => (
          <Col key={idx}>
            <Card>
              <Card.Img variant="top" src={m.imagen} />
              <Card.Body>
                <Card.Title>{m.nombre}</Card.Title>
                <Card.Text>{m.descripcion}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

    </div>
  );
}

export default Mutaciones;