const CharacterCard = ({ character, onSelect, isSelected }) => {
  return (
    <div
      className={`card ${isSelected ? "selected" : ""}`}
      onClick={() => onSelect(character)}
    >
      <h3>{character.name}</h3>
      <p>Birth Year: {character.birth_year}</p>
    </div>
  );
};

export default CharacterCard;
