// Two hard-coded lookups shared by both lesson 05 examples.
// In a real app these would call a weather service.
export const getWeather = (city: string): string => `${city} today: 34F, snow flurries`;
export const getForecast = (city: string): string =>
  `${city}, next three days: 38F, 45F, and 52F, sunny`;

export const TRIP_PROMPT =
  "I'm packing for a three-day trip to Denver. What's the weather today and over the next few days?";
