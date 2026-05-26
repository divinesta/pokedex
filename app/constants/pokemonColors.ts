export const colorByType: Record<string, string> = {
   grass: "#C7EBD8",
   poison: "#C9D4F0",
   fire: "#F2D1B5",
   water: "#C7E3EA",
   bug: "#D8E8BD",
   normal: "#E7E0D4",
   electric: "#F5E7A6",
   ground: "#E8D3B5",
   fairy: "#F1D2E8",
};

export function getPokemonColor(type?: string) {
   return colorByType[type ?? ""] ?? "#DDEEEF";
}