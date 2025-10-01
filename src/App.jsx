import React from "react";
import Card from "./components/Card";
import pokemonData from "./data";
import "./index.css";

const App = () => {
  return (
    <div className="app">
      <h1>Pokémon Cards</h1>
      <div className="cards-container">
        {pokemonData.map((pokemon) => (
          <Card
            key={pokemon.id}
            name={pokemon.name}
            type={pokemon.type}
            image={pokemon.image}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
