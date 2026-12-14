// Dancing With the Odds' "Pick of the Day" page. Update `date` to today
// whenever you refresh the picks below, then add each host's pick(s) to
// their array. Each pick can be:
//   { league: "MLB", game: "Team A @ Team B", selection: "Team A -3.5", odds: "-110", note: "Optional extra context", result: "win" }
// `league` should always be set (e.g. "MLB", "NFL", "NCAAF") so readers
// can't mistake a matchup for the wrong sport, since some team city names
// overlap across leagues (e.g. Baltimore/Tampa Bay could read as MLB or
// NFL). `note` and `result` are optional. `result` can be "win" or "loss"
// to show a checkmark/X once a pick is graded; leave it off while still
// pending. Leave a host's array as [] if they haven't submitted a pick
// yet, the page will show a "no pick yet" placeholder for them.
//
// `records` tracks each host's Daily Picks win-loss record BROKEN OUT BY
// LEAGUE, keyed the same way as each pick's `league` (e.g. "MLB", "NFL",
// "NCAAF"). Update the matching league's wins/losses as picks are graded.
// The page adds these up itself to show each host's overall record, so
// there's only one number to update, not two. Leave a league out of a
// host's record entirely until they have a graded pick in it.

export const pickOfTheDay = {
  date: "2026-12-12",
  picks: {
    Dennis: [
      { league: "NCAAF", game: "Navy @ Army", selection: "Navy -2.5", odds: "-118", result: "loss" },
      { league: "NHL", game: "New Jersey @ Boston", selection: "OVER 6", odds: "-105", result: "win" },
    ],
    Shaun: [],
    Aaron: [],
  },
  records: {
    Dennis: { MLB: { wins: 38, losses: 29 }, NFL: { wins: 26, losses: 18 }, NCAAF: { wins: 21, losses: 23 }, NHL: { wins: 8, losses: 11 }, NBA: { wins: 5, losses: 4 }, NCAAB: { wins: 0, losses: 1 } },
    Shaun: { MLB: { wins: 29, losses: 30 }, NFL: { wins: 7, losses: 4 }, NCAAF: { wins: 5, losses: 9 }, NHL: { wins: 8, losses: 12 }, NBA: { wins: 1, losses: 0 }, NCAAB: { wins: 3, losses: 6 } },
    Aaron: { MLB: { wins: 28, losses: 39 }, NFL: { wins: 2, losses: 5 }, NCAAF: { wins: 9, losses: 8 }, NHL: { wins: 10, losses: 5 }, NBA: { wins: 2, losses: 2 } },
  },
};

// The "Previous Picks" view on the Daily Picks page. Before resetting
// `pickOfTheDay` for a new day, add that day's fully-graded `date` and
// `picks` as a new entry here (not `records`, since records are
// cumulative and don't belong to a single day). Newest day first.
export const pickHistory = [
  {
    date: "2026-11-23",
    picks: {
      Dennis: [
        { league: "NFL", game: "Cincinnati @ Washington", selection: "Bengals -6", odds: "-113", note: "Cincinnati is 20-2 SU and 19-3 ATS run as a road favorite of -3 to -7 points since 2015", result: "loss" },
      ],
      Shaun: [],
      Aaron: [],
    },
  },
  {
    date: "2026-11-21",
    picks: {
      Dennis: [
        { league: "NCAAF", game: "Vanderbilt @ Florida", selection: "OVER 46.5", odds: "-112", result: "win" },
        { league: "NCAAF", game: "MTSU @ Sam Houston", selection: "MTSU -6.5", odds: "-110", result: "loss" },
        { league: "NCAAF", game: "Ohio State @ Nebraska", selection: "Ohio State -3.5", odds: "-108", result: "loss" },
        { league: "NCAAF", game: "SMU @ Notre Dame", selection: "OVER 56.5", odds: "-108", result: "loss" },
      ],
      Shaun: [],
      Aaron: [],
    },
  },
  {
    date: "2026-11-17",
    picks: {
      Dennis: [
        { league: "NHL", game: "Columbus @ New York Islanders", selection: "Islanders ML", odds: "-142", result: "win" },
        { league: "NHL", game: "Toronto @ Chicago Blackhawks", selection: "Maple Leafs ML", odds: "-148", result: "loss" },
      ],
      Shaun: [],
      Aaron: [],
    },
  },
  {
    date: "2026-11-16",
    picks: {
      Dennis: [
        { league: "NFL", game: "Los Angeles Chargers @ Baltimore", selection: "OVER 38.5", odds: "-115", result: "win" },
        { league: "NFL", game: "Los Angeles Chargers @ Baltimore", selection: "Zay Flowers Over 5.5 Receptions", odds: "-115", note: "6 receptions", result: "win" },
      ],
      Shaun: [],
      Aaron: [],
    },
  },
  {
    date: "2026-11-14",
    picks: {
      Dennis: [
        { league: "NCAAF", game: "FAU @ Tulsa", selection: "OVER 73.5", odds: "-112", result: "loss" },
        { league: "NCAAF", game: "Baylor @ BYU", selection: "Baylor +8.5", odds: "-105", result: "loss" },
        { league: "NCAAF", game: "Florida @ Kentucky", selection: "Kentucky -3", odds: "-105", result: "loss" },
        { league: "NCAAF", game: "Oregon St @ Boise St", selection: "OVER 63.5", odds: "-108", result: "win" },
        { league: "NCAAF", game: "Cincinnati @ Iowa State", selection: "Iowa State -3", odds: "-108", result: "win" },
        { league: "NCAAF", game: "USC @ Indiana", selection: "USC +9.5", odds: "-108", result: "loss" },
      ],
      Shaun: [],
      Aaron: [],
    },
  },
  {
    date: "2026-11-12",
    picks: {
      Dennis: [
        { league: "NFL", game: "Washington @ New York Giants", selection: "Commanders ML", odds: "+114", result: "win" },
        { league: "NFL", game: "Washington @ New York Giants", selection: "McCarthy Under 210.5 Passing Yards", odds: "-113", note: "293 passing yards", result: "loss" },
      ],
      Shaun: [],
      Aaron: [],
    },
  },
  {
    date: "2026-11-08",
    picks: {
      Dennis: [
        { league: "NFL", game: "Tampa Bay @ Chicago Bears", selection: "Bears -6", odds: "-115", result: "loss" },
        { league: "NFL", game: "Tampa Bay @ Chicago Bears", selection: "Caleb Williams Under 244.5 Passing Yards", odds: "-120", note: "279 passing yards", result: "loss" },
        { league: "NFL", game: "Denver @ Carolina", selection: "Broncos -2.5", odds: "-120", result: "win" },
        { league: "NFL", game: "Houston @ Los Angeles Chargers", selection: "Texans -5.5", odds: "-115", result: "win" },
        { league: "NFL", game: "Detroit @ Miami", selection: "Lions -6.5", odds: "-112", result: "win" },
        { league: "NFL", game: "Los Angeles Rams @ Washington", selection: "OVER 47.5", odds: "-112", result: "loss" },
      ],
      Shaun: [],
      Aaron: [],
    },
  },
  {
    date: "2026-11-05",
    picks: {
      Dennis: [
        { league: "NFL", game: "Jacksonville @ Baltimore", selection: "Jaguars -10", odds: "-108", result: "win" },
        { league: "NBA", game: "Orlando @ Phoenix", selection: "Suns -1.5", odds: "-106", result: "win" },
      ],
      Shaun: [],
      Aaron: [],
    },
  },
  {
    date: "2026-11-03",
    picks: {
      Dennis: [
        { league: "NHL", game: "Anaheim @ Vancouver", selection: "OVER 6.5", odds: "-135", result: "win" },
        { league: "NHL", game: "Utah @ Toronto", selection: "OVER 6.5", odds: "-130", result: "loss" },
      ],
      Shaun: [
        { league: "NCAAB", game: "Wofford @ Tennessee", selection: "Tennessee -25.5", odds: "-112", result: "win" },
        { league: "NCAAB", game: "Purdue FW @ Duquesne", selection: "OVER 153.5", odds: "-110", result: "loss" },
        { league: "NCAAB", game: "LSU N Orleans @ LSU", selection: "LSU N Orleans +27.5", odds: "-110", result: "loss" },
        { league: "NCAAB", game: "Cleveland St @ Missouri", selection: "Missouri -26.5", odds: "-108", result: "win" },
        { league: "NCAAB", game: "S Dakota St @ Kansas St", selection: "OVER 159.5", odds: "-108", result: "loss" },
        { league: "NCAAB", game: "North Florida @ CA Baptist", selection: "CA Baptist -10.5", odds: "-125", result: "loss" },
      ],
      Aaron: [],
    },
  },
  {
    date: "2026-11-02",
    picks: {
      Dennis: [
        { league: "NFL", game: "Chicago Bears @ Seattle", selection: "Seahawks -3", odds: "-118", result: "loss" },
        { league: "NCAAB", game: "Memphis @ Iowa State", selection: "Iowa State -13.5", odds: "-112", result: "loss" },
        { league: "NBA", game: "Detroit @ Charlotte", selection: "Pistons -4.5", odds: "-102", result: "win" },
      ],
      Shaun: [
        { league: "NCAAB", game: "UTEP @ N Kentucky", selection: "UNDER 150.5", odds: "-110", result: "loss" },
        { league: "NCAAB", game: "Air Force @ Wright St", selection: "UNDER 163.5", odds: "-115", result: "loss" },
        { league: "NCAAB", game: "Niagara @ West Virginia", selection: "UNDER 141.5", odds: "-108", result: "win" },
      ],
      Aaron: [],
    },
  },
  {
    date: "2026-10-31",
    picks: {
      Dennis: [
        { league: "NCAAF", game: "Auburn @ Ole Miss", selection: "Ole Miss -11.5", odds: "-110", result: "win" },
        { league: "NCAAF", game: "Florida @ Georgia", selection: "Georgia Over 34.5", odds: "-108", result: "win" },
        { league: "NCAAF", game: "Kansas @ TCU", selection: "TCU -6.5", odds: "-110", result: "loss" },
      ],
      Shaun: [],
      Aaron: [],
    },
  },
  {
    date: "2026-10-30",
    picks: {
      Dennis: [
        { league: "NBA", game: "LA Clippers @ Minnesota", selection: "Clippers +7.5", odds: "-102", result: "loss" },
        { league: "NBA", game: "Los Angeles Lakers @ Golden State", selection: "Lakers -2.5", odds: "-112", result: "loss" },
        { league: "NCAAF", game: "Kent State @ Sacramento St", selection: "Sacramento St +7.5", odds: "-105", result: "win" },
      ],
      Shaun: [],
      Aaron: [],
    },
  },
  {
    date: "2026-10-27",
    picks: {
      Dennis: [
        { league: "MLB", game: "Milwaukee @ Tampa Bay", selection: "Brewers ML", odds: "-142", result: "loss" },
        { league: "NBA", game: "Sacramento @ San Antonio", selection: "OVER 230.5", odds: "-105", result: "win" },
      ],
      Shaun: [],
      Aaron: [],
    },
  },
  {
    date: "2026-10-26",
    picks: {
      Dennis: [
        { league: "NBA", game: "Minnesota @ Cleveland", selection: "Cavaliers -4.5", odds: "-105", result: "loss" },
        { league: "NFL", game: "Dallas @ Philadelphia", selection: "Cowboys -4.5", odds: "-108", result: "win" },
        { league: "NHL", game: "Toronto @ Calgary", selection: "Maple Leafs ML", odds: "-155", result: "loss" },
        { league: "MLB", game: "Milwaukee @ Tampa Bay", selection: "OVER 6.5", odds: "-113", result: "win" },
      ],
      Shaun: [
        { league: "MLB", game: "Milwaukee @ Tampa Bay", selection: "OVER 6.5", odds: "-130", result: "win" },
        { league: "NFL", game: "Dallas @ Philadelphia", selection: "Cowboys ML", odds: "-205", result: "win" },
        { league: "NHL", game: "Detroit @ Edmonton", selection: "Oilers ML", odds: "-180", result: "loss" },
        { league: "NBA", game: "Phoenix @ Oklahoma City", selection: "Thunder ML", odds: "-410", result: "win" },
      ],
      Aaron: [],
    },
  },
  {
    date: "2026-10-25",
    picks: {
      Dennis: [
        { league: "NFL", game: "Pittsburgh @ New Orleans", selection: "Saints +3", odds: "-115", result: "loss" },
        { league: "NFL", game: "Miami @ New York Jets", selection: "Jets -4.5", odds: "-110", result: "loss" },
        { league: "NFL", game: "Cleveland @ Tennessee", selection: "Browns ML", odds: "-130", result: "win" },
      ],
      Shaun: [],
      Aaron: [],
    },
  },
  {
    date: "2026-10-24",
    picks: {
      Dennis: [
        { league: "NCAAF", game: "BYU @ UCF", selection: "UCF +7.5", odds: "-105", result: "win" },
        { league: "NCAAF", game: "Tennessee @ South Carolina", selection: "South Carolina ML", odds: "-135", result: "win" },
      ],
      Shaun: [],
      Aaron: [],
    },
  },
  {
    date: "2026-10-23",
    picks: {
      Dennis: [],
      Shaun: [
        { league: "MLB", game: "Tampa Bay @ Milwaukee", selection: "UNDER 6.5", odds: "-108", result: "win" },
        { league: "NCAAF", game: "NC State @ Stanford", selection: "UNDER 55.5", odds: "-110", result: "loss" },
        { league: "NHL", game: "Tampa Bay @ Colorado", selection: "OVER 6.5", odds: "+102", result: "win" },
      ],
      Aaron: [],
    },
  },
  {
    date: "2026-10-22",
    picks: {
      Dennis: [
        { league: "NHL", game: "Anaheim @ New Jersey", selection: "OVER 6", odds: "-110", result: "loss" },
        { league: "NCAAF", game: "East Carolina @ Memphis", selection: "UNDER 54.5", odds: "-112", result: "loss" },
        { league: "NFL", game: "New England @ Chicago Bears", selection: "UNDER 50.5", odds: "-105", result: "loss" },
      ],
      Shaun: [
        { league: "NCAAF", game: "Liberty @ Kennesaw St", selection: "UNDER 50.5", odds: "-112", result: "win" },
        { league: "NFL", game: "New England @ Chicago Bears", selection: "Bears -3", odds: "-102", result: "win" },
        { league: "NHL", game: "Winnipeg @ Dallas", selection: "OVER 5.5", odds: "-122", result: "loss" },
      ],
      Aaron: [],
    },
  },
  {
    date: "2026-10-21",
    picks: {
      Dennis: [
        { league: "NBA", game: "Charlotte @ Brooklyn", selection: "Nets -1.5", odds: "-112", result: "loss" },
        { league: "NCAAF", game: "New Mexico St @ Sam Houston", selection: "Sam Houston ML", odds: "+114", result: "loss" },
        { league: "NBA", game: "Indiana @ New Orleans", selection: "OVER 239.5", odds: "-115", result: "win" },
      ],
      Shaun: [],
      Aaron: [],
    },
  },
  {
    date: "2026-10-20",
    picks: {
      Dennis: [
        { league: "NHL", game: "Los Angeles Kings @ Washington", selection: "Capitals ML", odds: "-155", result: "loss" },
        { league: "NBA", game: "Boston @ Detroit", selection: "Pistons +1.5", odds: "-110", result: "win" },
      ],
      Shaun: [],
      Aaron: [
        { league: "NHL", game: "Colorado @ New Jersey", selection: "Devils ML", odds: "-120", result: "win" },
        { league: "NHL", game: "Carolina @ Vancouver", selection: "Hurricanes ML", odds: "-298", result: "win" },
        { league: "NCAAF", game: "South Alabama @ Marshall", selection: "South Alabama ML", odds: "-142", result: "loss" },
      ],
    },
  },
  {
    date: "2026-10-19",
    picks: {
      Dennis: [
        { league: "NFL", game: "Washington @ San Francisco", selection: "Commanders +7.5", odds: "-112", result: "win" },
        { league: "MLB", game: "Cleveland @ Tampa Bay", selection: "Rays ML", odds: "-157", result: "win" },
        { league: "NHL", game: "Colorado @ Philadelphia", selection: "Avalanche -1.5", odds: "+110", result: "loss" },
      ],
      Shaun: [],
      Aaron: [
        { league: "MLB", game: "Cleveland @ Tampa Bay", selection: "Rays ML", odds: "-151", result: "win" },
        { league: "NHL", game: "Colorado @ Philadelphia", selection: "Avalanche ML", odds: "-238", result: "loss" },
        { league: "NFL", game: "Washington @ San Francisco", selection: "McCaffrey First TD Scorer", note: "George Kittle scored the first TD", result: "loss", odds: "+350" },
      ],
    },
  },
  {
    date: "2026-10-18",
    picks: {
      Dennis: [
        { league: "NFL", game: "Baltimore @ Cleveland", selection: "OVER 39.5", odds: "-112", result: "loss" },
        { league: "NFL", game: "Pittsburgh @ Tampa Bay", selection: "OVER 38.5", odds: "-118", result: "win" },
        { league: "NFL", game: "Carolina @ Philadelphia", selection: "Panthers ML", odds: "-166", result: "win" },
      ],
      Shaun: [],
      Aaron: [],
    },
  },
  {
    date: "2026-10-17",
    picks: {
      Dennis: [
        { league: "NCAAF", game: "Ohio State @ Indiana", selection: "Indiana +3.5", odds: "-110", result: "loss" },
        { league: "NCAAF", game: "Charlotte @ Temple", selection: "OVER 46.5", odds: "-110", result: "win" },
        { league: "NCAAF", game: "W Michigan @ C Michigan", selection: "OVER 42.5", odds: "-115", result: "loss" },
      ],
      Shaun: [],
      Aaron: [],
    },
  },
  {
    date: "2026-10-16",
    picks: {
      Dennis: [
        { league: "NCAAF", game: "Memphis @ Tulane", selection: "Memphis -7", odds: "-108", result: "loss" },
        { league: "MLB", game: "Tampa Bay @ Cleveland", selection: "Rays ML", odds: "-112", note: "Postponed Oct 16, played Oct 17", result: "win" },
      ],
      Shaun: [
        { league: "MLB", game: "Tampa Bay @ Cleveland", selection: "OVER 6.5", odds: "-114", note: "Postponed Oct 16, played Oct 17", result: "win" },
        { league: "NCAAF", game: "Memphis @ Tulane", selection: "OVER 55.5", odds: "-112", result: "loss" },
        { league: "NHL", game: "Pittsburgh @ Colorado", selection: "Penguins ML", odds: "+160", result: "loss" },
      ],
      Aaron: [
        { league: "NCAAF", game: "Washington @ Purdue", selection: "OVER 50.5", odds: "-112", result: "win" },
        { league: "NBA", game: "Sacramento @ San Antonio", selection: "OVER 230.5", odds: "-105", result: "loss" },
        { league: "NCAAF", game: "Memphis @ Tulane", selection: "Memphis ML", odds: "-270", result: "loss" },
      ],
    },
  },
  {
    date: "2026-10-15",
    picks: {
      Dennis: [
        { league: "MLB", game: "Tampa Bay @ Cleveland", selection: "Guardians -1.5", odds: "+165", result: "loss" },
        { league: "NFL", game: "Seattle @ Denver", selection: "Seahawks -2.5", odds: "-112", result: "loss" },
        { league: "NHL", game: "New York Rangers @ New Jersey", selection: "OVER 6.5", odds: "+114", result: "win" },
      ],
      Shaun: [
        { league: "NFL", game: "Seattle @ Denver", selection: "UNDER 40.5", odds: "-102", result: "win" },
        { league: "NHL", game: "Seattle @ Tampa Bay", selection: "UNDER 6.5", odds: "-130", result: "loss" },
        { league: "NHL", game: "Calgary @ Vegas", selection: "Golden Knights -1.5", odds: "-125", result: "win" },
      ],
      Aaron: [
        { league: "NFL", game: "Seattle @ Denver", selection: "Bo Nix u199.5 Passing Yards", odds: "-112", result: "win" },
        { league: "NHL", game: "Philadelphia @ Detroit", selection: "Red Wings ML", odds: "-142", result: "win" },
        { league: "NHL", game: "St. Louis @ Minnesota", selection: "OVER 5.5", odds: "-135", result: "win" },
      ],
    },
  },
  {
    date: "2026-10-14",
    picks: {
      Dennis: [
        { league: "NHL", game: "Montreal @ Washington", selection: "Montreal ML", result: "loss" },
        { league: "MLB", game: "Milwaukee @ Los Angeles Dodgers", selection: "Brewers ML", result: "win" },
      ],
      Shaun: [
        { league: "NCAAF", game: "Western Kentucky @ Sam Houston", selection: "Sam Houston +1.5", result: "loss" },
        { league: "MLB", game: "Milwaukee @ Los Angeles Dodgers", selection: "Dodgers -1.5", result: "loss" },
        { league: "NHL", game: "Dallas @ Colorado", selection: "OVER 5.5", result: "loss" },
      ],
      Aaron: [
        { league: "MLB", game: "Milwaukee @ Los Angeles Dodgers", selection: "Brewers +1.5", result: "win" },
        { league: "NBA", game: "Denver @ LA Clippers", selection: "UNDER 218.5", note: "Preseason", result: "loss" },
        { league: "NBA", game: "Charlotte @ Boston", selection: "Celtics -5.5", note: "Preseason", result: "win" },
      ],
    },
  },
  {
    date: "2026-10-13",
    picks: {
      Dennis: [
        { league: "NHL", game: "Seattle @ Philadelphia", selection: "Seattle ML", result: "win" },
        { league: "NHL", game: "Tampa Bay @ New York Rangers", selection: "Tampa Bay ML", result: "loss" },
        { league: "NCAAF", game: "FIU @ Jacksonville State", selection: "Jacksonville State ML", result: "win" },
      ],
      Shaun: [
        { league: "NCAAF", game: "FIU @ Jacksonville State", selection: "UNDER 43.5", result: "loss" },
        { league: "NHL", game: "New Jersey @ Detroit", selection: "Red Wings ML", result: "loss" },
        { league: "MLB", game: "Cleveland @ Tampa Bay", selection: "YRFI", note: "Yes Run First Inning", result: "loss" },
      ],
      Aaron: [
        { league: "MLB", game: "Cleveland @ Tampa Bay", selection: "UNDER 7", result: "win" },
        { league: "NHL", game: "St. Louis @ Ottawa", selection: "Senators ML", result: "loss" },
        { league: "NHL", game: "Edmonton @ Los Angeles", selection: "Oilers ML", result: "win" },
      ],
    },
  },
  {
    date: "2026-10-12",
    picks: {
      Dennis: [
        { league: "NFL", game: "Buffalo @ Los Angeles Rams", selection: "OVER 54.5", result: "win" },
        { league: "NFL", game: "Buffalo @ Los Angeles Rams", selection: "Puka Nacua OVER 94.5 receiving yards", result: "win" },
      ],
      Shaun: [
        { league: "MLB", game: "Los Angeles Dodgers @ Milwaukee", selection: "NRFI", note: "No Run First Inning", result: "loss" },
        { league: "MLB", game: "Cleveland @ Tampa Bay", selection: "YRFI", note: "Yes Run First Inning", result: "win" },
        { league: "NHL", game: "Ottawa @ New Jersey", selection: "Ottawa ML", result: "win" },
        { league: "NFL", game: "Buffalo @ Los Angeles Rams", selection: "UNDER 54.5", result: "loss" },
      ],
      Aaron: [
        { league: "MLB", game: "Cleveland @ Tampa Bay", selection: "Rays ML", result: "loss" },
        { league: "MLB", game: "Los Angeles Dodgers @ Milwaukee", selection: "UNDER 7", result: "loss" },
        { league: "NFL", game: "Buffalo @ Los Angeles Rams", selection: "Puka Nacua anytime TD", result: "win" },
      ],
    },
  },
  {
    date: "2026-10-11",
    picks: {
      Dennis: [
        { league: "NFL", game: "Indianapolis @ Pittsburgh", selection: "Colts ML", result: "loss" },
        { league: "NFL", game: "Chicago @ Green Bay", selection: "OVER 46.5", result: "loss" },
        { league: "NFL", game: "Cincinnati @ Miami", selection: "Bengals -7", note: "Push, Cincinnati won by exactly 7" },
      ],
      Shaun: [],
      Aaron: [],
    },
  },
  {
    date: "2026-10-10",
    picks: {
      Dennis: [
        { league: "NCAAF", game: "South Carolina @ Florida", selection: "Florida -10.5", result: "loss" },
        { league: "NCAAF", game: "Central Michigan @ Ohio", selection: "Ohio -2.5", result: "win" },
        { league: "NCAAF", game: "Arizona @ West Virginia", selection: "OVER 60.5", result: "win" },
      ],
      Shaun: [],
      Aaron: [],
    },
  },
  {
    date: "2026-10-09",
    picks: {
      Dennis: [
        { league: "NCAAF", game: "Florida State @ Louisville", selection: "UNDER 59.5", odds: "-102", result: "loss" },
        { league: "NCAAF", game: "Iowa @ Washington", selection: "Iowa +3.5", odds: "+106", result: "win" },
      ],
      Shaun: [
        { league: "NCAAF", game: "Iowa State @ BYU", selection: "UNDER 45.5", result: "win" },
        { league: "NHL", game: "Seattle @ Detroit", selection: "UNDER 6.5", result: "loss" },
      ],
      Aaron: [
        { league: "NHL", game: "New York Rangers @ Washington", selection: "Capitals ML", result: "win" },
        { league: "NCAAF", game: "Iowa @ Washington", selection: "Iowa +2.5", result: "win" },
        { league: "NCAAF", game: "Iowa State @ BYU", selection: "BYU -10.5", result: "win" },
      ],
    },
  },
  {
    date: "2026-10-08",
    picks: {
      Dennis: [
        { league: "NFL", game: "Tampa Bay @ Dallas", selection: "Buccaneers +8.5", result: "win" },
        { league: "NFL", game: "Tampa Bay @ Dallas", selection: "Chris Godwin OVER 27.5 receiving yards", odds: "-114", result: "win" },
        { league: "NHL", game: "Philadelphia @ Ottawa", selection: "Ottawa ML", result: "win" },
      ],
      Shaun: [
        { league: "NCAAF", game: "South Alabama @ Arkansas State", selection: "Arkansas State ML", result: "loss" },
        { league: "NHL", game: "Dallas @ Buffalo", selection: "UNDER 6.5", result: "win" },
        { league: "MLB", game: "Cleveland @ Chicago White Sox", selection: "OVER 7", result: "win" },
        { league: "MLB", game: "Cleveland @ Chicago White Sox", selection: "YRFI", note: "Yes Run First Inning", result: "loss" },
      ],
      Aaron: [
        { league: "NFL", game: "Tampa Bay @ Dallas", selection: "Cowboys -8.5", result: "loss" },
        { league: "MLB", game: "Cleveland @ Chicago White Sox", selection: "Guardians ML", result: "win" },
        { league: "NHL", game: "Vancouver @ Carolina", selection: "Hurricanes -1.5", result: "win" },
      ],
    },
  },
  {
    date: "2026-10-07",
    picks: {
      Dennis: [
        { league: "MLB", game: "Cleveland @ Chicago White Sox", selection: "White Sox ML", result: "loss" },
        { league: "NCAAF", game: "Jacksonville State @ Kennesaw State", selection: "Jacksonville State -3", result: "loss" },
        { league: "NHL", game: "Edmonton @ Anaheim", selection: "OVER 6.5", result: "win" },
      ],
      Shaun: [
        { league: "NHL", game: "Colorado @ Winnipeg", selection: "Colorado -1.5", result: "loss" },
        { league: "NCAAF", game: "New Mexico State @ FIU", selection: "FIU -6.5", result: "win" },
        { league: "MLB", game: "Cleveland @ Chicago White Sox", selection: "White Sox ML", result: "loss" },
      ],
      Aaron: [
        { league: "MLB", game: "Los Angeles Dodgers @ Atlanta", selection: "Dodgers ML", result: "win" },
        { league: "NHL", game: "Edmonton @ Anaheim", selection: "Oilers ML", result: "win" },
        { league: "NCAAF", game: "Jacksonville State @ Kennesaw State", selection: "Jacksonville State -3", result: "loss" },
        { league: "NBA", game: "Orlando @ Memphis", selection: "Magic -2.5", note: "Preseason", result: "win" },
      ],
    },
  },
  {
    date: "2026-10-06",
    picks: {
        Dennis: [
          { league: "NHL", game: "Ottawa @ Detroit", selection: "Ottawa ML", result: "loss" },
          { league: "NHL", game: "Vegas @ Seattle", selection: "UNDER 6.5", result: "loss" },
        ],
        Shaun: [
          { league: "MLB", game: "Los Angeles Dodgers @ Atlanta", selection: "Braves ML", result: "loss" },
          { league: "MLB", game: "Milwaukee @ San Diego", selection: "Brewers ML", result: "loss" },
          { league: "NCAAF", game: "Southern Miss @ Troy", selection: "Southern Miss +10.5", result: "loss" },
          { league: "NHL", game: "Vegas @ Seattle", selection: "Seattle ML", result: "loss" },
          { league: "NHL", game: "Utah @ New Jersey", selection: "Utah ML", result: "win" },
          { league: "NHL", game: "New York Islanders @ New York Rangers", selection: "UNDER 5.5", result: "loss" },
        ],
        Aaron: [
          { league: "MLB", game: "Milwaukee @ San Diego", selection: "OVER 7.5", result: "loss" },
          { league: "NHL", game: "Nashville @ Toronto", selection: "Maple Leafs ML", result: "win" },
          { league: "NCAAF", game: "Southern Miss @ Troy", selection: "UNDER 51.5", result: "loss" },
        ],
      },
  },
  {
    date: "2026-10-05",
    picks: {
      Dennis: [
        { league: "MLB", game: "Chicago White Sox @ Cleveland", selection: "Cleveland ML", result: "loss" },
        { league: "NFL", game: "Atlanta @ New Orleans", selection: "Kyle Pitts OVER 29.5 receiving yards", result: "win" },
        { league: "NFL", game: "Atlanta @ New Orleans", selection: "OVER 47.5", result: "win" },
      ],
      Shaun: [],
      Aaron: [],
    },
  },
  {
    date: "2026-10-04",
    picks: {
      Dennis: [
        { league: "NFL", game: "Jacksonville @ Cincinnati", selection: "Jacksonville +2.5", odds: "+100", result: "win" },
        { league: "NFL", game: "Detroit @ Carolina", selection: "Carolina +3.5", odds: "-105", result: "win" },
        { league: "NFL", game: "New England @ Buffalo", selection: "New England +6.5", odds: "+100", result: "win" },
      ],
      Shaun: [],
      Aaron: [],
    },
  },
  {
    date: "2026-10-03",
    picks: {
      Dennis: [
        { league: "NCAAF", game: "UTEP @ New Mexico", selection: "OVER 48.5", result: "win" },
        { league: "NCAAF", game: "Navy @ Air Force", selection: "Air Force -3", result: "win" },
        { league: "MLB", game: "Chicago White Sox @ Cleveland", selection: "Cleveland ML", result: "loss" },
      ],
      Shaun: [],
      Aaron: [],
    },
  },
  {
    date: "2026-10-02",
    picks: {
      Dennis: [
        { league: "NCAAF", game: "Penn State @ Northwestern", selection: "Northwestern +2.5", odds: "+106", result: "win" },
        { league: "NHL", game: "Anaheim @ Vegas", selection: "OVER 6.5", odds: "-120", result: "win" },
      ],
      Shaun: [
        { league: "NHL", game: "St. Louis @ Dallas", selection: "Dallas -1.5", result: "loss" },
        { league: "NHL", game: "Boston @ Winnipeg", selection: "UNDER 5.5", result: "loss" },
        { league: "NHL", game: "St. Louis @ Dallas", selection: "UNDER 5.5", result: "win" },
      ],
      Aaron: [
        { league: "NCAAF", game: "Pittsburgh @ Virginia Tech", selection: "Pittsburgh +3.5", result: "win" },
        { league: "NCAAF", game: "Liberty @ Delaware", selection: "Liberty -6.5", result: "win" },
        { league: "NCAAF", game: "Penn State @ Northwestern", selection: "UNDER 45.5", result: "loss" },
      ],
    },
  },
  {
    date: "2026-10-01",
    picks: {
      Dennis: [
        { league: "NCAAF", game: "Western Kentucky @ New Mexico State", selection: "New Mexico State -2.5", odds: "-115", result: "win" },
        { league: "MLB", game: "Philadelphia @ Atlanta", selection: "Philadelphia ML", odds: "-114", result: "loss" },
        { league: "NFL", game: "Pittsburgh @ Cleveland", selection: "Cleveland +3", odds: "+100", result: "win" },
      ],
      Shaun: [],
      Aaron: [
        { league: "MLB", game: "Philadelphia @ Atlanta", selection: "Philadelphia -1.5", result: "loss" },
        { league: "NHL", game: "Buffalo @ Columbus", selection: "Sabres ML", result: "loss" },
        { league: "NHL", game: "Seattle @ Calgary", selection: "Flames ML", result: "loss" },
      ],
    },
  },
  {
    date: "2026-09-30",
    picks: {
      Dennis: [
        { league: "MLB", game: "San Diego @ Chicago", selection: "San Diego ML", result: "win" },
        { league: "MLB", game: "Atlanta @ Philadelphia", selection: "Atlanta ML", result: "loss" },
        { league: "NHL", game: "Philadelphia @ Pittsburgh", selection: "Philadelphia ML", result: "loss" },
      ],
      Shaun: [
        { league: "MLB", game: "San Diego @ Chicago", selection: "Padres ML", result: "win" },
        { league: "NHL", game: "New York Islanders @ Toronto", selection: "UNDER 6.5", result: "win" },
        { league: "NHL", game: "Los Angeles @ Colorado", selection: "Avalanche -1.5", result: "win" },
      ],
      Aaron: [
        { league: "NHL", game: "Philadelphia @ Pittsburgh", selection: "Penguins ML", result: "win" },
        { league: "NHL", game: "Los Angeles @ Colorado", selection: "UNDER 6.5", result: "loss" },
        { league: "MLB", game: "Atlanta @ Philadelphia", selection: "Phillies ML", result: "win" },
      ],
    },
  },
  {
    date: "2026-09-28",
    picks: {
      Dennis: [
        { league: "NFL", game: "Chicago @ Philadelphia", selection: "Chicago +3.5", result: "win" },
        { league: "NFL", game: "Chicago @ Philadelphia", selection: "UNDER 42.5", result: "win" },
      ],
      Shaun: [],
      Aaron: [],
    },
  },
  {
    date: "2026-09-21",
    picks: {
      Dennis: [
        { league: "NFL", game: "New York Giants @ Los Angeles Rams", selection: "OVER 47.5", odds: "-110", result: "loss" },
      ],
      Shaun: [
        { league: "NFL", game: "New York Giants @ Los Angeles Rams", selection: "New York Giants +7", result: "loss" },
      ],
      Aaron: [],
    },
  },
  {
    date: "2026-09-20",
    picks: {
      Dennis: [
        { league: "NFL", game: "Philadelphia @ Tennessee", selection: "Philadelphia -7", odds: "-112", result: "loss" },
      ],
      Shaun: [
        { league: "NFL", game: "Indianapolis @ Kansas City", selection: "Kansas City -5.5", odds: "-112", result: "loss" },
      ],
      Aaron: [],
    },
  },
  {
    date: "2026-09-19",
    picks: {
      Dennis: [
        { league: "NCAAF", game: "New Mexico @ Oklahoma", selection: "Oklahoma -21.5", odds: "-102", result: "loss" },
        { league: "NCAAF", game: "Virginia Tech @ Maryland", selection: "Maryland +2.5", odds: "-102", result: "loss" },
      ],
      Shaun: [
        { league: "NCAAF", game: "Buffalo @ Penn State", selection: "OVER 49.5", odds: "-110", result: "win" },
      ],
      Aaron: [
        { league: "NCAAF", game: "Brown @ New Haven", selection: "Brown ML", odds: "-425", result: "win" },
        { league: "NCAAF", game: "Cornell @ Colgate", selection: "Colgate ML", odds: "-551", result: "win" },
      ],
    },
  },
  {
    date: "2026-09-17",
    picks: {
      Dennis: [
        { league: "NFL", game: "Detroit @ Buffalo", selection: "Detroit +4.5", odds: "-102", result: "loss" },
        { league: "NFL", game: "Detroit @ Buffalo", selection: "Jameson Williams OVER 59.5 receiving yards", odds: "-110", result: "loss" },
      ],
      Shaun: [
        { league: "NFL", game: "Detroit @ Buffalo", selection: "OVER 54.5", odds: "-118", result: "win" },
      ],
      Aaron: [
        { league: "NFL", game: "Detroit @ Buffalo", selection: "UNDER 55.5", result: "loss" },
        { league: "MLB", game: "Philadelphia @ New York Mets", selection: "Philadelphia ML", odds: "+109", result: "win" },
        { league: "MLB", game: "Detroit @ Chicago White Sox", selection: "Detroit ML", odds: "-103", result: "loss" },
      ],
    },
  },
  {
    date: "2026-09-16",
    picks: {
      Dennis: [],
      Shaun: [
        { league: "MLB", game: "San Francisco @ St. Louis", selection: "UNDER 7.5 runs", result: "loss" },
        { league: "MLB", game: "Los Angeles Dodgers @ Cincinnati", selection: "OVER 8.5 runs", odds: "-103", result: "loss" },
        { league: "MLB", game: "New York Yankees @ Minnesota", selection: "OVER 7.5 runs", result: "win" },
      ],
      Aaron: [],
    },
  },
  {
    date: "2026-09-15",
    picks: {
      Dennis: [
        { league: "MLB", game: "San Francisco @ St. Louis", selection: "St. Louis ML", odds: "-168", result: "loss" },
        { league: "MLB", game: "Los Angeles Dodgers @ Cincinnati", selection: "Los Angeles Dodgers -1.5", odds: "-137", result: "win" },
      ],
      Shaun: [],
      Aaron: [],
    },
  },
  {
    date: "2026-09-13",
    picks: {
      Dennis: [
        { league: "NFL", game: "Cleveland @ Jacksonville", selection: "Jacksonville -8.5", odds: "-112", result: "win" },
        { league: "MLB", game: "Colorado @ Detroit", selection: "Detroit ML", odds: "-186", result: "win" },
        { league: "MLB", game: "Baltimore @ Toronto", selection: "Toronto ML", odds: "-156", result: "win" },
      ],
      Shaun: [
        { league: "NFL", game: "Atlanta @ Pittsburgh", selection: "Pittsburgh -6.5", odds: "-112", result: "win" },
        { league: "NFL", game: "Buffalo @ Houston", selection: "UNDER 44.5", odds: "-110", result: "loss" },
        { league: "NFL", game: "New Orleans @ Detroit", selection: "Amon-Ra St. Brown anytime TD", result: "win" },
      ],
      Aaron: [
        { league: "NFL", game: "Washington @ Philadelphia", selection: "Saquon Barkley anytime TD", result: "loss" },
        { league: "MLB", game: "Philadelphia @ Atlanta", selection: "Atlanta ML", odds: "-131", result: "loss" },
        { league: "NFL", game: "Atlanta @ Pittsburgh", selection: "Aaron Rodgers UNDER 210.5 passing yards", result: "loss" },
      ],
    },
  },
  {
    date: "2026-09-12",
    picks: {
      Dennis: [
        { league: "NCAAF", game: "Arizona State @ Texas A&M", selection: "Arizona State +14.5", odds: "-112", result: "loss" },
        { league: "NCAAF", game: "Southern Miss @ Auburn", selection: "OVER 54.5", result: "loss" },
        { league: "NCAAF", game: "Louisiana Tech @ LSU", selection: "OVER 55.5", odds: "-112", result: "win" },
      ],
      Shaun: [
        { league: "NCAAF", game: "Western Kentucky @ Georgia", selection: "OVER 55.5", odds: "-112", result: "win" },
        { league: "NCAAF", game: "Duke @ Illinois", selection: "UNDER 51.5", odds: "-108", result: "loss" },
      ],
      Aaron: [
        { league: "NCAAF", game: "Tarleton State @ McNeese State", selection: "OVER 57.5", result: "loss" },
        { league: "NCAAF", game: "Towson @ South Carolina", selection: "OVER 57.5", result: "loss" },
        { league: "MLB", game: "San Diego @ San Francisco", selection: "UNDER 8 runs", odds: "-110", result: "loss" },
      ],
    },
  },
  {
    date: "2026-09-10",
    picks: {
      Dennis: [
        { league: "NFL", game: "San Francisco @ Los Angeles Rams", selection: "San Francisco +4", result: "win" },
        { league: "MLB", game: "Tampa Bay @ Atlanta", selection: "Tampa Bay ML", odds: "-101", result: "loss" },
      ],
      Shaun: [],
      Aaron: [],
    },
  },
  {
    date: "2026-09-09",
    picks: {
      Dennis: [{ league: "NFL", game: "New England @ Seattle", selection: "Seattle -3", odds: "-120", note: "Push, Seattle won by exactly 3" }],
      Shaun: [{ league: "NFL", game: "New England @ Seattle", selection: "UNDER 44.5", odds: "-112", result: "win" }],
      Aaron: [],
    },
  },
  {
    date: "2026-09-08",
    picks: {
      Dennis: [
        { league: "MLB", game: "New York Mets vs Miami", selection: "New York Mets ML", odds: "+109", result: "win" },
        { league: "MLB", game: "Arizona vs Kansas City", selection: "UNDER 9.5 runs", odds: "-115", result: "win" },
        { league: "MLB", game: "Washington vs San Diego", selection: "OVER 7.5 runs", odds: "-111", result: "win" },
      ],
      Shaun: [{ league: "MLB", game: "Colorado @ New York Yankees", selection: "NRFI", result: "loss" }],
      Aaron: [
        { league: "MLB", game: "Colorado @ New York Yankees", selection: "New York Yankees -1.5", result: "win" },
        { league: "MLB", game: "Los Angeles Angels @ Boston", selection: "NRFI", result: "win" },
        { league: "MLB", game: "Minnesota @ Detroit", selection: "Tigers ML", odds: "-137", result: "loss" },
      ],
    },
  },
  {
    date: "2026-09-04",
    picks: {
      Dennis: [{ league: "NCAAF", game: "LIU @ Kansas", selection: "OVER 54.5", result: "win" }],
      Shaun: [{ league: "NCAAF", game: "UTEP @ Oklahoma", selection: "OVER 51.5", result: "loss" }],
      Aaron: [
        { league: "NCAAF", game: "Toledo @ Michigan State", selection: "Michigan State -9.5", result: "win" },
        { league: "NCAAF", game: "Indiana State @ Purdue", selection: "UNDER 56.5", result: "loss" },
        { league: "MLB", game: "Atlanta @ Philadelphia", selection: "UNDER 6.5 runs", result: "loss" },
      ],
    },
  },
  {
    date: "2026-09-03",
    picks: {
      Dennis: [
        { league: "MLB", game: "Cleveland vs Toronto", selection: "Cleveland ML", odds: "-107", result: "loss" },
        { league: "NCAAF", game: "Massachusetts @ Rutgers", selection: "Massachusetts +29.5", result: "win" },
      ],
      Shaun: [],
      Aaron: [],
    },
  },
  {
    date: "2026-09-02",
    picks: {
      Dennis: [
        { league: "MLB", game: "Milwaukee vs Chicago Cubs", selection: "UNDER 8.5 runs", odds: "-117", result: "loss" },
        { league: "MLB", game: "San Diego vs Cincinnati", selection: "San Diego ML", odds: "-155", result: "loss" },
      ],
      Shaun: [{ league: "MLB", game: "Atlanta @ Washington", selection: "YRFI", result: "loss" }],
      Aaron: [
        { league: "MLB", game: "Miami @ Kansas City", selection: "NRFI", result: "loss" },
        { league: "MLB", game: "Toronto @ Cleveland", selection: "Blue Jays ML", odds: "-134", result: "win" },
        { league: "MLB", game: "Los Angeles Dodgers vs St Louis", selection: "Los Angeles Dodgers -1.5", result: "loss" },
      ],
    },
  },
  {
    date: "2026-09-01",
    picks: {
      Dennis: [
        { league: "MLB", game: "San Diego vs Cincinnati", selection: "OVER 9.5 runs", odds: "-107", result: "loss" },
        { league: "MLB", game: "Philadelphia vs Arizona", selection: "Philadelphia ML", odds: "-141", result: "win" },
        { league: "MLB", game: "Tampa Bay vs New York Mets", selection: "Tampa Bay ML", odds: "-124", result: "win" },
      ],
      Shaun: [
        { league: "MLB", game: "Chicago Cubs @ Milwaukee", selection: "YRFI", result: "loss" },
        { league: "MLB", game: "Kansas City @ Miami", selection: "YRFI", result: "loss" },
      ],
      Aaron: [
        { league: "MLB", game: "Los Angeles Dodgers vs St Louis", selection: "Dodgers ML", odds: "-178", result: "loss" },
        { league: "MLB", game: "New York Yankees @ Los Angeles Angels", selection: "Gerrit Cole OVER 6.5 strikeouts", result: "loss" },
        { league: "MLB", game: "Philadelphia vs Arizona", selection: "UNDER 7.5 runs", odds: "-102", result: "loss" },
      ],
    },
  },
  {
    date: "2026-08-31",
    picks: {
      Dennis: [
        { league: "MLB", game: "Atlanta vs San Francisco", selection: "Atlanta -1.5", odds: "+141", result: "loss" },
        { league: "MLB", game: "Boston vs Seattle", selection: "Boston ML", odds: "-161", result: "win" },
        { league: "MLB", game: "Miami vs Washington", selection: "Miami ML", odds: "-116", result: "loss" },
      ],
      Shaun: [
        { league: "MLB", game: "San Francisco @ Atlanta", selection: "YRFI", result: "win" },
        { league: "MLB", game: "Chicago Cubs @ Milwaukee", selection: "YRFI", result: "win" },
      ],
      Aaron: [
        { league: "MLB", game: "Chicago Cubs @ Milwaukee", selection: "NRFI", result: "loss" },
        { league: "MLB", game: "Athletics @ Texas", selection: "YRFI", result: "loss" },
        { league: "MLB", game: "Boston vs Seattle", selection: "Payton Tolle OVER 6.5 strikeouts", result: "loss" },
      ],
    },
  },
  {
    date: "2026-08-30",
    picks: {
      Dennis: [
        { league: "MLB", game: "Washington vs Miami", selection: "Washington ML", odds: "+101", result: "loss" },
        { league: "MLB", game: "New York Mets vs Houston", selection: "New York Mets ML", odds: "-119", result: "loss" },
        { league: "MLB", game: "Cleveland vs Kansas City", selection: "Cleveland ML", odds: "-180", result: "win" },
      ],
      Shaun: [{ league: "MLB", game: "Houston @ New York Mets", selection: "YRFI", result: "win" }],
      Aaron: [
        { league: "MLB", game: "Atlanta vs Colorado", selection: "Braves ML", odds: "-250", result: "win" },
        { league: "MLB", game: "Washington vs Miami", selection: "Nationals ML", odds: "-115", result: "loss" },
        { league: "MLB", game: "New York Mets vs Houston", selection: "Mets ML", odds: "-128", result: "loss" },
      ],
    },
  },
  {
    date: "2026-08-29",
    picks: {
      Dennis: [
        { league: "NCAAF", game: "North Carolina vs TCU", selection: "North Carolina +9.5", result: "win" },
        { league: "NCAAF", game: "UNLV vs Memphis", selection: "UNLV -4.5", result: "loss" },
        { league: "NCAAF", game: "Hawaii @ Stanford", selection: "Hawaii +4", result: "loss" },
      ],
      Shaun: [
        { league: "MLB", game: "New York Yankees @ Boston", selection: "NRFI", result: "loss" },
        { league: "MLB", game: "Pittsburgh @ St Louis", selection: "NRFI", result: "loss" },
        { league: "NCAAF", game: "Hawaii @ Stanford", selection: "Hawaii ML", result: "loss" },
      ],
      Aaron: [
        { league: "MLB", game: "Atlanta vs Colorado", selection: "OVER 9 runs", result: "loss" },
        { league: "MLB", game: "Minnesota vs Chicago White Sox", selection: "Twins ML", odds: "-125", result: "loss" },
        { league: "NCAAF", game: "TCU vs North Carolina", selection: "UNDER 46.5", result: "win" },
      ],
    },
  },
  {
    date: "2026-08-28",
    picks: {
      Dennis: [
        { league: "MLB", game: "Cincinnati vs Chicago Cubs", selection: "OVER 8.5 runs", result: "win" },
        { league: "MLB", game: "Tampa Bay vs San Diego", selection: "Tampa Bay ML", odds: "-128", result: "win" },
        { league: "MLB", game: "Milwaukee vs Texas", selection: "Milwaukee ML", odds: "-174", result: "win" },
      ],
      Shaun: [
        { league: "MLB", game: "Chicago Cubs @ Cincinnati", selection: "YRFI", result: "win" },
        { league: "MLB", game: "Miami @ Washington", selection: "YRFI", result: "loss" },
      ],
      Aaron: [
        { league: "MLB", game: "Miami @ Washington", selection: "Marlins ML", odds: "-154", result: "loss" },
        { league: "MLB", game: "Cincinnati vs Chicago Cubs", selection: "OVER 8.5 runs", result: "win" },
        { league: "MLB", game: "New York Yankees vs Boston", selection: "Yankees ML", odds: "-167", result: "win" },
      ],
    },
  },
  {
    date: "2026-08-27",
    picks: {
      Dennis: [
        { league: "MLB", game: "Colorado vs Washington", selection: "OVER 9.5 runs", odds: "-102", result: "loss" },
        { league: "MLB", game: "Baltimore vs St Louis", selection: "Baltimore ML", odds: "-119", result: "loss" },
        { league: "NFL", game: "Buffalo vs Pittsburgh", selection: "Buffalo -3.5", result: "loss" },
      ],
      Shaun: [
        { league: "MLB", game: "Kansas City @ Toronto", selection: "NRFI", result: "loss" },
        { league: "MLB", game: "Milwaukee @ New York Mets", selection: "NRFI", result: "loss" },
        { league: "MLB", game: "Los Angeles Dodgers @ Atlanta", selection: "NRFI", result: "loss" },
      ],
      Aaron: [
        { league: "MLB", game: "Milwaukee @ New York Mets", selection: "Brewers ML", odds: "-210", result: "win" },
        { league: "MLB", game: "Atlanta vs Los Angeles Dodgers", selection: "UNDER 6.5 runs", odds: "-102", result: "win" },
        { league: "MLB", game: "Washington vs Colorado", selection: "Nationals ML", odds: "-122", result: "win" },
      ],
    },
  },
  {
    date: "2026-08-26",
    picks: {
      Dennis: [
        { league: "MLB", game: "Detroit vs Tampa Bay", selection: "Detroit ML", odds: "-116", result: "loss" },
        { league: "MLB", game: "Cleveland vs Los Angeles Angels", selection: "Cleveland ML", odds: "-135", result: "win" },
        { league: "MLB", game: "San Diego vs Pittsburgh", selection: "San Diego ML", odds: "-129", result: "win" },
      ],
      Shaun: [{ league: "MLB", game: "Milwaukee @ New York Mets", selection: "YRFI", result: "loss" }],
      Aaron: [
        { league: "MLB", game: "Philadelphia @ Seattle", selection: "Phillies ML", odds: "-108", result: "win" },
        { league: "MLB", game: "Chicago Cubs vs Arizona", selection: "OVER 8.5 runs", odds: "-118", result: "loss" },
        { league: "MLB", game: "Cleveland @ Los Angeles Angels", selection: "Guardians ML", odds: "-134", result: "win" },
      ],
    },
  },
  {
    date: "2026-08-25",
    picks: {
      Dennis: [
        { league: "MLB", game: "Cleveland vs Los Angeles Angels", selection: "Cleveland ML", odds: "-140", result: "win" },
        { league: "MLB", game: "Philadelphia vs Seattle", selection: "First 5 Innings UNDER 4.5", result: "win" },
        { league: "MLB", game: "San Diego vs Pittsburgh", selection: "San Diego ML", odds: "-123", result: "loss" },
      ],
      Shaun: [
        { league: "MLB", game: "Baltimore @ St Louis", selection: "NRFI", result: "win" },
        { league: "MLB", game: "Chicago Cubs @ Arizona", selection: "NRFI", result: "win" },
        { league: "MLB", game: "Houston @ New York Yankees", selection: "YRFI", result: "loss" },
        { league: "MLB", game: "Los Angeles Dodgers @ Atlanta", selection: "YRFI", result: "win" },
      ],
      Aaron: [
        { league: "MLB", game: "Tampa Bay @ Detroit", selection: "Rays ML", odds: "-126", result: "loss" },
        { league: "MLB", game: "Milwaukee @ New York Mets", selection: "Brewers ML", odds: "-158", result: "loss" },
        { league: "MLB", game: "Washington vs Colorado", selection: "Nationals ML", odds: "+130", result: "loss" },
      ],
    },
  },
  {
    date: "2026-08-24",
    picks: {
      Dennis: [
        { league: "MLB", game: "Tampa Bay vs Detroit", selection: "Tampa Bay ML", odds: "-130", result: "win" },
        { league: "MLB", game: "Washington vs Colorado", selection: "Washington ML", odds: "-185", result: "win" },
        { league: "MLB", game: "Minnesota vs Athletics", selection: "OVER 10.5 runs", odds: "-117", result: "win" },
      ],
      Shaun: [
        { league: "MLB", game: "Chicago Cubs @ Arizona", selection: "YRFI", result: "loss" },
        { league: "MLB", game: "Minnesota @ Athletics", selection: "YRFI", result: "win" },
      ],
      Aaron: [
        { league: "MLB", game: "San Diego vs Pittsburgh", selection: "Padres ML", odds: "-110", result: "loss" },
        { league: "MLB", game: "Cincinnati @ San Francisco", selection: "Reds ML", odds: "-161", result: "loss" },
        { league: "MLB", game: "Texas @ Chicago White Sox", selection: "Rangers ML", odds: "+115", result: "win" },
      ],
    },
  },
  {
    date: "2026-08-23",
    picks: {
      Dennis: [
        { league: "MLB", game: "Arizona vs Cincinnati", selection: "Arizona ML", odds: "-129", result: "win" },
        { league: "MLB", game: "San Diego vs Minnesota", selection: "San Diego ML", odds: "-136", result: "win" },
        { league: "MLB", game: "Seattle vs Chicago Cubs", selection: "Seattle ML", odds: "-101", result: "loss" },
      ],
      Shaun: [
        { league: "MLB", game: "San Francisco @ Boston", selection: "YRFI", result: "win" },
        { league: "MLB", game: "Tampa Bay @ Baltimore", selection: "YRFI", result: "loss" },
      ],
      Aaron: [
        { league: "MLB", game: "Kansas City vs Detroit", selection: "Royals ML", odds: "-102", result: "win" },
        { league: "MLB", game: "Minnesota @ San Diego", selection: "Twins ML", odds: "+118", result: "loss" },
        { league: "MLB", game: "Arizona vs Cincinnati", selection: "Diamondbacks ML", odds: "-135", result: "win" },
      ],
    },
  },
  {
    date: "2026-08-20",
    picks: {
      Dennis: [
        { league: "MLB", game: "St Louis vs Cincinnati", selection: "St Louis ML", odds: "-106", result: "win" },
        { league: "MLB", game: "Milwaukee vs Seattle", selection: "Milwaukee ML", odds: "-128", result: "win" },
        { league: "MLB", game: "Chicago White Sox vs Atlanta", selection: "Chicago White Sox ML", odds: "-102", result: "loss" },
      ],
      Shaun: [
        { league: "MLB", game: "St Louis @ Cincinnati", selection: "YRFI", result: "win" },
        { league: "MLB", game: "Atlanta @ Chicago White Sox", selection: "YRFI", result: "loss" },
      ],
      Aaron: [
        { league: "MLB", game: "Washington vs Texas", selection: "Nationals ML", odds: "+153", result: "loss" },
        { league: "MLB", game: "Houston vs Los Angeles Angels", selection: "Astros ML", odds: "-176", result: "loss" },
        { league: "MLB", game: "Chicago White Sox vs Atlanta", selection: "White Sox ML", odds: "-102", result: "loss" },
      ],
    },
  },
  {
    date: "2026-08-19",
    picks: {
      Dennis: [
        { league: "MLB", game: "Washington vs Texas", selection: "Washington ML", odds: "+120", result: "win" },
        { league: "MLB", game: "Kansas City vs Athletics", selection: "Kansas City ML", odds: "-158", result: "win" },
        { league: "MLB", game: "Miami vs Philadelphia", selection: "Miami ML", odds: "+121", result: "loss" },
      ],
      Shaun: [
        { league: "MLB", game: "Toronto @ Tampa Bay", selection: "NRFI", result: "loss" },
        { league: "MLB", game: "New York Yankees @ Baltimore", selection: "YRFI", result: "win" },
      ],
      Aaron: [
        { league: "MLB", game: "Minnesota vs Atlanta", selection: "Minnesota ML", odds: "-104", result: "win" },
        { league: "MLB", game: "Cleveland vs San Francisco", selection: "Cleveland ML", odds: "-210", result: "loss" },
        { league: "MLB", game: "Milwaukee vs Seattle", selection: "Milwaukee ML", odds: "-118", result: "loss" },
      ],
    },
  },
  {
    date: "2026-08-18",
    picks: {
      Dennis: [
        { league: "MLB", game: "St Louis vs Cincinnati", selection: "St Louis ML", result: "win" },
        { league: "MLB", game: "Detroit vs Pittsburgh", selection: "Detroit ML", result: "loss" },
        { league: "MLB", game: "Kansas City vs Athletics", selection: "Kansas City ML", result: "win" },
      ],
      Shaun: [
        { league: "MLB", game: "Seattle @ Milwaukee", selection: "NRFI", result: "loss" },
        { league: "MLB", game: "Arizona @ Boston", selection: "YRFI", result: "win" },
        { league: "MLB", game: "Miami @ Philadelphia", selection: "YRFI", result: "win" },
      ],
      Aaron: [
        { league: "MLB", game: "Cleveland vs San Francisco", selection: "Cleveland ML", result: "win" },
        { league: "MLB", game: "Kansas City vs Athletics", selection: "Kansas City ML", result: "win" },
        { league: "MLB", game: "Chicago Cubs vs Chicago White Sox", selection: "Chicago Cubs ML", result: "win" },
      ],
    },
  },
  {
    date: "2026-08-17",
    picks: {
      Dennis: [
        { league: "MLB", game: "Baltimore @ Tampa Bay", selection: "OVER 7.5 runs", result: "win" },
        { league: "MLB", selection: "New York Mets ML", odds: "-115", result: "win" },
      ],
      Shaun: [{ league: "MLB", game: "Miami @ Philadelphia", selection: "NRFI", result: "win" }],
      Aaron: [
        { league: "MLB", selection: "Pirates ML", odds: "-110", result: "loss" },
        { league: "MLB", selection: "Padres ML", odds: "+100", result: "loss" },
        { league: "MLB", selection: "Tampa Bay ML", odds: "-167", result: "win" },
      ],
    },
  },
  {
    date: "2026-08-16",
    picks: {
      Dennis: [
        { league: "MLB", game: "Baltimore @ Tampa Bay", selection: "OVER 7.5 runs", result: "win" },
        { league: "MLB", selection: "Boston ML", odds: "-120", result: "loss" },
        { league: "MLB", selection: "San Diego ML", odds: "-105", result: "win" },
      ],
      Shaun: [
        { league: "MLB", game: "Atlanta @ Arizona", selection: "YRFI", result: "loss" },
        { league: "MLB", game: "Chicago @ St Louis", selection: "YRFI", result: "win" },
        { league: "MLB", game: "Texas @ Athletics", selection: "YRFI", result: "loss" },
      ],
      Aaron: [
        { league: "MLB", selection: "Cincinnati ML", odds: "+105", result: "loss" },
        { league: "MLB", selection: "Washington ML", odds: "+140", result: "loss" },
      ],
    },
  },
];
