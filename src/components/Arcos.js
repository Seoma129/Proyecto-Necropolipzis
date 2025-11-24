import React from 'react';
import { Card, Row, Col } from 'react-bootstrap';

function Arcos() {
  const arcos = [
    { titulo: "Impala", imagen: "https://via.placeholder.com/300", descripcion: "Breve descripción del arco 1." },
    { titulo: "City Tales (cabe aclarar que falta mucho contenido, pero chambeo profe, así que lastimoamente no podré agregarlo por falta de tiempo :(, pero el sitio funciona bien)", imagen: "https://via.placeholder.com/300", descripcion: "Breve descripción del arco 2." }
  ];

  return (
    <div>
      <h1>Arcos</h1>

      <Row xs={1} md={2} className="g-4">
        {arcos.map((a, idx) => (
          <Col key={idx}>
            <Card>
              <Card.Img variant="top" src={a.imagen} />
              <Card.Body>
                <Card.Title>{a.titulo}</Card.Title>
                <Card.Text>{a.descripcion}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default Arcos;