export type TOsm = 'node' | 'way' | 'relation';
export type TNominatimCategory = 'leisure' | 'boundary';

export type TNominatimEntity = {
  place_id: number;
  licence: string;
  osm_type: TOsm;
  osm_id: number;
  lat: string;
  lon: string;
  type: TNominatimCategory;
  place_rank: number;
  importance: number;
  category: TNominatimCategory;
  name: string;
  display_name: string;
}
