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

const matchArticles = {
  "3003": [
    {
      "title": "Wildcats starten mit einer Niederlage",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778419776",
      "origin": "SWS"
    },
    {
      "title": "Volleys lassen ihr Potenzial aufblitzen",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778411928",
      "origin": "BVL"
    },
    {
      "title": "Nächster Schritt zum Top-Team",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778388725",
      "origin": "BVL"
    },
    {
      "title": "Start in die neue Saison in der Ferne",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778383090",
      "origin": "SWS"
    }
  ],
  "3010": [
    {
      "title": "Volleys jubeln nach 145 Minuten",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778504288",
      "origin": "BVL"
    },
    {
      "title": "Leverkusen entführt Zusatzpunkt aus Straubing",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778488123",
      "origin": "STR"
    },
    {
      "title": "Mammut-Tour für die Volleys",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778466715",
      "origin": "BVL"
    },
    {
      "title": "Straubing empfängt BayerVolleys Leverkusen",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778459251",
      "origin": "STR"
    }
  ],
  "3017": [
    {
      "title": "Tiebreak-Niederlage in Leverkusen",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778584359",
      "origin": "TVP"
    },
    {
      "title": "Volleys beweisen Nervenstärke",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778582330",
      "origin": "BVL"
    },
    {
      "title": "Volleys messen sich mit starkem Aufsteiger",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778557683",
      "origin": "BVL"
    }
  ],
  "3022": [
    {
      "title": "Volleys feiern souveränen Derbyerfolg",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778688730",
      "origin": "BVL"
    },
    {
      "title": "Köln unterliegt Leverkusen mit 1:3",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778671199",
      "origin": "DSK"
    },
    {
      "title": "Volleys vor Duell mit hohem Reiz",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778650614",
      "origin": "BVL"
    },
    {
      "title": "Erstes Heimspiel, großes Derby",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778627301",
      "origin": "DSK"
    }
  ],
  "3031": [
    {
      "title": "Volleys feiern turbulenten Erfolg",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778802052",
      "origin": "BVL"
    },
    {
      "title": "Zwei Fünf-Satz-Niederlagen",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778798668",
      "origin": "TVD"
    },
    {
      "title": "Leverkusen will starken Start ausbauen",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778766502",
      "origin": "BVL"
    }
  ],
  "3041": [
    {
      "title": "Volleys geraten nur kurz in Schwierigkeiten",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779030861",
      "origin": "BVL"
    },
    {
      "title": "starker Start, enttäuschendes Ende",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779023766",
      "origin": "TVH"
    },
    {
      "title": "Ausgeruht und mit neuer Energie",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778971334",
      "origin": "TVH"
    },
    {
      "title": "Volleys vor Duell mit Traditionsteam",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778969826",
      "origin": "BVL"
    }
  ],
  "3045": [
    {
      "title": "Volleys fehlt gegen Grimma der Rhythmus",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779197920",
      "origin": "BVL"
    },
    {
      "title": "Volleys ziehen Stärke aus Favoritenrolle",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779154761",
      "origin": "BVL"
    }
  ],
  "3053": [
    {
      "title": "Volleys fehlt in Düsseldorf der Rhythmus",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779396672",
      "origin": "BVL"
    },
    {
      "title": "Verdienter 3:0 Heimsieg.",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779395028",
      "origin": "ESD"
    },
    {
      "title": "Derby in Düsseldorf.",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779352993",
      "origin": "ESD"
    },
    {
      "title": "Erkältungswelle hat Volleys im Griff",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779350528",
      "origin": "BVL"
    }
  ],
  "3057": [
    {
      "title": "Volleys unterliegen Waldgirmes",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779503595",
      "origin": "BVL"
    },
    {
      "title": "Waldgirmes gewinnt hochklassiges Spiel.",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779501010",
      "origin": "TVW"
    },
    {
      "title": "Unbekannter Gegner für die Volleys",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779462842",
      "origin": "BVL"
    },
    {
      "title": "TVW Damen wollen zuhause wieder punkten",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779446660",
      "origin": "TVW"
    }
  ],
  "3066": [
    {
      "title": "Denkwürdiges Volleyballmatch in Leverkusen",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779611657",
      "origin": "BVL"
    },
    {
      "title": "Volleys stehen vor harter Prüfung",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779569486",
      "origin": "BVL"
    }
  ],
  "3077": [
    {
      "title": "Volleys kontrollieren die Partie",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779715494",
      "origin": "BVL"
    },
    {
      "title": "Bayer Volleys leider zu stark",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779692170",
      "origin": "NVM"
    },
    {
      "title": "Niederlage stimmt Volleys zuversichtlich",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779669753",
      "origin": "BVL"
    },
    {
      "title": "„Geteilter“ Doppelspieltag startet daheim",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779664056",
      "origin": "NVM"
    }
  ],
  "3080": [
    {
      "title": "Volleys kommen nicht in Schwung",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779817221",
      "origin": "BVL"
    },
    {
      "title": "Rote Raben souverän",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779797845",
      "origin": "RRV"
    },
    {
      "title": "Volleys geben Favoritenrolle ab",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779778752",
      "origin": "BVL"
    },
    {
      "title": "Raben wollen einen beherzten Kampf liefern",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779767439",
      "origin": "RRV"
    }
  ],
  "3089": [
    {
      "title": "Sieg und Niederlage für die Volleys",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780034530",
      "origin": "BVL"
    },
    {
      "title": "Leverkusen setzt sich beim BBSC durch",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780021155",
      "origin": "BER"
    },
    {
      "title": "Zweites Wochenendspiel gegen Leverkusen",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779982155",
      "origin": "BER"
    }
  ],
  "3094": [
    {
      "title": "Deutlicher Sieg zum Rückrundenstart",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780025257",
      "origin": "SWS"
    },
    {
      "title": "Enorme Belastung für die Volleys",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779993503",
      "origin": "BVL"
    },
    {
      "title": "Start in die Rückrunde",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779985862",
      "origin": "SWS"
    }
  ],
  "3101": [
    {
      "title": "Bayer unterliegt nach großem Kampf",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780122793",
      "origin": "BVL"
    },
    {
      "title": "NawaRo entführt Dreier aus Leverkusen!",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780095356",
      "origin": "STR"
    },
    {
      "title": "Volleys sehen Chance in Außenseiterrolle",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780088847",
      "origin": "BVL"
    },
    {
      "title": "Erstmalig auswärts 2026",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780076274",
      "origin": "STR"
    }
  ],
  "3108": [
    {
      "title": "Weite Reise & eine Niederlage für Volleys",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780213659",
      "origin": "BVL"
    },
    {
      "title": "TVP gewinnt 3:0 gegen Leverkusen",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780192030",
      "origin": "TVP"
    },
    {
      "title": "Volleys wollen aus Tief heraus",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780174313",
      "origin": "BVL"
    },
    {
      "title": "TVP empfängt Leverkusen zum Heimdoppel",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780156002",
      "origin": "TVP"
    }
  ],
  "3113": [
    {
      "title": "Volleys setzen gute Tradition im Derby fort",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780311214",
      "origin": "BVL"
    },
    {
      "title": "Derbyniederlage beendet Kölner Siegesserie",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780304906",
      "origin": "DSK"
    },
    {
      "title": "Volleys freuen sich auf Highlight",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780263943",
      "origin": "BVL"
    },
    {
      "title": "Nach dem Derby ist vor dem Derby",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780229448",
      "origin": "DSK"
    }
  ],
  "3122": [
    {
      "title": "Heimsieg gegen Leverkusen",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780423094",
      "origin": "TVD"
    },
    {
      "title": "Volleys spüren hohe Qualität der Rivalen",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780361782",
      "origin": "BVL"
    },
    {
      "title": "Bayer Volleys Leverkusen zu Gast",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780323354",
      "origin": "TVD"
    }
  ],
  "3132": [
    {
      "title": "Volleys dominieren gegen Hörde",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780483423",
      "origin": "BVL"
    },
    {
      "title": "Sauermann fordert Kampf und Einsatz",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780449832",
      "origin": "BVL"
    }
  ],
  "3136": [
    {
      "title": "ESA VOLLEYS unterliegen Leverkusen mit 1:3",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780558172",
      "origin": "EGV"
    },
    {
      "title": "Volleys gehen auf Tour in den Osten",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780541716",
      "origin": "BVL"
    },
    {
      "title": "ESA VOLLEYS empfangen LEVERKUSEN",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780534617",
      "origin": "EGV"
    }
  ],
  "3144": [
    {
      "title": "Volleys erleiden einen Dämpfer",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780759531",
      "origin": "BVL"
    },
    {
      "title": "Volleys befinden sich vor Derby im Aufwind",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780720813",
      "origin": "BVL"
    }
  ],
  "3148": [
    {
      "title": "Erleichterung nach 90 Minuten",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780936950",
      "origin": "BVL"
    },
    {
      "title": "Volleys wollen Aufwärtstrend fortsetzen",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780890170",
      "origin": "BVL"
    }
  ],
  "3157": [
    {
      "title": "Volleys verpassen Überraschung",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781017303",
      "origin": "BVL"
    },
    {
      "title": "VfL Oythe gewinnt 3:1 gegen Leverkusen",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781005931",
      "origin": "OYT"
    },
    {
      "title": "Unangenehme Aufgabe für die Volleys",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780988728",
      "origin": "BVL"
    },
    {
      "title": "Krimisieg im Rücken – nächstes Topspiel",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780938091",
      "origin": "OYT"
    }
  ],
  "3168": [
    {
      "title": "Volleys drehen 0:2-Rückstand",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781164213",
      "origin": "BVL"
    },
    {
      "title": "Neuseenland-Volleys mit wichtigem Punkt",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781152840",
      "origin": "NVM"
    },
    {
      "title": "Gelungener Test gegen Bonnevoie",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781135860",
      "origin": "BVL"
    },
    {
      "title": "Bedeutsame vorletzte Auswärtsreise",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781125940",
      "origin": "NVM"
    }
  ],
  "3171": [
    {
      "title": "Sauermann kann Volleys nicht helfen",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781314162",
      "origin": "BVL"
    },
    {
      "title": "Rote Raben bekommen den Meisterpokal",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781288259",
      "origin": "RRV"
    },
    {
      "title": "Sauermann hört als Coach der Volleys auf",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781285941",
      "origin": "BVL"
    },
    {
      "title": "Das letzte Heimspiel der Saison",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781266791",
      "origin": "RRV"
    }
  ],
  "3180": [
    {
      "title": "Gelungener Einstand für Yaglioglu",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781388896",
      "origin": "BVL"
    },
    {
      "title": "BBSC mit Abschied von der Liga Pro",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781380421",
      "origin": "BER"
    },
    {
      "title": "Saisonfinale bei den BayerVolleys",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781354298",
      "origin": "BVL"
    }
  ],
  "3187": [
    {
      "title": "Marian Mischo führt Volleys zu zwei Siegen",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780588221",
      "origin": "BVL"
    },
    {
      "title": "VCO Dresden unterliegt Leverkusen mit 1:3",
      "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780581531",
      "origin": "VCO"
    }
  ],
  "3201": []
};

const officialReportUrls = {
  "3003": "https://distributor.sams-score.de/scoresheet/pdf/6917bb93-b718-4bec-ac55-849d3a382c07/3003",
  "3010": "https://distributor.sams-score.de/scoresheet/pdf/a65ccd96-f4d0-427f-9364-82fbc31d995a/3010",
  "3017": "https://distributor.sams-score.de/scoresheet/pdf/b82238d5-02f7-4305-b589-99741faea9b9/3017",
  "3022": "https://distributor.sams-score.de/scoresheet/pdf/e1415fb9-0399-4c97-a430-fdf2d7929a60/3022",
  "3031": "https://distributor.sams-score.de/scoresheet/pdf/921ec619-249f-4d28-a83b-3e09d37df3b0/3031",
  "3041": "https://distributor.sams-score.de/scoresheet/pdf/ad3112fb-2708-4153-9e5d-4c1dccbfeaaa/3041",
  "3045": "https://distributor.sams-score.de/scoresheet/pdf/251ac440-93ea-44a7-a9ec-757ce9f88ea5/3045",
  "3053": "https://distributor.sams-score.de/scoresheet/pdf/62623b2e-05ad-4a4c-9104-26e02c389738/3053",
  "3057": "https://distributor.sams-score.de/scoresheet/pdf/bdd6710a-e62e-47d8-b3bb-60a2ac6ad916/3057",
  "3066": "https://distributor.sams-score.de/scoresheet/pdf/f62d221b-fdb9-4e58-80c0-62f0f46a9735/3066",
  "3077": "https://distributor.sams-score.de/scoresheet/pdf/bd0cf96f-5ae5-4c2f-9abb-9eb07bf7ab9a/3077",
  "3080": "https://distributor.sams-score.de/scoresheet/pdf/fa9ed7fb-0e47-4bc5-a159-f0dc3805fb06/3080",
  "3089": "https://distributor.sams-score.de/scoresheet/pdf/151a58ac-024a-466a-9812-bf22de6021d8/3089",
  "3094": "https://distributor.sams-score.de/scoresheet/pdf/a9c99cba-4b6f-41a8-8339-9998ae4e0afb/3094",
  "3101": "https://distributor.sams-score.de/scoresheet/pdf/653ee276-a3f3-422e-b278-88a640ed7588/3101",
  "3108": "https://distributor.sams-score.de/scoresheet/pdf/90ca6ff8-bc33-4333-a035-3fe7a7bdbe73/3108",
  "3113": "https://distributor.sams-score.de/scoresheet/pdf/8e49e6e0-38c5-47dd-9944-c37657a0e82a/3113",
  "3122": "https://distributor.sams-score.de/scoresheet/pdf/58371274-25f6-4940-a223-b1f2a6ce9952/3122",
  "3132": "https://distributor.sams-score.de/scoresheet/pdf/b586141e-1eaa-4d03-ae36-813988e98989/3132",
  "3136": "https://live.volleyball-bundesliga.de/2025-26/SAMSscore/3136.pdf",
  "3144": "https://distributor.sams-score.de/scoresheet/pdf/da40e47b-7d0d-4a9d-80b7-381f187099c3/3144",
  "3148": "https://distributor.sams-score.de/scoresheet/pdf/a8d274ba-49ae-4645-8f80-436921a8a7af/3148",
  "3157": "https://distributor.sams-score.de/scoresheet/pdf/27c2dd52-b41a-4719-acd1-a600defd4754/3157",
  "3168": "https://distributor.sams-score.de/scoresheet/pdf/39491cc4-dda1-4898-abee-9e1a7ee83267/3168",
  "3171": "https://distributor.sams-score.de/scoresheet/pdf/27808e6b-69b2-4787-a5c0-6f57675a2f63/3171",
  "3180": "https://distributor.sams-score.de/scoresheet/pdf/3dbf466c-ee73-4510-a6fe-d41503bd629c/3180",
  "3187": "https://distributor.sams-score.de/scoresheet/pdf/e2c2d566-adbd-473a-97d2-9d5242bbace1/3187",
  "3201": "https://distributor.sams-score.de/scoresheet/pdf/2c8cac03-ed21-456f-84db-9bb9f926256d/3201"
};

const unavailableStatistics = [3053, 3187, 3180];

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
    "BayerVolleys Leverkusen startete mit einem 3:0-Heimsieg gegen die Sparkassen Wildcats Stralsund in die Saison.",
    "Die Gäste hielten über weite Strecken dagegen und hatten besonders im ersten und dritten Satz eigene Chancen.",
    "Leverkusen spielte die entscheidenden Phasen abgeklärter und sicherte sich dadurch alle drei Punkte."
  ],
  "3010": [
    "Leverkusen gewann das 145 Minuten lange Auswärtsspiel bei NawaRo Straubing mit 3:2.",
    "Nach einer 2:0-Satzführung glich Straubing aus, ehe die BayerVolleys den Tiebreak knapp mit 16:14 entschieden.",
    "Marian Mischo überzeugte bei ihrem ersten Startelfeinsatz und wurde zur MVP gewählt."
  ],
  "3017": [
    "Die BayerVolleys setzten sich in einem wechselhaften Heimspiel mit 3:2 gegen den TV Planegg-Krailling durch.",
    "Nach dem gewonnenen Auftaktsatz gingen die Sätze zwei und drei an Planegg, bevor Leverkusen die Partie erneut drehte.",
    "Im Tiebreak kontrollierten die Gastgeberinnen das Geschehen und gewannen den Entscheidungssatz mit 15:9."
  ],
  "3022": [
    "Leverkusen gewann das Rheinderby bei DSHS SnowTrex Köln mit 3:1.",
    "Ein sehr deutlicher erster Satz legte die Grundlage, anschließend leistete Köln deutlich mehr Widerstand und holte den dritten Durchgang.",
    "Im vierten Satz fanden die BayerVolleys wieder zu ihrer Linie und brachten den Auswärtssieg sicher zu Ende."
  ],
  "3031": [
    "Die BayerVolleys bezwangen den TV Dingolfing in einer turbulenten Partie mit 3:2.",
    "Leverkusen ging zweimal nach Sätzen in Führung, doch Dingolfing erzwang mit einem knappen vierten Durchgang den Tiebreak.",
    "Dort setzte sich Bayer mit 15:8 durch und blieb zwar ungeschlagen, gab wegen des erneuten Fünf-Satz-Siegs aber die Tabellenführung ab."
  ],
  "3041": [
    "Leverkusen erreichte beim TV Hörde mit einem 3:0-Auswärtssieg das Ziel von drei Punkten.",
    "Nach einem souveränen ersten Satz gerieten die BayerVolleys im zweiten Durchgang bis zum 15:22 deutlich in Rückstand.",
    "Mehrere Wechsel brachten die Wende zum 27:25, anschließend vollendete Leverkusen den Erfolg in drei Sätzen."
  ],
  "3045": [
    "Die BayerVolleys verloren das Heimspiel gegen die ESA Grimma Volleys nach mehr als zwei Stunden mit 2:3.",
    "Aufgrund mehrerer Ausfälle standen Leverkusen nur neun Spielerinnen zur Verfügung, und Grimma ging zunächst mit 2:0 nach Sätzen in Führung.",
    "Bayer kämpfte sich noch in den Tiebreak, musste sich dort aber mit 11:15 geschlagen geben."
  ],
  "3053": [
    "Leverkusen unterlag Eintracht Spontent Düsseldorf auswärts klar mit 0:3.",
    "Ausfälle wichtiger Spielerinnen sowie wechselnde oder ausgefallene Trainingseinheiten erschwerten die Vorbereitung erheblich.",
    "Den BayerVolleys fehlte dadurch der gewohnte Rhythmus, während Düsseldorf die Partie konsequent kontrollierte."
  ],
  "3057": [
    "Die BayerVolleys verloren beim Aufsteiger TV Waldgirmes mit 1:3 und kassierten die zweite Niederlage in Folge.",
    "Leverkusen gewann den ersten Satz deutlich und lag auch im zweiten Durchgang lange aussichtsreich im Rennen.",
    "Nach dem knappen 25:27 fehlte den Gästen die nötige Konstanz, sodass Waldgirmes die folgenden Sätze für sich entschied."
  ],
  "3066": [
    "Leverkusen und der VfL Oythe lieferten sich über 160 Minuten ein außergewöhnliches Fünf-Satz-Spiel, das Oythe mit 3:2 gewann.",
    "Die BayerVolleys drehten im ersten Satz noch einen 12:20-Rückstand und kämpften auch danach immer wieder zurück.",
    "Der Entscheidungssatz endete erst mit 18:20; trotz der Niederlage erhielt Leverkusen großen Applaus und einen Tabellenpunkt."
  ],
  "3077": [
    "Die BayerVolleys gewannen bei Neuseenland-Volleys Markkleeberg souverän mit 3:0.",
    "Leverkusen kontrollierte die 78-minütige Partie über weite Strecken und ließ dem Aufsteiger in keinem Satz die Initiative.",
    "Nach einer kleinen Durststrecke brachte der klare Auswärtssieg wieder drei wichtige Tabellenpunkte."
  ],
  "3080": [
    "Die BayerVolleys unterlagen Tabellenführer Rote Raben Vilsbiburg zu Hause deutlich mit 0:3.",
    "Nach der ebenfalls glatten Niederlage gegen den VCO Dresden war es die zweite 0:3-Niederlage des Heim-Doppelspieltags.",
    "Vilsbiburg ließ Leverkusen in den drei Sätzen nur 44 Ballpunkte und bestätigte damit seine Spitzenposition."
  ],
  "3089": [
    "Die BayerVolleys gewannen beim BBSC Berlin mit 3:1 und schlossen das Auswärts-Doppelwochenende mit einem Sieg ab.",
    "Nach der klaren Niederlage in Stralsund zeigte Leverkusen in Berlin eine deutlich stabilere Leistung.",
    "Damit nahmen die Volleys trotz personeller Ausfälle drei Punkte aus der Hauptstadt mit."
  ],
  "3094": [
    "Leverkusen verlor das Rückspiel bei den Sparkassen Wildcats Stralsund mit 0:3.",
    "Das Heimteam entschied die Begegnung bereits nach 69 Minuten und gestattete den BayerVolleys lediglich 49 Ballpunkte.",
    "Stralsund trat gegenüber dem Hinspiel deutlich reifer auf und dominierte die Partie besonders in den entscheidenden Phasen."
  ],
  "3101": [
    "Leverkusen musste sich NawaRo Straubing trotz einer starken Leistung mit 1:3 geschlagen geben.",
    "Die BayerVolleys führten im ersten Satz mit 7:2 und im vierten Durchgang sogar mit 11:5, konnten beide Vorteile aber nicht ins Ziel bringen.",
    "Der klar gewonnene dritte Satz hielt die Partie lange offen, ehe Straubing die Schlussphase des vierten Satzes für sich entschied."
  ],
  "3108": [
    "Die BayerVolleys verloren nach der langen Auswärtsreise zum TV Planegg-Krailling mit 0:3.",
    "Im ersten Satz war Leverkusen bis zum 19:19 auf Augenhöhe, konnte die engen Situationen danach aber nicht für sich nutzen.",
    "Zusätzlich verletzte sich Cara Beine im dritten Durchgang bei einer Blockaktion am Fuß."
  ],
  "3113": [
    "Leverkusen gewann das Heimderby gegen DSHS SnowTrex Köln mit 3:1.",
    "Im ersten Satz wehrten die BayerVolleys beim 23:24 einen Satzball ab und legten damit die Grundlage für den Erfolg.",
    "Nach dem Kölner Satzausgleich setzte sich Leverkusen in den Durchgängen drei und vier wieder deutlich durch."
  ],
  "3122": [
    "Die BayerVolleys verloren das Auswärtsspiel beim TV Dingolfing mit 1:3.",
    "Dingolfing setzte Leverkusen von Beginn an unter Druck und zeigte vor rund 150 Zuschauern eine klare Leistungssteigerung.",
    "Ein spannendes Finish im vierten Satz ging an die Gastgeberinnen, die damit den überraschenden Heimsieg vollendeten."
  ],
  "3132": [
    "Leverkusen besiegte den TV Hörde in der Ostermann-Arena klar mit 3:0.",
    "Die BayerVolleys starteten mit viel Energie und entschieden den ersten Satz bereits nach 19 Minuten mit 25:8.",
    "Hörde steigerte sich im Verlauf, doch Leverkusen blieb fokussiert und sicherte sich verdient alle drei Punkte."
  ],
  "3136": [
    "Die BayerVolleys beendeten die Siegesserie der ESA Grimma Volleys mit einem 3:1-Auswärtserfolg.",
    "Grimma begann mit hohem Tempo und gewann den ersten Satz, anschließend fand Leverkusen immer besser in die Begegnung.",
    "Die Gäste übernahmen ab dem zweiten Durchgang die Kontrolle und drehten das Spiel zu drei wichtigen Punkten."
  ],
  "3144": [
    "Die BayerVolleys unterlagen Eintracht Spontent Düsseldorf in einem umkämpften Heimspiel mit 2:3.",
    "Leverkusen glich zweimal nach Sätzen aus, verlor den Tiebreak jedoch mit 11:15.",
    "Marian Mischo war mit 28 Punkten die herausragende Leverkusener Angreiferin, konnte die knappe Niederlage aber nicht verhindern."
  ],
  "3148": [
    "Leverkusen besiegte den TV Waldgirmes in rund 90 Minuten mit 3:1 und zog in der Tabelle am Gegner vorbei.",
    "Die BayerVolleys beherrschten die ersten beiden Sätze mit druckvollen Aufschlägen, variablem Angriff und stabiler Abwehr.",
    "Nach einem schwächeren dritten Durchgang fanden sie ihre Linie wieder und entschieden den vierten Satz klar für sich."
  ],
  "3157": [
    "Die BayerVolleys verpassten beim VfL Oythe eine Überraschung und verloren mit 1:3.",
    "Leverkusen gewann den ersten Satz mit 25:16, wobei besonders der druckvolle Aufschlag den Favoriten vor große Probleme stellte.",
    "Oythe reagierte danach mit seinen Topspielerinnen und drehte die Begegnung in den folgenden drei Sätzen."
  ],
  "3168": [
    "Leverkusen drehte gegen Neuseenland-Volleys Markkleeberg einen 0:2-Satzrückstand und gewann noch mit 3:2.",
    "In den ersten beiden Durchgängen agierten die BayerVolleys zu fehlerhaft, steigerten sich danach aber deutlich.",
    "Der Tiebreak blieb bis zum Ende offen und ging mit 16:14 an die Gastgeberinnen."
  ],
  "3171": [
    "Die BayerVolleys verloren beim Tabellenführer Rote Raben Vilsbiburg mit 0:3.",
    "Trainer Dirk Sauermann reiste kurzfristig aus Finnland an und stand entgegen der ursprünglichen Planung an der Seitenlinie.",
    "Auch mit dieser Unterstützung konnte Leverkusen die überlegenen Gastgeberinnen nicht entscheidend unter Druck setzen."
  ],
  "3180": [
    "Leverkusen beendete die Saison mit einem 3:0-Heimsieg gegen den BBSC Berlin.",
    "Tigin Yaglioglu feierte bei seiner Rückkehr als Trainer einen gelungenen Einstand, nachdem Dirk Sauermann sein Amt beendet hatte.",
    "Die ersten beiden Sätze gingen deutlich an Bayer, im dritten Durchgang vollendeten die Volleys den Erfolg knapp mit 27:25."
  ],
  "3187": [
    "Leverkusen gewann auch beim VCO Dresden mit 3:1 und machte damit das erfolgreiche Auswärts-Doppelwochenende perfekt.",
    "Bereits am Vortag hatten die BayerVolleys nach verlorenem Auftaktsatz in Grimma gewonnen.",
    "Mit zwei Siegen gegen zuvor besser platzierte Teams trat die Mannschaft die lange Heimreise mit der maximalen Ausbeute an."
  ],
  "3201": [
    "Leverkusen verlor das Heimspiel gegen den VCO Dresden mit 0:3.",
    "Die Einzelsätze endeten 20:25, 19:25 und 22:25 bei insgesamt 61:75 Ballpunkten.",
    "Vor allem im dritten Satz blieb die Partie länger offen, doch Dresden setzte sich auch dort in der Schlussphase durch."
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
