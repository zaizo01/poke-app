export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonBasicInfo[];
}

export interface PokemonBasicInfo {
  name: string;
  url: string;
  image?: string; 
  id?: number;
}

export interface PokemonDetail {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  types: { type: { name: string } }[];
  abilities: { ability: { name: string } }[];
  stats: { base_stat: number; stat: { name: string } }[];
  sprites: {
      front_default: string;
      back_default: string; 
      other: {
        'official-artwork': { front_default: string };
      };
  };
}

export interface Favorite {
  id: number;
  name: string;
  alias: string;
  image: string;
  createdAt: Date;
}