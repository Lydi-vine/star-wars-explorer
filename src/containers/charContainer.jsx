import { useEffect, useRef, useState } from "react";
import CharacterList from "../components/charList";
import CharacterDetail from "../components/charDetail";

const CharactersContainer = () => {
  const [characters, setCharacters] = useState([]);
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [selectedCharacterId, setSelectedCharacterId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const detailRef = useRef(null); // 👈 NEW

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        const response = await fetch("https://swapi.dev/api/people/");
        const data = await response.json();
        setCharacters(data.results);
      } catch {
        setError("Failed to load characters");
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, []);

  const filteredCharacters = characters.filter((character) =>
    character.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelectCharacter = (character) => {
    const id = character.url.split("/").slice(-2, -1)[0];
    setSelectedCharacter(character);
    setSelectedCharacterId(id);
  };

  // 👇 AUTO-SCROLL ON SMALL SCREENS
  useEffect(() => {
    if (!selectedCharacter) return;

    const isSmallScreen = window.innerWidth <= 768;

    if (isSmallScreen && detailRef.current) {
      detailRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [selectedCharacter]);

  if (loading) return <p style={{ textAlign: "center" }}>Loading characters...</p>;
  if (error) return <p style={{ textAlign: "center" }}>{error}</p>;

  return (
    <div className="container">
      <CharacterList
        characters={filteredCharacters}
        search={search}
        setSearch={setSearch}
        onSelect={handleSelectCharacter}
        selectedId={selectedCharacterId}
      />

      <div ref={detailRef}>
        {selectedCharacter ? (
          <CharacterDetail character={selectedCharacter} />
        ) : (
          <div className="detail">
            <p style={{ opacity: 0.7 }}>
              Select a character to view details
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CharactersContainer;



// import { useEffect, useState } from "react";
// import CharacterList from "../components/charList";
// import CharacterDetail from "../components/charDetail";

// const CharactersContainer = () => {
//   const [characters, setCharacters] = useState([]);
//   const [selectedCharacter, setSelectedCharacter] = useState(null);
//   const [selectedCharacterId, setSelectedCharacterId] = useState(null);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchCharacters = async () => {
//       try {
//         const response = await fetch("https://swapi.dev/api/people/");
//         const data = await response.json();
//         setCharacters(data.results);
//       } catch (err) {
//         setError("Failed to load characters");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCharacters();
//   }, []);

//   const filteredCharacters = characters.filter((character) =>
//     character.name.toLowerCase().includes(search.toLowerCase())
//   );

//   // ✅ IMPORTANT: stable selection handler
//   const handleSelectCharacter = (character) => {
//     const id = character.url.split("/").slice(-2, -1)[0];
//     setSelectedCharacter(character);
//     setSelectedCharacterId(id);
//   };

//   if (loading) {
//     return <p style={{ textAlign: "center" }}>Loading characters...</p>;
//   }

//   if (error) {
//     return <p style={{ textAlign: "center" }}>{error}</p>;
//   }

//   return (
//     <div className="container">
//       <CharacterList
//         characters={filteredCharacters}
//         search={search}
//         setSearch={setSearch}
//         onSelect={handleSelectCharacter}  
//         selectedId={selectedCharacterId}  
//       />

//       {selectedCharacter ? (
//         <CharacterDetail character={selectedCharacter} />
//       ) : (
//         <div className="detail">
//           <p style={{ opacity: 0.7 }}>
//             Select a character to view details
//           </p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default CharactersContainer;
