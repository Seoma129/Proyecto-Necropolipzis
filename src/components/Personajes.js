import React from 'react';
import { Card, Row, Col } from 'react-bootstrap';

function Personajes() {
  const personajes = [
    { nombre: "Gabriel", imagen: "https://via.placeholder.com/300", descripcion: "Descripción breve." },
    { nombre: "Alejandro", imagen: "https://via.placeholder.com/300", descripcion: "Descripción breve." },
    { nombre: "Pablo", imagen: "https://via.placeholder.com/300", descripcion: "Descripción breve." }
  ];

  return (
    <div>
      <h1>Personajes</h1>

      <Row xs={1} md={3} className="g-4">
        {personajes.map((p, idx) => (
          <Col key={idx}>
            <Card>
              <Card.Img variant="top" src={p.imagen} />
              <Card.Body>
                <Card.Title>{p.nombre}</Card.Title>
                <Card.Text>{p.descripcion}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

    </div>
  );
}

export default Personajes;