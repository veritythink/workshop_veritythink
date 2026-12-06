/* Summer McIntosh page data. Hand-curated and cited; every number was checked against the sources listed in SWIM_DATA.sources. */
var SWIM_DATA = {
  meta: { through: "December 5, 2026 (U.S. Open, Austin)", checked: "December 6, 2026" },
  events: {
    fly200: {
      name: "200 m butterfly", tab: "200 fly",
      wr: "2:01.65", wrDate: "July 5, 2026", wrMeet: "Canadian Trials, Montreal",
      prev: "Liu Zige (CHN), 2:01.81, October 2009, the oldest record in women's swimming",
      story: "The record she wanted most. She missed it by 0.18 seconds at the 2025 Worlds, took it back at home in July 2026, and ended the last record left from the supersuit era.",
      lengthM: 50, seg: 50,
      swims: [
        { name: "McIntosh 2026", short: "2026", color: "#d73a42", lane: 4, splits: [27.45, 58.21, 89.73, 121.65], note: "World record, Montreal" },
        { name: "McIntosh 2025", short: "2025", color: "#6b7fb3", lane: 5, splits: [27.22, 58.41, 90.00, 121.99], note: "World Championships, Singapore" },
        { name: "Liu Zige 2009", short: "Liu", color: "#17181e", lane: 3, splits: [27.19, 58.08, 90.20, 121.81], note: "Former world record, 2009" }
      ],
      replayNote: "Split data: SwimSwam. The same three swims, 50 m at a time. McIntosh in 2026 was behind Liu at the 50 and the 100, then took 0.6 seconds out of her on the third length and led at the 150. Stroke counts, 2026: 21, 24, 24, 25.",
      prog: {
        title: "The chase, season by season",
        note: "Her winning (or record) time in the 200 fly at each major meet. The dashed line is Liu Zige's old record, 2:01.81.",
        ref: { v: 121.81, label: "Liu 2009, 2:01.81" },
        pts: [["2022 Worlds", 125.20, "med"], ["2023 Worlds", 124.06, "med"], ["Paris 2024", 123.03, "med"], ["2025 Trials", 122.26, "other"], ["2025 Worlds", 121.99, "med"], ["2026 Trials", 121.65, "wr"]]
      }
    },
    im400: {
      name: "400 m individual medley", tab: "400 IM",
      wr: "4:23.65", wrDate: "June 11, 2025", wrMeet: "Canadian Trials, Victoria",
      prev: "Her own 4:24.38 (Canadian Trials, 2024). She first took this record in 2023.",
      story: "Her signature race: three world titles, Olympic gold in Paris, and a record she has lowered three times.",
      lengthM: 50, seg: 100,
      segLabels: ["Fly", "Back", "Breast", "Free"],
      swims: [
        { name: "McIntosh 2025", short: "2025 WR", color: "#d73a42", lane: 4, splits: [59.18, 125.31, 203.33, 263.65], note: "World record, Victoria" },
        { name: "McIntosh 2024", short: "2024 WR", color: "#6b7fb3", lane: 5, splits: [59.18, 126.30, 203.43, 264.38], note: "Former record, Canadian Trials" },
        { name: "Paris 2024", short: "Paris", color: "#17181e", lane: 3, splits: [58.50, 125.59, 204.95, 267.71], note: "Olympic gold" }
      ],
      replayNote: "Split data: Swimming World. Only the four 100 m stroke legs are published, so each swimmer moves at an even speed within a leg. She went out fastest in Paris and paid for it on the breaststroke and the last length; in 2025 the backstroke leg did the work.",
      prog: {
        title: "Her 400 IM, meet by meet",
        note: "Winning or record time at each major meet. The dashed line is her world record, 4:23.65.",
        ref: { v: 263.65, label: "World record, 4:23.65" },
        pts: [["2022 Worlds", 272.04, "med"], ["2023 Worlds", 267.11, "med"], ["2024 Trials", 264.38, "wr"], ["Paris 2024", 267.71, "med"], ["2025 Trials", 263.65, "wr"], ["2025 Worlds", 265.78, "med"], ["2026 Pan Pacs", 268.01, "med"], ["Dec 2026 U.S. Open", 268.40, "other"]]
      }
    },
    free400: {
      name: "400 m freestyle", tab: "400 free",
      wr: "3:54.18", wrDate: "June 7, 2025", wrMeet: "Canadian Trials, Victoria",
      prev: "Ariarne Titmus (AUS), 3:55.38, July 2023. McIntosh had held it at 3:56.08 before that.",
      story: "The Titmus and Ledecky event. She took the record back in 2025 and beat Ledecky again in Austin this week.",
      lengthM: 50, seg: 50,
      swims: [
        { name: "McIntosh 2025", short: "2025 WR", color: "#d73a42", lane: 4, splits: [27.22, 56.95, 86.56, 116.42, 146.04, 175.65, 205.12, 234.18], note: "World record, Victoria" },
        { name: "Titmus 2023", short: "Titmus", color: "#2f9a69", lane: 5, splits: [27.56, 56.92, 86.92, 116.94, 147.13, 176.90, 206.51, 235.38], note: "Former record, Fukuoka" },
        { name: "McIntosh 2023", short: "2023 WR", color: "#17181e", lane: 3, splits: [27.34, 56.46, 86.11, 115.91, 145.56, 175.84, 206.10, 236.08], note: "Her first record, Toronto" }
      ],
      replayNote: "Split data: Swimming World. In 2023 she went out very fast and faded; in 2025 she was half a second slower at 200 m and came home in 1:57.76, with a 29.06 on the last 50.",
      prog: {
        title: "Her 400 free, meet by meet",
        note: "Winning, record or medal time. The dashed line is her world record, 3:54.18. At the 2026 Pan Pacs she finished ninth in the heats (4:08.56) and missed the final.",
        ref: { v: 234.18, label: "World record, 3:54.18" },
        pts: [["2022 Worlds", 239.39, "med"], ["2023 Trials", 236.08, "wr"], ["Paris 2024", 238.37, "med"], ["2025 Trials", 234.18, "wr"], ["2025 Worlds", 236.26, "med"], ["Dec 2026 U.S. Open", 238.97, "other"]]
      }
    },
    im200: {
      name: "200 m individual medley", tab: "200 IM",
      wr: "2:05.70", wrDate: "June 9, 2025", wrMeet: "Canadian Trials, Victoria",
      prev: "Katinka Hosszu (HUN), 2:06.12, August 2015. The first sub-2:06 ever.",
      story: "The event she calls a sprint where there is no room for a mistake. Olympic champion in 2024, world champion in 2025, and a 0.02-second silver at this summer's Pan Pacs.",
      lengthM: 50, seg: 50,
      swims: [],
      replayNote: "",
      prog: {
        title: "Her 200 IM, meet by meet",
        note: "Winning or record time. The dashed line is her world record, 2:05.70.",
        ref: { v: 125.70, label: "World record, 2:05.70" },
        pts: [["2022 Commonwealth", 128.70, "med"], ["Paris 2024", 126.56, "med"], ["2025 Trials", 125.70, "wr"], ["2025 Worlds", 126.69, "med"]]
      }
    }
  },
  /* Honest gaps: no replay for the 200 IM yet (only one source for its splits). */
  shelf: [
    ["200 m butterfly", "2:01.65", "Jul 5, 2026", "Canadian Trials, Montreal", "Liu Zige 2:01.81 (2009)"],
    ["400 m freestyle", "3:54.18", "Jun 7, 2025", "Canadian Trials, Victoria", "Ariarne Titmus 3:55.38 (2023)"],
    ["200 m medley", "2:05.70", "Jun 9, 2025", "Canadian Trials, Victoria", "Katinka Hosszu 2:06.12 (2015)"],
    ["400 m medley", "4:23.65", "Jun 11, 2025", "Canadian Trials, Victoria", "Her own 4:24.38 (2024)"]
  ],
  log: [
    { meet: "Tokyo 2020 Olympics", when: "2021", rows: [["4th", "400 free", "4:02.42 (age 14)"]] },
    { meet: "World Championships, Budapest", when: "2022", rows: [["Gold", "200 fly", "2:05.20"], ["Gold", "400 IM", "4:32.04"], ["Silver", "400 free", "3:59.39"]] },
    { meet: "World Championships, Fukuoka", when: "2023", rows: [["Gold", "200 fly", "2:04.06"], ["Gold", "400 IM", "4:27.11"], ["Bronze", "200 free", "1:53.65"]] },
    { meet: "Paris 2024 Olympics", when: "2024", rows: [["Gold", "400 IM", "4:27.71"], ["Gold", "200 fly", "2:03.03 (OR)"], ["Gold", "200 IM", "2:06.56 (OR)"], ["Silver", "400 free", "3:58.37"]] },
    { meet: "World Championships, Singapore", when: "2025", rows: [["Gold", "400 free", "3:56.26"], ["Gold", "200 IM", "2:06.69"], ["Gold", "200 fly", "2:01.99 (CR)"], ["Gold", "400 IM", "4:25.78 (CR)"], ["Bronze", "800 free", "8:07.29"]] },
    { meet: "Canadian Trials, Montreal", when: "Jul 2026", rows: [["Gold", "200 fly", "2:01.65 (WR)"], ["Gold", "400 IM", "won, then withdrew (illness)"]] },
    { meet: "Pan Pacific Championships, Irvine", when: "Aug 2026", rows: [["Silver", "200 free", "1:53.86"], ["Gold", "400 IM", "4:28.01 (CR)"], ["Silver", "200 IM", "0.02 behind"], ["9th", "400 free heats", "4:08.56, missed the final"]] },
    { meet: "U.S. Open, Austin", when: "Dec 2026", rows: [["Gold", "400 free", "3:58.97 (Ledecky 3:59.17)"], ["Gold", "400 IM", "4:28.40 (championship record)"]] }
  ],
  sources: [
    ["Liu Zige breaking-record swim, splits, stroke counts", "https://swimswam.com/analyzing-summer-mcintoshs-stunning-200-fly-world-record-swim-race-video/"],
    ["200 fly world record, July 2026", "https://www.worldaquatics.com/news/4532555/summer-mcintosh-conquers-the-once-unbreakable-200m-butterfly-world-record"],
    ["400 IM splits (2025, 2024, Paris)", "https://www.swimmingworldmagazine.com/news/canadian-trials-summer-mcintosh-caps-meet-with-400-im-world-record-423-65/"],
    ["400 free splits (2023, 2025)", "https://www.swimmingworldmagazine.com/news/flash-summer-mcintosh-destroys-400-free-world-record-with-354-18/"],
    ["Four world records at once", "https://www.swimmingworldmagazine.com/news/summer-mcintosh-is-first-swimmer-since-sarah-sjostrom-to-own-four-world-records-simultaneously/"],
    ["Pan Pacs 200 free", "https://swimswam.com/2026-pan-pacific-championships-day-1-finals-live-recap/"],
    ["Pan Pacs 400 IM", "https://www.swimming.ca/blog/summer-mcintosh-takes-pan-pacific-championship-gold-in-record-fashion-canadian-women-team-up-for-relay-bronze/"],
    ["U.S. Open 400 free", "https://www.cbc.ca/sports/olympics/summer/aquatics/swimming/us-open-championships-austin-texas-recap-9.7447598"],
    ["U.S. Open 400 IM", "https://www.sportsnet.ca/olympics/article/canadas-mcintosh-breaks-own-championship-record-at-u-s-open/"],
    ["200 IM record", "https://www.swimmingworldmagazine.com/news/flash-summer-mcintosh-sets-200-im-record-205-70/"],
    ["Meet results and medals", "https://en.wikipedia.org/wiki/Summer_McIntosh"],
    ["2027 Worlds, Budapest", "https://en.wikipedia.org/wiki/Swimming_at_the_2027_World_Aquatics_Championships"]
  ]
};
