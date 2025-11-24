import React from 'react';
import "../styles/home.css";
import imagen1 from "../styles/imagen1.png";

function Home() {
  return (
    <div>
      <h1>Wiki DSZ Necropolipzis</h1>
      <div>
      <img src={imagen1} alt="Mi imagen" />
      </div>
      <p>
        
        Esta es la versión simplificada del mundo DSZ.  
        Aquí podrás explorar información general, personajes, arcos e incluso mutaciones de hunters y tunners.
      </p>

      <section className="home-section">
        <h2>Lore General</h2>
        <p>Nos ubicamos alrededor del año 2012, en CDMX. El mundo empieza a sufrir una pandemia que
            mató al 40% de la población mundial, y los medios no se hicieron esperar, publicando
            numerosos videos de personas de pálido semblante abarrotando hospitales, clínicas y consultorios, 
            e incluso de muertos alzándose nuevamente para devorar a los vivos, lo que en pocas palabras, 
            significa el fin de una era. 
            Era sabido que el mundo dejaría de ser el mismo, y debido a eso era importante dejar testimonio 
            para que futuras generaciones lo leyeran, y supieran lo que alguna vez fue el mundo, y el cómo 
            este fue decayendo a niveles catastróficos. La historia gira en torno a Gabriel, 
            un estudiante de bachillerato de 18 años que, motivado por esta idea, empezó a escribir todos 
            los acontecimientos que le sucedieran en un diario, en el que retrataría su inmersión, transformación, 
            pecados, sufrimiento, y SÚPERvivencia, en un mundo postapocalíptico con una INFINIDAD de misterios que
            jamás se imaginó, serían reales, y estaría presenciándolos en primera fila. Esta audioserie, próxima a 
            ser libro, cuenta con numerosos arcos y narrativa de primer nivel, con una premisa REALMENTE DELEITANTE 
            para los fans del género zombi, con cada elemento imaginable llevado a su máximo potencial, como el 
            origen y el manejo del génesis a través de la historia, personajes secundarios, descripción impecable 
            de acciones, escenas de batalla frenéticas, mucha acción y sangre, momentos emocionales y de VERDADERA 
            tensión, muchas pero muchas balas y explosiones y una hermosa ambientación sonora y musical. Sin dudas, 
            la obra idónea para los fans del género zombi hecha realidad. </p>
      </section>

      <section className="home-section">
        <h2>Mundo / Ambientación</h2>
        <p>El mundo de Necropolipzis es megadiverso, tanto que en sus más de 12 años de publicación no se ha 
            abarcado ni el 10% de la historia, según palabras del propio autor Jhon Ridley. La historia se 
            va desarrollando en diversos lugares según va avanzando, cada uno siendo descrito con mucho lujo de 
            detalle, pero en general, la ambientación es de las mejores cosas de la obra, pues el autor da una 
            descripción muy completa de cada entorno. Tenemos una diversa variedad de entornos, y la 
            ambientación va cambiando drásticamente según las acciones que se realicen en tal entorno, pero 
            casi siempre se mantiene un esquema de tensión alta, peligro, cierto grado de miedo a lo desconocido 
            y desconfianza, debido a que, dicho por el propio protagonista, en todo momento hay peligro de ser 
            acechado por muertos, que estos escuchen cualquier ruido que emitas, ya sea tus pasos que retumban 
            enormemente en alguna ciudad infestada, o que escuchen tus gritos de terror por presenciar horrores 
            para los que casi nadie está listo, o tus quejidos de dolor consecuencia de alguna mala situación 
            de la que hayas resultado muy herido, es decir que tienes que reprimir cualquier ruido que te pueda 
            exponer, porque de no hacerlo podrías ser devorado vivo, o si no es por muertos, es por vivos que 
            buscan matarte para saquearte las poquísimas y pobres cosas que puedas traer encima. En pocas 
            palabras, el entorno es IDEAL para un apocalipsis zombi, y no se aligera producto de un 
            mal aprovechamiento de elementos como los propios zombis, cosa que llega a suceder en referentes como 
            The Walking Dead, donde los zombis pasan de ser potenciales amenazas a ser simples masas de carne andante 
            en alta descomposición, incapaces de dar batalla al humano promedio por su deteriorado físico; en 
            Necropolipzis es todo lo contrario, pues está implícito que hay distintas variedades de zombis, y estos 
            van evolucionando y adaptándose al entorno, haciéndose más inteligentes, duros, veloces y difíciles de 
            matar, cosas que suenan jodidamente complicadas para un simple humano que se encuentre en medio de todo 
            ese caos, pero, ¿será que en la cajita del génesis hay sorpresas para algunos humanos afortunados? Y no 
            solo eso, quizás haya otro sistema de poder interesante que esté disponible para aquellos valientes que, 
            con mucho valor, varios tornillos faltantes en su cerebro y un poco de buena o muy mala suerte, estén 
            dispuestos a pagar el precio. 
        </p>
      </section>

      <section className="home-section">
        <h2>⚔ Facciones / Organizaciones</h2>
        <p>Muy útil si tu historia contiene grupos, clanes o bandos relevantes.</p>
      </section>
    </div>
  );
}

export default Home;