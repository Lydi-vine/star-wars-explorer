import CharacterCard from "./charCard";
import SearchBar from "./searchBar";

const CharacterList = ({
  characters,
  search,
  setSearch,
  onSelect,
  selectedId,
}) => {
  return (
    <div className="list">
      <SearchBar search={search} setSearch={setSearch} />

      <div className="grid">
        {characters.map((char) => {
          const charId = char.url.split("/").slice(-2, -1)[0];

          return (
            <CharacterCard
              key={charId}
              character={char}
              onSelect={onSelect}
              isSelected={selectedId === charId}
            />
          );
        })}
      </div>
    </div>
  );
};

export default CharacterList;
