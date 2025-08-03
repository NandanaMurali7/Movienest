import React from "react";
import "./Gallery.css";
import { Card } from "antd";

function Gallery() {
  return (
    <div className="main-container">
      <h1>OUR MOVIES</h1>
      <div className="container">
        <div>
          <Card
            hoverable
            style={{
              width: 240,
            }}
            cover={
              <img
                alt="example"
                src="https://cdn.shopify.com/s/files/1/0057/3728/3618/files/darkknight.building.24x36_20e90057-f673-4cc3-9ce7-7b0d3eeb7d83_500x749.jpg?v=1707491191"
                style={{ width: "240px" }}
              />
            }
          >
            <div className="btn">
              <button>Watch Now</button>
              <button>Download</button>
            </div>
          </Card>
        </div>
        <div className="para">
          <h2>The Dark Knight </h2>
          <p>
            The Dark Knight (2008), directed by Christopher Nolan, presents a
            complex, gripping exploration of morality, chaos, and justice. The
            film's theme revolves around the struggle between order and anarchy,
            represented by Batman and the Joker, respectively. The Joker's goal
            is to demonstrate that everyone has the capacity for chaos,
            challenging Gotham's notion of order. The movie delves into moral
            ambiguity, showing how difficult choices force characters like
            Batman and Harvey Dent to confront their values and personal limits.
            Batman's sacrifices, particularly the decision to take the fall for
            Harvey Dent’s crimes, highlight the theme of selflessness for the
            greater good. Ultimately, The Dark Knight is more than just a
            superhero film; it is a philosophical exploration of justice, the
            nature of heroism, and the complexities of human nature in a flawed
            world.{" "}
          </p>
        </div>
      </div>

      <div className="container">
        <div>
          <Card
            hoverable
            style={{
              width: 240,
            }}
            cover={
              <img
                alt="example"
                src="https://cdn.shopify.com/s/files/1/0057/3728/3618/files/jurassicpark.mpw_500x749.jpg?v=1713805481"
                style={{ width: "240px" }}
              />
            }
          >
            <div className="btn">
              <button>Watch Now</button>
              <button>Download</button>
            </div>
          </Card>
        </div>
        <div className="para">
          <h2>Jurassic Park</h2>
          <p>
            Jurassic Park (1993), directed by Steven Spielberg, centers around
            the dangers of tampering with nature and humanity's hubris in trying
            to control it. The film explores the ethical implications of genetic
            engineering, specifically cloning extinct species, and the
            unforeseen consequences that arise when humans try to play God. The
            film centers on the creation of a dinosaur theme park, where
            scientists, led by Dr. John Hammond, have resurrected extinct
            species using DNA technology. The park’s catastrophic failure serves
            as a cautionary tale about humanity’s attempt to control nature,
            revealing the dangers of tampering with forces beyond our
            comprehension. As the dinosaurs escape and wreak havoc, the
            characters grapple with the consequences of their actions,
            illustrating that nature cannot be contained or tamed.{" "}
          </p>
        </div>
      </div>

      <div className="container">
        <div>
          <Card
            hoverable
            style={{
              width: 240,
            }}
            cover={
              <img
                alt="example"
                src="https://cdn.shopify.com/s/files/1/0057/3728/3618/files/interstellar-139399_500x749.jpg?v=1708527823"
                style={{ width: "240px" }}
              />
            }
          >
            <div className="btn">
              <button>Watch Now</button>
              <button>Download</button>
            </div>
          </Card>
        </div>
        <div className="para">
          <h2>Interstellar </h2>
          <p>
            Interstellar (2014), directed by Christopher Nolan, explores the
            boundless human quest for survival, love, and discovery in the face
            of cosmic and existential challenges. At its core, the film grapples
            with the tension between humanity’s reliance on science and
            technology and the profound mysteries of the universe. The story
            unfolds in a future where Earth is dying due to environmental
            collapse, and humanity's hope lies in finding a new habitable
            planet.The film delves into the complexities of time and space,
            particularly through the concept of relativity, where time dilates
            differently depending on gravity. Love also plays a central role,
            portrayed as a transcendent force that guides and connects people
            across time and space. Interstellar raises questions about
            sacrifice, the survival of the human race, and the uncharted
            boundaries of human knowledge, while also emphasizing the importance
            of hope, connection, and perseverance in the face of an uncertain
            future. Its stunning visual effects and thought-provoking narrative
            make it both a deeply emotional and intellectually stimulating
            exploration of the human condition.{" "}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Gallery;
