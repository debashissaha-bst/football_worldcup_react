export const teams = [
  { id: 1, name: "Argentina", code: "ARG", group: "A", coach: "Lionel Scaloni", rank: 1, color: "#74acdf" },
  { id: 2, name: "Brazil", code: "BRA", group: "A", coach: "Dorival Junior", rank: 5, color: "#f7d117" },
  { id: 3, name: "Japan", code: "JPN", group: "A", coach: "Hajime Moriyasu", rank: 17, color: "#e60012" },
  { id: 4, name: "Canada", code: "CAN", group: "A", coach: "Jesse Marsch", rank: 48, color: "#d80621" },

  { id: 5, name: "France", code: "FRA", group: "B", coach: "Didier Deschamps", rank: 2, color: "#0055a4" },
  { id: 6, name: "Germany", code: "GER", group: "B", coach: "Julian Nagelsmann", rank: 16, color: "#111111" },
  { id: 7, name: "Morocco", code: "MAR", group: "B", coach: "Walid Regragui", rank: 12, color: "#c1272d" },
  { id: 8, name: "Norway", code: "NOR", group: "B", coach: "Stale Solbakken", rank: 44, color: "#ba0c2f" },

  { id: 9, name: "England", code: "ENG", group: "C", coach: "Thomas Tuchel", rank: 4, color: "#ffffff" },
  { id: 10, name: "Spain", code: "ESP", group: "C", coach: "Luis de la Fuente", rank: 3, color: "#aa151b" },
  { id: 11, name: "Portugal", code: "POR", group: "C", coach: "Roberto Martinez", rank: 6, color: "#006600" },
  { id: 12, name: "Ghana", code: "GHA", group: "C", coach: "Otto Addo", rank: 68, color: "#fcd116" },

  { id: 13, name: "Netherlands", code: "NED", group: "D", coach: "Ronald Koeman", rank: 7, color: "#ff6600" },
  { id: 14, name: "Belgium", code: "BEL", group: "D", coach: "Domenico Tedesco", rank: 8, color: "#ed2939" },
  { id: 15, name: "United States", code: "USA", group: "D", coach: "Mauricio Pochettino", rank: 11, color: "#3c3b6e" },
  { id: 16, name: "Mexico", code: "MEX", group: "D", coach: "Javier Aguirre", rank: 15, color: "#006847" },
];

export const players = [
  { id: 1, name: "Lionel Messi", teamId: 1, position: "Forward", number: 10, goals: 4, assists: 3, rating: 9.1 },
  { id: 2, name: "Julian Alvarez", teamId: 1, position: "Forward", number: 9, goals: 2, assists: 1, rating: 8.0 },
  { id: 3, name: "Neymar Jr", teamId: 2, position: "Forward", number: 10, goals: 3, assists: 2, rating: 8.5 },
  { id: 4, name: "Vinicius Jr", teamId: 2, position: "Forward", number: 7, goals: 2, assists: 3, rating: 8.4 },
  { id: 5, name: "Takumi Minamino", teamId: 3, position: "Midfielder", number: 8, goals: 1, assists: 2, rating: 7.5 },
  { id: 6, name: "Jonathan David", teamId: 4, position: "Forward", number: 20, goals: 2, assists: 1, rating: 7.8 },

  { id: 7, name: "Kylian Mbappe", teamId: 5, position: "Forward", number: 10, goals: 5, assists: 2, rating: 9.3 },
  { id: 8, name: "Antoine Griezmann", teamId: 5, position: "Midfielder", number: 7, goals: 1, assists: 4, rating: 8.6 },
  { id: 9, name: "Jamal Musiala", teamId: 6, position: "Midfielder", number: 10, goals: 2, assists: 2, rating: 8.1 },
  { id: 10, name: "Achraf Hakimi", teamId: 7, position: "Defender", number: 2, goals: 1, assists: 2, rating: 7.9 },
  { id: 11, name: "Erling Haaland", teamId: 8, position: "Forward", number: 9, goals: 4, assists: 0, rating: 8.8 },

  { id: 12, name: "Harry Kane", teamId: 9, position: "Forward", number: 9, goals: 3, assists: 1, rating: 8.3 },
  { id: 13, name: "Jude Bellingham", teamId: 9, position: "Midfielder", number: 10, goals: 2, assists: 3, rating: 8.7 },
  { id: 14, name: "Pedri", teamId: 10, position: "Midfielder", number: 8, goals: 1, assists: 3, rating: 8.0 },
  { id: 15, name: "Cristiano Ronaldo", teamId: 11, position: "Forward", number: 7, goals: 3, assists: 0, rating: 8.2 },
  { id: 16, name: "Mohammed Kudus", teamId: 12, position: "Midfielder", number: 20, goals: 2, assists: 1, rating: 7.8 },

  { id: 17, name: "Memphis Depay", teamId: 13, position: "Forward", number: 10, goals: 2, assists: 1, rating: 7.9 },
  { id: 18, name: "Kevin De Bruyne", teamId: 14, position: "Midfielder", number: 7, goals: 1, assists: 5, rating: 8.9 },
  { id: 19, name: "Christian Pulisic", teamId: 15, position: "Forward", number: 10, goals: 3, assists: 1, rating: 8.1 },
  { id: 20, name: "Santiago Gimenez", teamId: 16, position: "Forward", number: 11, goals: 2, assists: 0, rating: 7.6 },
];

export const matches = [
  { id: 1, date: "2026-06-11", time: "20:00", stage: "Group Stage", group: "A", homeId: 1, awayId: 4, homeScore: 3, awayScore: 1, venue: "Mexico City Stadium", status: "Finished" },
  { id: 2, date: "2026-06-12", time: "18:00", stage: "Group Stage", group: "A", homeId: 2, awayId: 3, homeScore: 2, awayScore: 2, venue: "Dallas Stadium", status: "Finished" },
  { id: 3, date: "2026-06-16", time: "19:00", stage: "Group Stage", group: "A", homeId: 1, awayId: 3, homeScore: 2, awayScore: 0, venue: "New York Stadium", status: "Finished" },
  { id: 4, date: "2026-06-17", time: "21:00", stage: "Group Stage", group: "A", homeId: 2, awayId: 4, homeScore: 3, awayScore: 0, venue: "Los Angeles Stadium", status: "Finished" },
  { id: 5, date: "2026-06-22", time: "20:00", stage: "Group Stage", group: "A", homeId: 1, awayId: 2, homeScore: 1, awayScore: 1, venue: "Miami Stadium", status: "Finished" },
  { id: 6, date: "2026-06-22", time: "20:00", stage: "Group Stage", group: "A", homeId: 3, awayId: 4, homeScore: 2, awayScore: 1, venue: "Seattle Stadium", status: "Finished" },

  { id: 7, date: "2026-06-13", time: "17:00", stage: "Group Stage", group: "B", homeId: 5, awayId: 8, homeScore: 3, awayScore: 2, venue: "Atlanta Stadium", status: "Finished" },
  { id: 8, date: "2026-06-14", time: "20:00", stage: "Group Stage", group: "B", homeId: 6, awayId: 7, homeScore: 1, awayScore: 1, venue: "Boston Stadium", status: "Finished" },
  { id: 9, date: "2026-06-18", time: "19:00", stage: "Group Stage", group: "B", homeId: 5, awayId: 7, homeScore: 2, awayScore: 0, venue: "Philadelphia Stadium", status: "Finished" },
  { id: 10, date: "2026-06-19", time: "20:00", stage: "Group Stage", group: "B", homeId: 6, awayId: 8, homeScore: 2, awayScore: 3, venue: "Houston Stadium", status: "Finished" },
  { id: 11, date: "2026-06-24", time: "21:00", stage: "Group Stage", group: "B", homeId: 5, awayId: 6, homeScore: 1, awayScore: 0, venue: "Kansas City Stadium", status: "Finished" },
  { id: 12, date: "2026-06-24", time: "21:00", stage: "Group Stage", group: "B", homeId: 7, awayId: 8, homeScore: 2, awayScore: 2, venue: "Vancouver Stadium", status: "Finished" },

  { id: 13, date: "2026-06-15", time: "18:00", stage: "Group Stage", group: "C", homeId: 9, awayId: 12, homeScore: 2, awayScore: 1, venue: "Toronto Stadium", status: "Finished" },
  { id: 14, date: "2026-06-15", time: "21:00", stage: "Group Stage", group: "C", homeId: 10, awayId: 11, homeScore: 1, awayScore: 1, venue: "San Francisco Stadium", status: "Finished" },
  { id: 15, date: "2026-06-20", time: "20:00", stage: "Group Stage", group: "C", homeId: 9, awayId: 10, homeScore: 2, awayScore: 2, venue: "New York Stadium", status: "Finished" },
  { id: 16, date: "2026-06-20", time: "22:00", stage: "Group Stage", group: "C", homeId: 11, awayId: 12, homeScore: 3, awayScore: 1, venue: "Las Vegas Stadium", status: "Finished" },
  { id: 17, date: "2026-06-26", time: "20:00", stage: "Group Stage", group: "C", homeId: 9, awayId: 11, homeScore: 1, awayScore: 2, venue: "Dallas Stadium", status: "Finished" },
  { id: 18, date: "2026-06-26", time: "20:00", stage: "Group Stage", group: "C", homeId: 10, awayId: 12, homeScore: 3, awayScore: 0, venue: "Miami Stadium", status: "Finished" },

  { id: 19, date: "2026-06-16", time: "17:00", stage: "Group Stage", group: "D", homeId: 13, awayId: 16, homeScore: 2, awayScore: 0, venue: "Chicago Stadium", status: "Finished" },
  { id: 20, date: "2026-06-16", time: "21:00", stage: "Group Stage", group: "D", homeId: 14, awayId: 15, homeScore: 2, awayScore: 2, venue: "Los Angeles Stadium", status: "Finished" },
  { id: 21, date: "2026-06-21", time: "18:00", stage: "Group Stage", group: "D", homeId: 13, awayId: 15, homeScore: 1, awayScore: 1, venue: "Seattle Stadium", status: "Finished" },
  { id: 22, date: "2026-06-21", time: "20:00", stage: "Group Stage", group: "D", homeId: 14, awayId: 16, homeScore: 3, awayScore: 1, venue: "Atlanta Stadium", status: "Finished" },
  { id: 23, date: "2026-06-27", time: "19:00", stage: "Group Stage", group: "D", homeId: 13, awayId: 14, homeScore: 0, awayScore: 1, venue: "Boston Stadium", status: "Finished" },
  { id: 24, date: "2026-06-27", time: "19:00", stage: "Group Stage", group: "D", homeId: 15, awayId: 16, homeScore: 2, awayScore: 0, venue: "Houston Stadium", status: "Finished" },

  { id: 25, date: "2026-07-01", time: "18:00", stage: "Round of 16", homeId: 1, awayId: 8, homeScore: 2, awayScore: 1, venue: "New York Stadium", status: "Finished" },
  { id: 26, date: "2026-07-02", time: "20:00", stage: "Round of 16", homeId: 5, awayId: 13, homeScore: 3, awayScore: 0, venue: "Dallas Stadium", status: "Finished" },
  { id: 27, date: "2026-07-03", time: "19:00", stage: "Quarter Final", homeId: 11, awayId: 14, homeScore: null, awayScore: null, venue: "Los Angeles Stadium", status: "Upcoming" },
  { id: 28, date: "2026-07-04", time: "21:00", stage: "Quarter Final", homeId: 1, awayId: 5, homeScore: null, awayScore: null, venue: "Miami Stadium", status: "Upcoming" },
];

export const venues = [
  { name: "New York Stadium", city: "New York", capacity: 82500 },
  { name: "Dallas Stadium", city: "Dallas", capacity: 80000 },
  { name: "Los Angeles Stadium", city: "Los Angeles", capacity: 70240 },
  { name: "Miami Stadium", city: "Miami", capacity: 65300 },
  { name: "Seattle Stadium", city: "Seattle", capacity: 68740 },
  { name: "Atlanta Stadium", city: "Atlanta", capacity: 71000 },
];
