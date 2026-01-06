export const getPokemonIdFromUrl = (url: string | number) => {
  if (typeof url === "number") return url;
 
  const cleanUrl = url.endsWith("/") ? url.slice(0, -1) : url;
  const parts = cleanUrl.split("/");
  const id = parts[parts.length - 1];
  
  return parseInt(id) || 0;
};

export const getPokemonTypeColor = (typeName: string) => {
  switch (typeName) {
    case "grass":
      return "#74CB48";
    case "poison":
      return "#A43E9E";
    case "bug":
      return "#A7B723";
    case "dark":
      return "#75574C";
    case "dragon":
      return "#7037FF";
    case "electric":
      return "#F9CF30";
    case "fairy":
      return "#E69EAC";
    case "fighting":
      return "#A43E9E";
    case "fire":
      return "#F57D31";
    case "flying":
      return "#A891EC";
    case "ghost":
      return "#70559B";
    case "normal":
      return "#AAA67F";
    case "ground":
      return "#DEC16B";
    case "ice":
      return "#9AD6DF";
    case "psychic":
      return "#FB5584";
    case "rock":
      return "#B69E31";
    case "steel":
      return "#B7B9D0";
    case "water":
      return "#6493EB";
    default:
      return "text-gray-500";
  }
};
