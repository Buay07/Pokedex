export interface Pokemon {
  id: number;
  name: string;
  species: Species;
  height: number;
  weight: number;
  abilities: Ability[];
  types: Type[];
  stats: Stat[];
  moves: Move[];
  sprites: Sprites;
}

export interface Species {
  name: string;
  url: string | number;
}

export interface Ability {
  ability: AbilityDetail;
  is_hidden: boolean;
}

export interface AbilityDetail {
  name: string;
  url: string;
}

export interface Type {
  slot: number;
  type: TypeDetail;
}

export interface TypeDetail {
  name: string;
  url: string;
}

export interface Stat {
  base_stat: number;
  effort: number;
  stat: StatDetail;
}

export interface StatDetail {
  name: string;
  url: string;
}

export interface Move {
  move: MoveDetail;
  version_group_details: VersionGroupDetail[];
}

export interface MoveDetail {
  name: string;
  url: string;
}

export interface VersionGroupDetail {
  level_learned_at: number;
  move_learn_method: MoveLearnMethod;
  version_group: VersionGroup;
}

export interface MoveLearnMethod {
  name: string;
  url: string;
}

export interface VersionGroup {
  name: string;
  url: string;
}

export interface Sprites {
  front_default: string;
  back_default: string;
  front_shiny: string;
  back_shiny: string;
  other?: {
    home: {
      front_default: string;
      front_shiny: string;
    };
  };
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: { name: string; url: string }[];
}
