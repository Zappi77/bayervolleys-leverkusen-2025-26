const teamBadges = {
  "DSHS SnowTrex Köln": {
    "short": "DSK",
    "color": "#0D6FB8",
    "text": "#FFFFFF"
  },
  "Eintracht Spontent Düsseldorf": {
    "short": "ESD",
    "color": "#343434",
    "text": "#FFFFFF"
  },
  "ESA Grimma Volleys": {
    "short": "EGV",
    "color": "#C3C3C3",
    "text": "#111111"
  },
  "BayerVolleys Leverkusen": {
    "short": "BVL",
    "color": "#343434",
    "text": "#FFFFFF"
  },
  "NawaRo Straubing": {
    "short": "STR",
    "color": "#EE7101",
    "text": "#FFFFFF"
  },
  "Neuseenland-Volleys Markkleeberg": {
    "short": "NVM",
    "color": "#65B32E",
    "text": "#FFFFFF"
  },
  "Sparkassen Wildcats Stralsund": {
    "short": "SWS",
    "color": "#343434",
    "text": "#FFFFFF"
  },
  "TV Planegg-Krailling": {
    "short": "TVP",
    "color": "#A4CFA1",
    "text": "#111111"
  },
  "TV Waldgirmes": {
    "short": "TVW",
    "color": "#3898CF",
    "text": "#FFFFFF"
  },
  "VCO Dresden": {
    "short": "VCO",
    "color": "#009CD0",
    "text": "#FFFFFF"
  },
  "VfL Oythe": {
    "short": "OYT",
    "color": "#E31825",
    "text": "#FFFFFF"
  },
  "Rote Raben Vilsbiburg": {
    "short": "RRV",
    "color": "#E20010",
    "text": "#FFFFFF"
  },
  "BBSC Berlin": {
    "short": "BER",
    "color": "#D70079",
    "text": "#FFFFFF"
  },
  "TV Dingolfing": {
    "short": "TVD",
    "color": "#E0B187",
    "text": "#111111"
  },
  "TV Hörde": {
    "short": "TVH",
    "color": "#111111",
    "text": "#FFFFFF"
  }
};

const teamProfileUrls = {
  "DSHS SnowTrex Köln": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776308895",
  "Eintracht Spontent Düsseldorf": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776311815",
  "ESA Grimma Volleys": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776308803",
  "BayerVolleys Leverkusen": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776308933",
  "NawaRo Straubing": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776308823",
  "Neuseenland-Volleys Markkleeberg": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309559",
  "Sparkassen Wildcats Stralsund": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309386",
  "TV Planegg-Krailling": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309673",
  "TV Waldgirmes": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309795",
  "VCO Dresden": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309105",
  "VfL Oythe": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776308853",
  "Rote Raben Vilsbiburg": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309082",
  "BBSC Berlin": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776308987",
  "TV Dingolfing": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309004",
  "TV Hörde": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309275"
};

const teamLogoUrls = {
  "DSHS SnowTrex Köln": "https://www.volleyball-bundesliga.de/uploads/9d7057ef-e7c8-4d41-9c70-3efce1b653a3/DSHS+SnowTrex+K%C3%B6ln.png",
  "BBSC Berlin": "https://www.volleyball-bundesliga.de/uploads/131fc503-06e0-4f69-a475-84adf278b0d9/BBSC+Berlin.png",
  "BayerVolleys Leverkusen": "https://www.volleyball-bundesliga.de/uploads/bb11fe67-9f40-49ed-a42f-1e99316dadf9/Bayer+Leverkusen.png",
  "ESA Grimma Volleys": "https://www.volleyball-bundesliga.de/uploads/e1c6edbd-64a5-4055-8f01-28c03e70f558/ESA+Grimma+Volleys_kreis.png",
  "Eintracht Spontent Düsseldorf": "https://www.volleyball-bundesliga.de/uploads/11eb6af6-6268-4767-8c60-813b6161d2fc/Eintracht+Spontent_Kreis.png",
  "TV Hörde": "https://www.volleyball-bundesliga.de/uploads/0a049112-a6b6-49b9-8e9d-38f09c907cb7/TV+H%C3%B6rde.png",
  "VfL Oythe": "https://www.volleyball-bundesliga.de/uploads/10c17d7b-d082-4d7d-a4e0-f1d800544ff8/oythe.png",
  "NawaRo Straubing": "https://www.volleyball-bundesliga.de/uploads/825c2558-e734-45c0-a93d-261df75fb4c3/Straubing.png",
  "Neuseenland-Volleys Markkleeberg": "https://www.volleyball-bundesliga.de/uploads/befce1b4-d568-4ffd-928a-d351be3301eb/Neuseenland-Volleys+Markkleeberg.png",
  "Rote Raben Vilsbiburg": "https://www.volleyball-bundesliga.de/uploads/19de3821-7526-4e46-a0b9-9cd60bf0535e/Vilsbiburg.png",
  "Sparkassen Wildcats Stralsund": "https://www.volleyball-bundesliga.de/uploads/edc53223-6279-497b-8f0c-a3b2bf93eed8/Sparkassen+Wildcats+Stralsund.png",
  "TV Dingolfing": "https://www.volleyball-bundesliga.de/uploads/b87f5e38-7eb4-4966-84a1-be0e4839f151/TV+Dingolfing.png",
  "TV Planegg-Krailling": "https://www.volleyball-bundesliga.de/uploads/c44d2e47-3206-4312-ac8e-067faff3ac85/Planegg-Krailling_Kreis.png",
  "TV Waldgirmes": "https://www.volleyball-bundesliga.de/uploads/89cb6afe-a0c8-4c30-a4c6-34cbe79176aa/TV_Waldgirmes_kreis.png",
  "VCO Dresden": "https://www.volleyball-bundesliga.de/uploads/33ebca47-ee88-4505-80a3-8f625a651bdc/Dresden.png"
};

const youtubeViewsDate = "25.06.2026";

const youtubeViews = {
  "3003": 1594,
  "3010": 1763,
  "3017": 2146,
  "3022": 1251,
  "3031": 1460,
  "3041": 1076,
  "3053": 3442,
  "3057": 976,
  "3066": 1095,
  "3077": 656,
  "3080": 1064,
  "3089": 1058,
  "3094": 1329,
  "3101": 1126,
  "3108": 762,
  "3113": 1072,
  "3122": 970,
  "3132": 906,
  "3136": 1011,
  "3144": 1795,
  "3148": 834,
  "3157": 920,
  "3168": 1141,
  "3171": 1243,
  "3180": 1888,
  "3187": 977,
  "3201": 1742
};

const finalStandingsSource = "VBL-Tabelle, Stand 06.05.2026";

const finalStandings = {
  "overall": [
    {
      "rank": 1,
      "team": "Rote Raben Vilsbiburg",
      "played": 28,
      "wins": 26,
      "sets": "80:11",
      "balls": "2215:1651",
      "points": 79
    },
    {
      "rank": 2,
      "team": "NawaRo Straubing",
      "played": 28,
      "wins": 24,
      "sets": "76:28",
      "balls": "2439:1973",
      "points": 72
    },
    {
      "rank": 3,
      "team": "VfL Oythe",
      "played": 28,
      "wins": 24,
      "sets": "75:32",
      "balls": "2485:2184",
      "points": 69
    },
    {
      "rank": 4,
      "team": "TV Planegg-Krailling",
      "played": 28,
      "wins": 22,
      "sets": "71:30",
      "balls": "2327:2023",
      "points": 63
    },
    {
      "rank": 5,
      "team": "VCO Dresden",
      "played": 28,
      "wins": 17,
      "sets": "65:45",
      "balls": "2422:2341",
      "points": 52
    },
    {
      "rank": 6,
      "team": "DSHS SnowTrex Köln",
      "played": 28,
      "wins": 15,
      "sets": "56:52",
      "balls": "2357:2400",
      "points": 45
    },
    {
      "rank": 7,
      "team": "BayerVolleys Leverkusen",
      "played": 28,
      "wins": 15,
      "sets": "55:53",
      "balls": "2358:2293",
      "points": 44
    },
    {
      "rank": 8,
      "team": "TV Waldgirmes",
      "played": 28,
      "wins": 14,
      "sets": "54:49",
      "balls": "2258:2248",
      "points": 42
    },
    {
      "rank": 9,
      "team": "ESA Grimma Volleys",
      "played": 28,
      "wins": 13,
      "sets": "49:59",
      "balls": "2282:2309",
      "points": 35
    },
    {
      "rank": 10,
      "team": "Sparkassen Wildcats Stralsund",
      "played": 28,
      "wins": 11,
      "sets": "49:63",
      "balls": "2332:2464",
      "points": 35
    },
    {
      "rank": 11,
      "team": "Eintracht Spontent Düsseldorf",
      "played": 28,
      "wins": 9,
      "sets": "43:67",
      "balls": "2284:2456",
      "points": 27
    },
    {
      "rank": 12,
      "team": "Neuseenland-Volleys Markkleeberg",
      "played": 28,
      "wins": 7,
      "sets": "34:70",
      "balls": "2128:2386",
      "points": 21
    },
    {
      "rank": 13,
      "team": "TV Dingolfing",
      "played": 28,
      "wins": 5,
      "sets": "32:75",
      "balls": "2134:2493",
      "points": 18
    },
    {
      "rank": 14,
      "team": "TV Hörde",
      "played": 28,
      "wins": 4,
      "sets": "26:77",
      "balls": "2067:2405",
      "points": 16
    },
    {
      "rank": 15,
      "team": "BBSC Berlin",
      "played": 28,
      "wins": 4,
      "sets": "24:78",
      "balls": "1968:2430",
      "points": 12
    }
  ],
  "home": [
    {
      "rank": 1,
      "team": "Rote Raben Vilsbiburg",
      "played": 14,
      "wins": 14,
      "sets": "42:3",
      "balls": "1108:803",
      "points": 42
    },
    {
      "rank": 2,
      "team": "VfL Oythe",
      "played": 14,
      "wins": 13,
      "sets": "41:10",
      "balls": "1229:1000",
      "points": 40
    },
    {
      "rank": 3,
      "team": "NawaRo Straubing",
      "played": 14,
      "wins": 11,
      "sets": "37:15",
      "balls": "1215:1018",
      "points": 35
    },
    {
      "rank": 4,
      "team": "TV Planegg-Krailling",
      "played": 14,
      "wins": 11,
      "sets": "34:15",
      "balls": "1121:975",
      "points": 31
    },
    {
      "rank": 5,
      "team": "VCO Dresden",
      "played": 14,
      "wins": 8,
      "sets": "32:24",
      "balls": "1243:1190",
      "points": 24
    },
    {
      "rank": 6,
      "team": "BayerVolleys Leverkusen",
      "played": 14,
      "wins": 8,
      "sets": "31:26",
      "balls": "1245:1165",
      "points": 24
    },
    {
      "rank": 7,
      "team": "TV Waldgirmes",
      "played": 14,
      "wins": 8,
      "sets": "28:24",
      "balls": "1143:1119",
      "points": 23
    },
    {
      "rank": 8,
      "team": "Sparkassen Wildcats Stralsund",
      "played": 14,
      "wins": 7,
      "sets": "29:28",
      "balls": "1205:1241",
      "points": 21
    },
    {
      "rank": 9,
      "team": "DSHS SnowTrex Köln",
      "played": 14,
      "wins": 7,
      "sets": "27:28",
      "balls": "1162:1199",
      "points": 20
    },
    {
      "rank": 10,
      "team": "ESA Grimma Volleys",
      "played": 14,
      "wins": 7,
      "sets": "27:28",
      "balls": "1201:1165",
      "points": 19
    },
    {
      "rank": 11,
      "team": "Eintracht Spontent Düsseldorf",
      "played": 14,
      "wins": 5,
      "sets": "25:30",
      "balls": "1196:1187",
      "points": 18
    },
    {
      "rank": 12,
      "team": "TV Dingolfing",
      "played": 14,
      "wins": 5,
      "sets": "20:33",
      "balls": "1078:1210",
      "points": 14
    },
    {
      "rank": 13,
      "team": "TV Hörde",
      "played": 14,
      "wins": 4,
      "sets": "17:35",
      "balls": "1093:1199",
      "points": 13
    },
    {
      "rank": 14,
      "team": "Neuseenland-Volleys Markkleeberg",
      "played": 14,
      "wins": 4,
      "sets": "16:34",
      "balls": "1023:1145",
      "points": 11
    },
    {
      "rank": 15,
      "team": "BBSC Berlin",
      "played": 14,
      "wins": 2,
      "sets": "12:38",
      "balls": "983:1195",
      "points": 7
    }
  ],
  "away": [
    {
      "rank": 1,
      "team": "NawaRo Straubing",
      "played": 14,
      "wins": 13,
      "sets": "39:13",
      "balls": "1224:955",
      "points": 37
    },
    {
      "rank": 2,
      "team": "Rote Raben Vilsbiburg",
      "played": 14,
      "wins": 12,
      "sets": "38:8",
      "balls": "1107:848",
      "points": 37
    },
    {
      "rank": 3,
      "team": "TV Planegg-Krailling",
      "played": 14,
      "wins": 11,
      "sets": "37:15",
      "balls": "1206:1048",
      "points": 32
    },
    {
      "rank": 4,
      "team": "VfL Oythe",
      "played": 14,
      "wins": 11,
      "sets": "34:22",
      "balls": "1256:1184",
      "points": 29
    },
    {
      "rank": 5,
      "team": "VCO Dresden",
      "played": 14,
      "wins": 9,
      "sets": "33:21",
      "balls": "1179:1151",
      "points": 28
    },
    {
      "rank": 6,
      "team": "DSHS SnowTrex Köln",
      "played": 14,
      "wins": 8,
      "sets": "29:24",
      "balls": "1195:1201",
      "points": 25
    },
    {
      "rank": 7,
      "team": "BayerVolleys Leverkusen",
      "played": 14,
      "wins": 7,
      "sets": "24:27",
      "balls": "1113:1128",
      "points": 20
    },
    {
      "rank": 8,
      "team": "TV Waldgirmes",
      "played": 14,
      "wins": 6,
      "sets": "26:25",
      "balls": "1115:1129",
      "points": 19
    },
    {
      "rank": 9,
      "team": "ESA Grimma Volleys",
      "played": 14,
      "wins": 6,
      "sets": "22:31",
      "balls": "1081:1144",
      "points": 16
    },
    {
      "rank": 10,
      "team": "Sparkassen Wildcats Stralsund",
      "played": 14,
      "wins": 4,
      "sets": "20:35",
      "balls": "1127:1223",
      "points": 14
    },
    {
      "rank": 11,
      "team": "Neuseenland-Volleys Markkleeberg",
      "played": 14,
      "wins": 3,
      "sets": "18:36",
      "balls": "1105:1241",
      "points": 10
    },
    {
      "rank": 12,
      "team": "Eintracht Spontent Düsseldorf",
      "played": 14,
      "wins": 4,
      "sets": "18:37",
      "balls": "1088:1269",
      "points": 9
    },
    {
      "rank": 13,
      "team": "BBSC Berlin",
      "played": 14,
      "wins": 2,
      "sets": "12:40",
      "balls": "985:1235",
      "points": 5
    },
    {
      "rank": 14,
      "team": "TV Dingolfing",
      "played": 14,
      "wins": 0,
      "sets": "12:42",
      "balls": "1056:1283",
      "points": 4
    },
    {
      "rank": 15,
      "team": "TV Hörde",
      "played": 14,
      "wins": 0,
      "sets": "9:42",
      "balls": "974:1206",
      "points": 3
    }
  ]
};

const playerProfileUrls = {
  "Tessa Müller": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=750792399",
  "Tara Fröhlich": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309386&userId=762405115",
  "Valbona Ismaili": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308823&userId=158916735",
  "Marian Mischo": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=685843413",
  "Betty Lange": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=760515890",
  "Elisabeth Kettenbach": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=59149633",
  "Melanie Gosmann": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308895&userId=9969466",
  "Cheyenne Dolarian Hlady": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=777954890",
  "Isabelle Rosmus": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309275&userId=59175232",
  "Isabel Schneider": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=6534",
  "Lena Rößler": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=9573817",
  "Meghan Barthel": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308803&userId=22354682",
  "Hannah Mohr": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776311815&userId=767092260",
  "Leonie Amann": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=70434234",
  "Svenja Enning": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=29160657",
  "Annelis Lotte Denise Tyws": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308853&userId=767172913",
  "Bianka Werner": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309559&userId=744825380",
  "Maja Felber": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309105&userId=765149933",
  "Cara Beine": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=771435747",
  "Jeannette Huskic": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309082&userId=745078242",
  "Gesa Brandstrup": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309386&userId=752329134",
  "Annalena Grätz": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308987&userId=9117",
  "Theresa Barner": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308823&userId=750792046",
  "Joana Huber": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=762602031",
  "Marina Müller": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308895&userId=743082989",
  "Samira Winkler": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=760887548",
  "Viktoria Dörschug": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=632409488",
  "Emma Neukirchen": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309275&userId=771345481",
  "Emilia Schaarschmidt": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309105&userId=767229256",
  "Emma Carlotta Dogu": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=685275014",
  "Georgia McGovern": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308853&userId=777895387",
  "Sarah Overländer": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=9573813",
  "Franziska Nitsche": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309559&userId=9958921",
  "Alayna Beth Crabtree": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309082&userId=778056865",
  "Clara Wübbeke": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=678885032",
  "Hanna Christin Lengkey": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308987&userId=772060842"
};

const gameSummaries = {
  "3003": [
    "Leverkusen gewann Heimspiel in der Ostermann-Arena gegen Sparkassen Wildcats Stralsund mit 3:0 nach Sätzen.",
    "Zweitliga-Team von Dirk Sauermann siegt ohne zwei Leistungsträgerinnen 3:0",
    "Als Artikelquelle ist \"Volleys lassen ihr Potenzial aufblitzen\" aus den VBL-Spieldetails verlinkt."
  ],
  "3010": [
    "Leverkusen gewann Auswärtsspiel in der turmair Volleyballarena gegen NawaRo Straubing mit 3:2 nach Sätzen.",
    "Beim hart erkämpften 3:2 in Straubing wird Marian Mischo zur wertvollsten Spielerin gewählt",
    "Als Artikelquelle ist \"Volleys jubeln nach 145 Minuten\" aus den VBL-Spieldetails verlinkt."
  ],
  "3017": [
    "Leverkusen gewann Heimspiel in der Ostermann-Arena gegen TV Planegg-Krailling mit 3:2 nach Sätzen.",
    "Der TV Planegg-Krailling verliert in einem umkämpften Spiel im Tiebreak gegen die BayerVolleys Leverkusen (25:18, 18:25, 22:25, 25:20, 15:9).",
    "Als Artikelquelle ist \"Tiebreak-Niederlage in Leverkusen\" aus den VBL-Spieldetails verlinkt."
  ],
  "3022": [
    "Leverkusen gewann Auswärtsspiel in der Deutsche Sporthochschule Köln, Halle 22 gegen DSHS SnowTrex Köln mit 3:1 nach Sätzen.",
    "Der Zweitligist setzt sich 3:1 gegen SnowTrex Köln durch",
    "Als Artikelquelle ist \"Volleys feiern souveränen Derbyerfolg\" aus den VBL-Spieldetails verlinkt."
  ],
  "3031": [
    "Leverkusen gewann Heimspiel in der Ostermann-Arena gegen TV Dingolfing mit 3:2 nach Sätzen.",
    "Zweimal in fünf Sätzen unterlag der TV Dingolfing bei seinem ersten Doppel-Auswärts-Wochenende in Hörde und Leverkusen. Dennoch waren die \"Dingos\" mit den beiden gewonnen Punkten zufrieden.",
    "Als Artikelquelle ist \"Zwei Fünf-Satz-Niederlagen\" aus den VBL-Spieldetails verlinkt."
  ],
  "3041": [
    "Leverkusen gewann Auswärtsspiel in der Sporthalle Phoenix (Hörde III) gegen TV Hörde mit 3:0 nach Sätzen.",
    "Drei Punkte waren das Ziel der BayerVolleys im Duell mit dem TV Hörde",
    "Als Artikelquelle ist \"Volleys geraten nur kurz in Schwierigkeite\" aus den VBL-Spieldetails verlinkt."
  ],
  "3045": [
    "Leverkusen verlor Heimspiel in der Ostermann-Arena gegen ESA Grimma Volleys mit 2:3 nach Sätzen.",
    "Zweitliga-Team leidet beim 2:3 unter einer von mehreren Ausfällen geprägten Woche",
    "Als Artikelquelle ist \"Volleys fehlt gegen Grimma der Rhythmus\" aus den VBL-Spieldetails verlinkt."
  ],
  "3053": [
    "Leverkusen verlor Auswärtsspiel in der DH Brinckmannstraße, Hulda Pankok gegen Eintracht Spontent Düsseldorf mit 0:3 nach Sätzen.",
    "Zweiligateam fehlt beim 0:3 in Düsseldorf unter Ausfällen und Problemen beim Training",
    "Als Artikelquelle ist \"Volleys fehlt in Düsseldorf der Rhythmus\" aus den VBL-Spieldetails verlinkt."
  ],
  "3057": [
    "Leverkusen verlor Auswärtsspiel in der Sporthalle der Lahntalschule Atzbach gegen TV Waldgirmes mit 1:3 nach Sätzen.",
    "Zweitliga-Team von Trainer Dirk Sauermann fehlt beim 1:3 gegen den Aufsteiger die Konstanz",
    "Als Artikelquelle ist \"Volleys unterliegen Waldgirmes\" aus den VBL-Spieldetails verlinkt."
  ],
  "3066": [
    "Leverkusen verlor Heimspiel in der Ostermann-Arena gegen VfL Oythe mit 2:3 nach Sätzen.",
    "Diese Partie der BayerVolleys wird wohl in die hiesigen Volleyballgeschichtsbücher eingehen.",
    "Als Artikelquelle ist \"Denkwürdiges Volleyballmatch in Leverkusen\" aus den VBL-Spieldetails verlinkt."
  ],
  "3077": [
    "Leverkusen gewann Auswärtsspiel in der Neuseenlandhalle gegen Neuseenland-Volleys Markkleeberg mit 3:0 nach Sätzen.",
    "Team von Trainer Dirk Sauermann feiert souveränes 3:0 in Markkleeberg",
    "Als Artikelquelle ist \"Volleys kontrollieren die Partie\" aus den VBL-Spieldetails verlinkt."
  ],
  "3080": [
    "Leverkusen verlor Heimspiel in der Ostermann-Arena gegen Rote Raben Vilsbiburg mit 0:3 nach Sätzen.",
    "Zweitliga-Team von Coach Dirk Sauermann unterliegt Dresden und Vilsbiburg jeweils 0:3",
    "Als Artikelquelle ist \"Volleys kommen nicht in Schwung\" aus den VBL-Spieldetails verlinkt."
  ],
  "3089": [
    "Leverkusen gewann Auswärtsspiel in der Sporthalle Hämmerlingstraße gegen BBSC Berlin mit 3:1 nach Sätzen.",
    "Zweitliga-Team unterliegt in Stralsund 0:3 und gewinnt in Berlin mit 3:1 Sätzen",
    "Als Artikelquelle ist \"Sieg und Niederlage für die Volleys\" aus den VBL-Spieldetails verlinkt."
  ],
  "3094": [
    "Leverkusen verlor Auswärtsspiel in der Diesterweg-Sporthalle gegen Sparkassen Wildcats Stralsund mit 0:3 nach Sätzen.",
    "Zweitliga-Team von Coach Dirk Sauermann steht ein Doppelspieltag mit weiten Reisen bevor",
    "Als Artikelquelle ist \"Enorme Belastung für die Volleys\" aus den VBL-Spieldetails verlinkt."
  ],
  "3101": [
    "Leverkusen verlor Heimspiel in der Ostermann-Arena gegen NawaRo Straubing mit 1:3 nach Sätzen.",
    "Keine Ausbeute im ersten Heimspiel des Jahres",
    "Als Artikelquelle ist \"Bayer unterliegt nach großem Kampf\" aus den VBL-Spieldetails verlinkt."
  ],
  "3108": [
    "Leverkusen verlor Auswärtsspiel in der Feodor-Lynen-Gymnasium gegen TV Planegg-Krailling mit 0:3 nach Sätzen.",
    "600 Kilometer hin, knapp 90 Minuten gespielt, 600 Kilometer zurück",
    "Als Artikelquelle ist \"Weite Reise & eine Niederlage für Volleys\" aus den VBL-Spieldetails verlinkt."
  ],
  "3113": [
    "Leverkusen gewann Heimspiel in der Ostermann-Arena gegen DSHS SnowTrex Köln mit 3:1 nach Sätzen.",
    "Zweitliga-Team von Trainer Dirk Sauermann gewinnt gegen Köln mit 3:1 Sätzen",
    "Als Artikelquelle ist \"Volleys setzen gute Tradition im Derby for\" aus den VBL-Spieldetails verlinkt."
  ],
  "3122": [
    "Leverkusen verlor Auswärtsspiel in der Sporthalle Höll-Ost gegen TV Dingolfing mit 1:3 nach Sätzen.",
    "Zweitliga-Team von Dirk Sauermann ist schlechter als in den vergangenen Jahren positioniert",
    "Als Artikelquelle ist \"Volleys spüren hohe Qualität der Rivalen\" aus den VBL-Spieldetails verlinkt."
  ],
  "3132": [
    "Leverkusen gewann Heimspiel in der Ostermann-Arena gegen TV Hörde mit 3:0 nach Sätzen.",
    "Das Team von Trainer Dirk Sauermann setzt sich in der Zweiten Liga mit 3:0 Sätzen durch",
    "Als Artikelquelle ist \"Volleys dominieren gegen Hörde\" aus den VBL-Spieldetails verlinkt."
  ],
  "3136": [
    "Leverkusen gewann Auswärtsspiel in der Muldentalhalle gegen ESA Grimma Volleys mit 3:1 nach Sätzen.",
    "Die Siegesserie der ESA VOLLEYS ist nach vier erfolgreichen Spielen gegen starke Leverkusenerinnen gerissen.",
    "Als Artikelquelle ist \"ESA VOLLEYS unterliegen Leverkusen mit 1:3\" aus den VBL-Spieldetails verlinkt."
  ],
  "3144": [
    "Leverkusen verlor Heimspiel in der Ostermann-Arena gegen Eintracht Spontent Düsseldorf mit 2:3 nach Sätzen.",
    "Zweitliga-Team von Trainer Dirk Sauermann unterliegt Eintracht Spontent Düsseldorf mit 2:3",
    "Als Artikelquelle ist \"Volleys erleiden einen Dämpfer\" aus den VBL-Spieldetails verlinkt."
  ],
  "3148": [
    "Leverkusen gewann Heimspiel in der Ostermann-Arena gegen TV Waldgirmes mit 3:1 nach Sätzen.",
    "Volleyballerinnen zeigen beim 3:1 gegen WALDGIRMES ihre Klasse",
    "Als Artikelquelle ist \"Erleichterung nach 90 Minuten\" aus den VBL-Spieldetails verlinkt."
  ],
  "3157": [
    "Leverkusen verlor Auswärtsspiel in der SH Gymnasium Antonianum Vechta gegen VfL Oythe mit 1:3 nach Sätzen.",
    "Nach Satzverlust zeigt Oythe starke Reaktion",
    "Als Artikelquelle ist \"VfL Oythe gewinnt 3:1 gegen Leverkusen\" aus den VBL-Spieldetails verlinkt."
  ],
  "3168": [
    "Leverkusen gewann Heimspiel in der Ostermann-Arena gegen Neuseenland-Volleys Markkleeberg mit 3:2 nach Sätzen.",
    "Zweitliga-Team von Dirk Sauermann setzt sich gegen Markkleeberg 3:2 durch",
    "Als Artikelquelle ist \"Volleys drehen 0:2-Rückstand\" aus den VBL-Spieldetails verlinkt."
  ],
  "3171": [
    "Leverkusen verlor Auswärtsspiel in der Ballsporthalle Vilsbiburg gegen Rote Raben Vilsbiburg mit 0:3 nach Sätzen.",
    "Der Trainer fliegt für die Partie in Vilsbiburg aus Finnland ein, doch das Team verliert mit 0:3",
    "Als Artikelquelle ist \"Sauermann kann Volleys nicht helfen\" aus den VBL-Spieldetails verlinkt."
  ],
  "3180": [
    "Leverkusen gewann Heimspiel in der Ostermann-Arena gegen BBSC Berlin mit 3:0 nach Sätzen.",
    "Mit einem klaren und verdienten 3 0 Erfolg verabschiedeten die BayerVolleys die Gäste aus der Hauptstadt am letzten Saisonspieltag aus der Liga Pro.",
    "Als Artikelquelle ist \"BBSC mit Abschied von der Liga Pro\" aus den VBL-Spieldetails verlinkt."
  ],
  "3187": [
    "Leverkusen gewann Auswärtsspiel in der Schulsporthalle des Sportschulzentrum gegen VCO Dresden mit 3:1 nach Sätzen.",
    "Leverkusen setzt sich am Doppelspieltag jeweils auswärts gegen Grimma und Dresden durch",
    "Als Artikelquelle ist \"Marian Mischo führt Volleys zu zwei Siegen\" aus den VBL-Spieldetails verlinkt."
  ],
  "3201": [
    "Leverkusen verlor Heimspiel in der Ostermann-Arena gegen VCO Dresden mit 0:3 nach Sätzen.",
    "Die Einzelsätze lauteten 20:25, 19:25, 22:25; insgesamt wurden 61:75 Ballpunkte gespielt.",
    "Nach dem Spiel stand BayerVolleys Leverkusen auf dem 9. Platz."
  ]
};

const games = [
  {
    "weekday": "Samstag",
    "date": "20.09.2025",
    "time": "19:30",
    "number": 3003,
    "home": "BayerVolleys Leverkusen",
    "away": "Sparkassen Wildcats Stralsund",
    "score": "3:0",
    "ballPoints": "79:66",
    "matchId": 777353306,
    "sets": [
      "29:27",
      "25:19",
      "25:20"
    ],
    "rankAfter": 6,
    "venue": "Ostermann-Arena",
    "duration": 92,
    "spectators": 295,
    "mvps": [
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Tessa Müller",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=750792399"
      },
      {
        "team": "Sparkassen Wildcats Stralsund",
        "name": "Tara Fröhlich",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309386&userId=762405115"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778411928",
    "videoUrl": "https://www.youtube.com/watch?v=pXWqNA2Ym9s",
    "youtubeViews": 1594
  },
  {
    "weekday": "Samstag",
    "date": "27.09.2025",
    "time": "19:00",
    "number": 3010,
    "home": "NawaRo Straubing",
    "away": "BayerVolleys Leverkusen",
    "score": "2:3",
    "ballPoints": "108:102",
    "matchId": 777353355,
    "sets": [
      "23:25",
      "21:25",
      "25:21",
      "25:15",
      "14:16"
    ],
    "rankAfter": 4,
    "venue": "turmair Volleyballarena",
    "duration": 123,
    "spectators": 600,
    "mvps": [
      {
        "team": "NawaRo Straubing",
        "name": "Valbona Ismaili",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308823&userId=158916735"
      },
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Marian Mischo",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=685843413"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778504288",
    "videoUrl": "https://www.youtube.com/watch?v=iUW-B97dKew",
    "youtubeViews": 1763
  },
  {
    "weekday": "Sonntag",
    "date": "05.10.2025",
    "time": "16:00",
    "number": 3017,
    "home": "BayerVolleys Leverkusen",
    "away": "TV Planegg-Krailling",
    "score": "3:2",
    "ballPoints": "105:97",
    "matchId": 777353392,
    "sets": [
      "25:18",
      "18:25",
      "22:25",
      "25:20",
      "15:9"
    ],
    "rankAfter": 2,
    "venue": "Ostermann-Arena",
    "duration": 119,
    "spectators": 285,
    "mvps": [
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Betty Lange",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=760515890"
      },
      {
        "team": "TV Planegg-Krailling",
        "name": "Elisabeth Kettenbach",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=59149633"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778584359",
    "videoUrl": "https://www.youtube.com/watch?v=fH_9RVPfFrw",
    "youtubeViews": 2146
  },
  {
    "weekday": "Samstag",
    "date": "11.10.2025",
    "time": "19:00",
    "number": 3022,
    "home": "DSHS SnowTrex Köln",
    "away": "BayerVolleys Leverkusen",
    "score": "1:3",
    "ballPoints": "74:97",
    "matchId": 777353429,
    "sets": [
      "11:25",
      "20:25",
      "25:22",
      "18:25"
    ],
    "rankAfter": 1,
    "venue": "Deutsche Sporthochschule Köln, Halle 22",
    "duration": 98,
    "spectators": 300,
    "mvps": [
      {
        "team": "DSHS SnowTrex Köln",
        "name": "Melanie Gosmann",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308895&userId=9969466"
      },
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Tessa Müller",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=750792399"
      }
    ],
    "videoUrl": "https://www.youtube.com/watch?v=S7gQuAHzJvM",
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778688730",
    "youtubeViews": 1251
  },
  {
    "weekday": "Sonntag",
    "date": "19.10.2025",
    "time": "16:00",
    "number": 3031,
    "home": "BayerVolleys Leverkusen",
    "away": "TV Dingolfing",
    "score": "3:2",
    "ballPoints": "106:89",
    "matchId": 777353478,
    "sets": [
      "25:15",
      "17:25",
      "25:15",
      "24:26",
      "15:8"
    ],
    "rankAfter": 3,
    "venue": "Ostermann-Arena",
    "duration": 111,
    "spectators": 342,
    "mvps": [
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Tessa Müller",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=750792399"
      },
      {
        "team": "TV Dingolfing",
        "name": "Cheyenne Dolarian Hlady",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=777954890"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778798668",
    "videoUrl": "https://www.youtube.com/watch?v=voqWyxjjCHM",
    "youtubeViews": 1460
  },
  {
    "weekday": "Samstag",
    "date": "01.11.2025",
    "time": "19:30",
    "number": 3041,
    "home": "TV Hörde",
    "away": "BayerVolleys Leverkusen",
    "score": "0:3",
    "ballPoints": "60:77",
    "matchId": 777353545,
    "sets": [
      "15:25",
      "25:27",
      "20:25"
    ],
    "rankAfter": 2,
    "venue": "Sporthalle Phoenix (Hörde III)",
    "duration": 76,
    "spectators": 150,
    "mvps": [
      {
        "team": "TV Hörde",
        "name": "Isabelle Rosmus",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309275&userId=59175232"
      },
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Isabel Schneider",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=6534"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779030861",
    "videoUrl": "https://www.youtube.com/watch?v=RYPNCJ_4ePU",
    "youtubeViews": 1076
  },
  {
    "weekday": "Samstag",
    "date": "08.11.2025",
    "time": "20:00",
    "number": 3045,
    "home": "BayerVolleys Leverkusen",
    "away": "ESA Grimma Volleys",
    "score": "2:3",
    "ballPoints": "101:108",
    "matchId": 777353564,
    "sets": [
      "22:25",
      "15:25",
      "28:26",
      "25:17",
      "11:15"
    ],
    "rankAfter": 2,
    "venue": "Ostermann-Arena",
    "duration": 113,
    "spectators": 286,
    "mvps": [
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Lena Rößler",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=9573817"
      },
      {
        "team": "ESA Grimma Volleys",
        "name": "Meghan Barthel",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308803&userId=22354682"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779197920",
    "videoUnavailable": true
  },
  {
    "weekday": "Samstag",
    "date": "22.11.2025",
    "time": "19:00",
    "number": 3053,
    "home": "Eintracht Spontent Düsseldorf",
    "away": "BayerVolleys Leverkusen",
    "score": "3:0",
    "ballPoints": "78:62",
    "matchId": 777353619,
    "sets": [
      "25:22",
      "25:14",
      "28:26"
    ],
    "rankAfter": 5,
    "venue": "DH Brinckmannstraße, Hulda Pankok",
    "duration": 69,
    "spectators": 100,
    "mvps": [
      {
        "team": "Eintracht Spontent Düsseldorf",
        "name": "Hannah Mohr",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776311815&userId=767092260"
      },
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Lena Rößler",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=9573817"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779396672",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/62623b2e-05ad-4a4c-9104-26e02c389738/3053",
    "videoUrl": "https://www.youtube.com/watch?v=Cv1kURO4-LE",
    "youtubeViews": 3442
  },
  {
    "weekday": "Samstag",
    "date": "29.11.2025",
    "time": "20:00",
    "number": 3057,
    "home": "TV Waldgirmes",
    "away": "BayerVolleys Leverkusen",
    "score": "3:1",
    "ballPoints": "94:89",
    "matchId": 777353680,
    "sets": [
      "17:25",
      "27:25",
      "25:18",
      "25:21"
    ],
    "rankAfter": 7,
    "venue": "Sporthalle der Lahntalschule Atzbach",
    "duration": 99,
    "spectators": 65,
    "mvps": [
      {
        "team": "TV Waldgirmes",
        "name": "Leonie Amann",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=70434234"
      },
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Svenja Enning",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=29160657"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779503595",
    "videoUrl": "https://www.youtube.com/watch?v=71rxtFJxuYk",
    "youtubeViews": 976
  },
  {
    "weekday": "Samstag",
    "date": "06.12.2025",
    "time": "19:30",
    "number": 3066,
    "home": "BayerVolleys Leverkusen",
    "away": "VfL Oythe",
    "score": "2:3",
    "ballPoints": "112:115",
    "matchId": 777353699,
    "sets": [
      "25:23",
      "23:25",
      "21:25",
      "25:22",
      "18:20"
    ],
    "rankAfter": 9,
    "venue": "Ostermann-Arena",
    "duration": 146,
    "spectators": 250,
    "mvps": [
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Marian Mischo",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=685843413"
      },
      {
        "team": "VfL Oythe",
        "name": "Annelis Lotte Denise Tyws",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308853&userId=767172913"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779611657",
    "videoUrl": "https://www.youtube.com/watch?v=tLR5FO_1z5M",
    "youtubeViews": 1095
  },
  {
    "weekday": "Samstag",
    "date": "13.12.2025",
    "time": "18:00",
    "number": 3077,
    "home": "Neuseenland-Volleys Markkleeberg",
    "away": "BayerVolleys Leverkusen",
    "score": "0:3",
    "ballPoints": "58:75",
    "matchId": 777353760,
    "sets": [
      "21:25",
      "17:25",
      "20:25"
    ],
    "rankAfter": 8,
    "venue": "Neuseenlandhalle",
    "duration": 71,
    "spectators": 203,
    "mvps": [
      {
        "team": "Neuseenland-Volleys Markkleeberg",
        "name": "Bianka Werner",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309559&userId=744825380"
      },
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Svenja Enning",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=29160657"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779715494",
    "videoUrl": "https://www.youtube.com/watch?v=4yzXHZaA0SU",
    "youtubeViews": 656
  },
  {
    "weekday": "Freitag",
    "date": "19.12.2025",
    "time": "20:00",
    "number": 3201,
    "home": "BayerVolleys Leverkusen",
    "away": "VCO Dresden",
    "score": "0:3",
    "ballPoints": "61:75",
    "matchId": 777354514,
    "sets": [
      "20:25",
      "19:25",
      "22:25"
    ],
    "rankAfter": 9,
    "venue": "Ostermann-Arena",
    "duration": 73,
    "spectators": 235,
    "mvps": [
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Svenja Enning",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=29160657"
      },
      {
        "team": "VCO Dresden",
        "name": "Maja Felber",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309105&userId=765149933"
      }
    ],
    "videoUrl": "https://www.youtube.com/watch?v=4qbE9sDecPA",
    "youtubeViews": 1742
  },
  {
    "weekday": "Samstag",
    "date": "20.12.2025",
    "time": "19:30",
    "number": 3080,
    "home": "BayerVolleys Leverkusen",
    "away": "Rote Raben Vilsbiburg",
    "score": "0:3",
    "ballPoints": "44:75",
    "matchId": 777353779,
    "sets": [
      "14:25",
      "15:25",
      "15:25"
    ],
    "rankAfter": 9,
    "venue": "Ostermann-Arena",
    "duration": 60,
    "spectators": 387,
    "mvps": [
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Cara Beine",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=771435747"
      },
      {
        "team": "Rote Raben Vilsbiburg",
        "name": "Jeannette Huskic",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309082&userId=745078242"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779817221",
    "videoUrl": "https://www.youtube.com/watch?v=Ew7JbDanOPQ",
    "youtubeViews": 1064
  },
  {
    "weekday": "Samstag",
    "date": "10.01.2026",
    "time": "17:00",
    "number": 3094,
    "home": "Sparkassen Wildcats Stralsund",
    "away": "BayerVolleys Leverkusen",
    "score": "3:0",
    "ballPoints": "75:49",
    "matchId": 777353871,
    "sets": [
      "25:21",
      "25:13",
      "25:15"
    ],
    "rankAfter": 10,
    "venue": "Diesterweg-Sporthalle",
    "duration": 68,
    "spectators": 505,
    "mvps": [
      {
        "team": "Sparkassen Wildcats Stralsund",
        "name": "Gesa Brandstrup",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309386&userId=752329134"
      },
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Lena Rößler",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=9573817"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779993503",
    "videoUrl": "https://www.youtube.com/watch?v=-7wrI3L0Amc",
    "youtubeViews": 1329
  },
  {
    "weekday": "Sonntag",
    "date": "11.01.2026",
    "time": "16:00",
    "number": 3089,
    "home": "BBSC Berlin",
    "away": "BayerVolleys Leverkusen",
    "score": "1:3",
    "ballPoints": "79:96",
    "matchId": 777353840,
    "sets": [
      "18:25",
      "18:25",
      "25:21",
      "18:25"
    ],
    "rankAfter": 9,
    "venue": "Sporthalle Hämmerlingstraße",
    "duration": 94,
    "spectators": 107,
    "mvps": [
      {
        "team": "BBSC Berlin",
        "name": "Annalena Grätz",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308987&userId=9117"
      },
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Tessa Müller",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=750792399"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780034530",
    "videoUrl": "https://www.youtube.com/watch?v=qCoyJBIeLhM",
    "youtubeViews": 1058
  },
  {
    "weekday": "Samstag",
    "date": "17.01.2026",
    "time": "19:30",
    "number": 3101,
    "home": "BayerVolleys Leverkusen",
    "away": "NawaRo Straubing",
    "score": "1:3",
    "ballPoints": "87:92",
    "matchId": 777353914,
    "sets": [
      "18:25",
      "21:25",
      "25:17",
      "23:25"
    ],
    "rankAfter": 9,
    "venue": "Ostermann-Arena",
    "duration": 92,
    "spectators": 248,
    "mvps": [
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Marian Mischo",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=685843413"
      },
      {
        "team": "NawaRo Straubing",
        "name": "Theresa Barner",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308823&userId=750792046"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780122793",
    "videoUrl": "https://www.youtube.com/watch?v=r9wfPO92v4s",
    "youtubeViews": 1126
  },
  {
    "weekday": "Samstag",
    "date": "24.01.2026",
    "time": "18:00",
    "number": 3108,
    "home": "TV Planegg-Krailling",
    "away": "BayerVolleys Leverkusen",
    "score": "3:0",
    "ballPoints": "75:58",
    "matchId": 777353957,
    "sets": [
      "25:22",
      "25:19",
      "25:17"
    ],
    "rankAfter": 9,
    "venue": "Feodor-Lynen-Gymnasium",
    "duration": 76,
    "spectators": 215,
    "mvps": [
      {
        "team": "TV Planegg-Krailling",
        "name": "Joana Huber",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=762602031"
      },
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Svenja Enning",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=29160657"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780213659",
    "videoUrl": "https://www.youtube.com/watch?v=a27bL_TTMgg",
    "youtubeViews": 762
  },
  {
    "weekday": "Sonntag",
    "date": "01.02.2026",
    "time": "16:00",
    "number": 3113,
    "home": "BayerVolleys Leverkusen",
    "away": "DSHS SnowTrex Köln",
    "score": "3:1",
    "ballPoints": "94:79",
    "matchId": 777353988,
    "sets": [
      "26:24",
      "18:25",
      "25:17",
      "25:13"
    ],
    "rankAfter": 9,
    "venue": "Ostermann-Arena",
    "duration": 100,
    "spectators": 585,
    "mvps": [
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Marian Mischo",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=685843413"
      },
      {
        "team": "DSHS SnowTrex Köln",
        "name": "Marina Müller",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308895&userId=743082989"
      }
    ],
    "videoUrl": "https://www.youtube.com/watch?v=ZnsIASbb8lI&t=5s",
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780311214",
    "youtubeViews": 1072
  },
  {
    "weekday": "Sonntag",
    "date": "08.02.2026",
    "time": "15:00",
    "number": 3122,
    "home": "TV Dingolfing",
    "away": "BayerVolleys Leverkusen",
    "score": "3:1",
    "ballPoints": "94:87",
    "matchId": 777354043,
    "sets": [
      "25:17",
      "25:18",
      "15:25",
      "29:27"
    ],
    "rankAfter": 10,
    "venue": "Sporthalle Höll-Ost",
    "duration": 97,
    "spectators": 150,
    "mvps": [
      {
        "team": "TV Dingolfing",
        "name": "Samira Winkler",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=760887548"
      },
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Viktoria Dörschug",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=632409488"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780361782",
    "videoUrl": "https://www.youtube.com/watch?v=kDR8pJKg8Yc",
    "youtubeViews": 970
  },
  {
    "weekday": "Samstag",
    "date": "14.02.2026",
    "time": "20:00",
    "number": 3132,
    "home": "BayerVolleys Leverkusen",
    "away": "TV Hörde",
    "score": "3:0",
    "ballPoints": "75:47",
    "matchId": 777354098,
    "sets": [
      "25:8",
      "25:17",
      "25:22"
    ],
    "rankAfter": 10,
    "venue": "Ostermann-Arena",
    "duration": 68,
    "spectators": 215,
    "mvps": [
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Marian Mischo",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=685843413"
      },
      {
        "team": "TV Hörde",
        "name": "Emma Neukirchen",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309275&userId=771345481"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780483423",
    "videoUrl": "https://www.youtube.com/watch?v=IJ1scDI8TLs",
    "youtubeViews": 906
  },
  {
    "weekday": "Samstag",
    "date": "21.02.2026",
    "time": "18:00",
    "number": 3136,
    "home": "ESA Grimma Volleys",
    "away": "BayerVolleys Leverkusen",
    "score": "1:3",
    "ballPoints": "85:94",
    "matchId": 777354129,
    "sets": [
      "25:17",
      "18:25",
      "25:27",
      "17:25"
    ],
    "rankAfter": 8,
    "venue": "Muldentalhalle",
    "duration": 94,
    "spectators": 0,
    "mvps": [
      {
        "team": "ESA Grimma Volleys",
        "name": "Meghan Barthel",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308803&userId=22354682"
      },
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Marian Mischo",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=685843413"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780558172",
    "videoUrl": "https://www.youtube.com/watch?v=5_j-zFHVGaI&t=208",
    "youtubeViews": 1011
  },
  {
    "weekday": "Sonntag",
    "date": "22.02.2026",
    "time": "15:00",
    "number": 3187,
    "home": "VCO Dresden",
    "away": "BayerVolleys Leverkusen",
    "score": "1:3",
    "ballPoints": "77:93",
    "matchId": 777354442,
    "sets": [
      "25:18",
      "16:25",
      "18:25",
      "18:25"
    ],
    "rankAfter": 8,
    "venue": "Schulsporthalle des Sportschulzentrum",
    "duration": 86,
    "spectators": 63,
    "mvps": [
      {
        "team": "VCO Dresden",
        "name": "Emilia Schaarschmidt",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309105&userId=767229256"
      },
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Marian Mischo",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=685843413"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780588221",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/e2c2d566-adbd-473a-97d2-9d5242bbace1/3187",
    "videoUrl": "https://www.youtube.com/watch?v=0z3HJ2ygdMQ",
    "youtubeViews": 977
  },
  {
    "weekday": "Samstag",
    "date": "07.03.2026",
    "time": "19:30",
    "number": 3144,
    "home": "BayerVolleys Leverkusen",
    "away": "Eintracht Spontent Düsseldorf",
    "score": "2:3",
    "ballPoints": "105:102",
    "matchId": 777354172,
    "sets": [
      "20:25",
      "25:16",
      "24:26",
      "25:20",
      "11:15"
    ],
    "rankAfter": 8,
    "venue": "Ostermann-Arena",
    "duration": 114,
    "spectators": 317,
    "mvps": [
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Tessa Müller",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=750792399"
      },
      {
        "team": "Eintracht Spontent Düsseldorf",
        "name": "Hannah Mohr",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776311815&userId=767092260"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780759531",
    "videoUrl": "https://www.youtube.com/watch?v=9BSu8PI5Cxs",
    "youtubeViews": 1795
  },
  {
    "weekday": "Sonntag",
    "date": "22.03.2026",
    "time": "16:00",
    "number": 3148,
    "home": "BayerVolleys Leverkusen",
    "away": "TV Waldgirmes",
    "score": "3:1",
    "ballPoints": "90:68",
    "matchId": 777354203,
    "sets": [
      "25:12",
      "25:15",
      "15:25",
      "25:16"
    ],
    "rankAfter": 7,
    "venue": "Ostermann-Arena",
    "duration": 81,
    "spectators": 288,
    "mvps": [
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Svenja Enning",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=29160657"
      },
      {
        "team": "TV Waldgirmes",
        "name": "Emma Carlotta Dogu",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=685275014"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780936950",
    "videoUrl": "https://www.youtube.com/watch?v=5d2UbtLz_-I",
    "youtubeViews": 834
  },
  {
    "weekday": "Samstag",
    "date": "28.03.2026",
    "time": "18:00",
    "number": 3157,
    "home": "VfL Oythe",
    "away": "BayerVolleys Leverkusen",
    "score": "3:1",
    "ballPoints": "96:80",
    "matchId": 777354252,
    "sets": [
      "16:25",
      "25:11",
      "30:28",
      "25:16"
    ],
    "rankAfter": 7,
    "venue": "SH Gymnasium Antonianum Vechta",
    "duration": 92,
    "spectators": 276,
    "mvps": [
      {
        "team": "VfL Oythe",
        "name": "Georgia McGovern",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308853&userId=777895387"
      },
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Sarah Overländer",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=9573813"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781005931",
    "videoUrl": "https://www.youtube.com/watch?v=YUBSgx8p9cE",
    "youtubeViews": 920
  },
  {
    "weekday": "Samstag",
    "date": "11.04.2026",
    "time": "19:30",
    "number": 3168,
    "home": "BayerVolleys Leverkusen",
    "away": "Neuseenland-Volleys Markkleeberg",
    "score": "3:2",
    "ballPoints": "109:103",
    "matchId": 777354325,
    "sets": [
      "22:25",
      "21:25",
      "25:22",
      "25:17",
      "16:14"
    ],
    "rankAfter": 7,
    "venue": "Ostermann-Arena",
    "duration": 120,
    "spectators": 338,
    "mvps": [
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Sarah Overländer",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=9573813"
      },
      {
        "team": "Neuseenland-Volleys Markkleeberg",
        "name": "Franziska Nitsche",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309559&userId=9958921"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781164213",
    "videoUrl": "https://www.youtube.com/watch?v=Dx1C5yey6oM",
    "youtubeViews": 1141
  },
  {
    "weekday": "Samstag",
    "date": "25.04.2026",
    "time": "19:00",
    "number": 3171,
    "home": "Rote Raben Vilsbiburg",
    "away": "BayerVolleys Leverkusen",
    "score": "3:0",
    "ballPoints": "75:54",
    "matchId": 777354344,
    "sets": [
      "25:23",
      "25:12",
      "25:19"
    ],
    "rankAfter": 7,
    "venue": "Ballsporthalle Vilsbiburg",
    "duration": 62,
    "spectators": 1508,
    "mvps": [
      {
        "team": "Rote Raben Vilsbiburg",
        "name": "Alayna Beth Crabtree",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309082&userId=778056865"
      },
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Clara Wübbeke",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=678885032"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781314162",
    "videoUrl": "https://www.youtube.com/watch?v=nol7UMPujxg",
    "youtubeViews": 1243
  },
  {
    "weekday": "Freitag",
    "date": "01.05.2026",
    "time": "16:00",
    "number": 3180,
    "home": "BayerVolleys Leverkusen",
    "away": "BBSC Berlin",
    "score": "3:0",
    "ballPoints": "77:49",
    "matchId": 777354399,
    "sets": [
      "25:12",
      "25:12",
      "27:25"
    ],
    "rankAfter": 7,
    "venue": "Ostermann-Arena",
    "duration": 67,
    "spectators": 346,
    "mvps": [
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Tessa Müller",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=750792399"
      },
      {
        "team": "BBSC Berlin",
        "name": "Hanna Christin Lengkey",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308987&userId=772060842"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781380421",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/3dbf466c-ee73-4510-a6fe-d41503bd629c/3180",
    "videoUrl": "https://www.youtube.com/watch?v=ObA0LyrgReg",
    "youtubeViews": 1888
  }
];
