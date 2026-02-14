import { useEffect, useState } from "react";

const CharacterDetail = ({ character }) => {
  const [activeTab, setActiveTab] = useState("details");
  const [films, setFilms] = useState([]);
  const [starships, setStarships] = useState([]);

  const characterId = character.url.split("/").slice(-2, -1)[0];
  const imageUrl = `https://starwars-visualguide.com/assets/img/characters/${characterId}.jpg`;

  useEffect(() => {
    if (activeTab === "films") {
      Promise.all(
        character.films.map(url => fetch(url).then(res => res.json()))
      ).then(setFilms);
    }

    if (activeTab === "starships") {
      Promise.all(
        character.starships.map(url => fetch(url).then(res => res.json()))
      ).then(setStarships);
    }
  }, [activeTab, character]);

  return (
    <div className="detail">
      <img
        src={imageUrl}
        alt={character.name}
        className="character-image"
        onError={(e) => e.target.style.display = "none"}
      />

      <h2>{character.name}</h2>

      {/* Tabs */}
      <div className="tabs">
        <button className={activeTab === "details" ? "tab active" : "tab"} onClick={() => setActiveTab("details")}> Details </button>
        <button className={activeTab === "films" ? "tab active" : "tab"} onClick={() => setActiveTab("films")}>Films</button>
        <button className={activeTab === "starships" ? "tab active" : "tab"} onClick={() => setActiveTab("starships")}>Starships</button>
      </div>

      {/* Tab Content */}
      {activeTab === "details" && (
        <div>
          <p><strong>Height:</strong> {character.height}</p>
          <p><strong>Mass:</strong> {character.mass}</p>
          <p><strong>Gender:</strong> {character.gender}</p>
        </div>
      )}

      {activeTab === "films" && (
        <ol>
          {films.length === 0 ? (
            <p>No films available</p>
          ) : (
            films.map((film, index) => (
              <li key={index}>{film.title}</li> 
            ))
          )}
        </ol>
      )}

      {activeTab === "starships" && (
        <ul>
          {starships.length === 0 ? (
            <p>No starships</p>
          ) : (
            starships.map((ship, index) => (
              <li key={index}>{ship.name}</li>
            ))
          )}
        </ul>
      )}
    </div>
  );
};

export default CharacterDetail;



// const CharacterDetail = ({ character }) => {
//   return (
//     <div className="detail">
//       <h2>{character.name}</h2>
//       <p><strong>Height:</strong> {character.height}</p>
//       <p><strong>Mass:</strong> {character.mass}</p>
//       <p><strong>Gender:</strong> {character.gender}</p>
//     </div>
//   );
// };

// export default CharacterDetail;
