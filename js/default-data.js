// Auto-synced with schema/world-schema.json and data/*.json so index.html works both over HTTP and file://
window.WORLD_SCHEMA = {
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://simlife.local/schemas/bible-zork-world.schema.json",
  "title": "Four Gospels Journey - World Data Schema",
  "description": "Simple, human-readable schema for a Zork-style Biblical text adventure across Matthew, Mark, Luke, and John. Supports cities, travel map coordinates, stories, eyewitness Q&A, roles, scoring, and travel popup quizzes.",
  "type": "object",
  "required": [
    "worldId",
    "title",
    "startLocation",
    "locations"
  ],
  "properties": {
    "worldId": {
      "type": "string",
      "minLength": 1,
      "description": "Unique identifier for this world (used to namespace localStorage saves)."
    },
    "title": {
      "type": "string",
      "minLength": 1,
      "description": "Display title of the adventure world."
    },
    "subtitle": {
      "type": "string",
      "description": "Short subtitle describing the Gospels or theme."
    },
    "introText": {
      "type": "string",
      "description": "Opening text displayed when starting a new journey."
    },
    "startLocation": {
      "type": "string",
      "description": "The 'id' of the starting location (e.g., 'bethlehem')."
    },
    "roles": {
      "type": "array",
      "description": "Optional list of playable traveler personas (if omitted, default Biblical roles are provided).",
      "items": {
        "type": "object",
        "required": [
          "id",
          "name",
          "description"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "icon": {
            "type": "string"
          },
          "description": {
            "type": "string"
          },
          "perspectivePrompt": {
            "type": "string"
          }
        }
      }
    },
    "locations": {
      "type": "array",
      "minItems": 1,
      "description": "List of Biblical cities and settings the player travels through.",
      "items": {
        "type": "object",
        "required": [
          "id",
          "name",
          "description",
          "exits",
          "story"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "region": {
            "type": "string"
          },
          "coords": {
            "type": "object",
            "description": "2D map coordinates (x from West to East, y from North to South).",
            "required": [
              "x",
              "y"
            ],
            "properties": {
              "x": {
                "type": "number"
              },
              "y": {
                "type": "number"
              }
            }
          },
          "description": {
            "type": "string"
          },
          "roleNotes": {
            "type": "object",
            "description": "Optional role-specific observations keyed by role id (e.g., 'disciple', 'pharisee', 'healed', 'stranger').",
            "additionalProperties": {
              "type": "string"
            }
          },
          "exits": {
            "type": "object",
            "description": "Map of direction ('north', 'south', 'east', 'west', 'in', 'out') to target location 'id'.",
            "additionalProperties": {
              "type": "string"
            }
          },
          "story": {
            "type": "object",
            "required": [
              "title",
              "books",
              "verses",
              "paraphrase",
              "keyLesson"
            ],
            "properties": {
              "title": {
                "type": "string"
              },
              "books": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "verses": {
                "type": "string"
              },
              "paraphrase": {
                "type": "string"
              },
              "keyLesson": {
                "type": "string"
              },
              "reflection": {
                "type": "object",
                "description": "Popup checkpoint quiz / reflection question for this city.",
                "required": [
                  "question",
                  "choices",
                  "correctIndex",
                  "explanation"
                ],
                "properties": {
                  "question": {
                    "type": "string"
                  },
                  "choices": {
                    "type": "array",
                    "minItems": 2,
                    "items": {
                      "type": "string"
                    }
                  },
                  "correctIndex": {
                    "type": "integer",
                    "minimum": 0
                  },
                  "explanation": {
                    "type": "string"
                  }
                }
              }
            }
          },
          "items": {
            "type": "array",
            "items": {
              "type": "object",
              "required": [
                "id",
                "name",
                "description"
              ],
              "properties": {
                "id": {
                  "type": "string"
                },
                "name": {
                  "type": "string"
                },
                "aliases": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "description": {
                  "type": "string"
                },
                "portable": {
                  "type": "boolean",
                  "default": false
                },
                "readText": {
                  "type": "string"
                },
                "verse": {
                  "type": "string"
                }
              }
            }
          },
          "characters": {
            "type": "array",
            "items": {
              "type": "object",
              "required": [
                "id",
                "name",
                "description",
                "greeting",
                "qa"
              ],
              "properties": {
                "id": {
                  "type": "string"
                },
                "name": {
                  "type": "string"
                },
                "aliases": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "role": {
                  "type": "string"
                },
                "description": {
                  "type": "string"
                },
                "greeting": {
                  "type": "string"
                },
                "greetingVerse": {
                  "type": "string"
                },
                "fallback": {
                  "type": "string"
                },
                "qa": {
                  "type": "array",
                  "items": {
                    "type": "object",
                    "required": [
                      "topic",
                      "keywords",
                      "answer",
                      "verse"
                    ],
                    "properties": {
                      "topic": {
                        "type": "string"
                      },
                      "sampleQuestion": {
                        "type": "string"
                      },
                      "keywords": {
                        "type": "array",
                        "items": {
                          "type": "string"
                        }
                      },
                      "answer": {
                        "type": "string"
                      },
                      "verse": {
                        "type": "string"
                      },
                      "lesson": {
                        "type": "string"
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
};
window.DEFAULT_WORLD_DATA = {
  "worldId": "four-gospels-journey-v2",
  "title": "Footsteps of Jesus — The Four Gospels Adventure",
  "subtitle": "From the Bethlehem Nativity to the Empty Tomb Across Matthew, Mark, Luke & John",
  "introText": "From a starlit manger in Bethlehem to the hills of Galilee, Jacob's Well in Samaria, and the empty tomb in Jerusalem, walk the roads of Matthew, Mark, Luke, and John! Choose your traveler role, watch your route unfold on the live map, interview eyewitnesses to hear answers paraphrased from Scripture, earn points for every city and story, and pass roadside popup quizzes along the way.",
  "startLocation": "bethlehem",
  "roles": [
    {
      "id": "disciple",
      "name": "Devoted Disciple",
      "icon": "👣",
      "description": "Walking closely behind Rabbi Jesus to learn the Kingdom of God and treasure every parable and sign.",
      "perspectivePrompt": "You listen eagerly as a learner on the Way, asking how to follow Jesus faithfully."
    },
    {
      "id": "stranger",
      "name": "Curious Stranger",
      "icon": "🧭",
      "description": "A traveler from distant lands hearing rumors of a newborn King and miracle-working Teacher.",
      "perspectivePrompt": "Everything in Judea and Galilee is fresh to your eyes—witnesses gladly explain the full story."
    },
    {
      "id": "healed",
      "name": "Person Healed by Jesus",
      "icon": "🌿",
      "description": "Someone whose life and health were restored by Jesus' compassion, traveling in overflowing gratitude.",
      "perspectivePrompt": "Having tasted mercy yourself, your heart notices every hurting person Jesus lifts up."
    },
    {
      "id": "pharisee",
      "name": "Questioning Pharisee",
      "icon": "📜",
      "description": "A scholar steeped in Moses and the Prophets—like Nicodemus—examining whether Jesus truly fulfills Scripture.",
      "perspectivePrompt": "You weigh every sign and teaching carefully against the Torah, Psalms, and Prophets."
    },
    {
      "id": "shepherd",
      "name": "Humble Shepherd",
      "icon": "🐑",
      "description": "A working villager of the hills who marvels that God speaks good news to ordinary, lowly people first.",
      "perspectivePrompt": "You feel right at home among stables, fishing boats, and hillside crowds."
    }
  ],
  "locations": [
    {
      "id": "bethlehem",
      "name": "Bethlehem — Starlit Manger & Shepherd Hills",
      "region": "Judea",
      "coords": {
        "x": 1,
        "y": 4
      },
      "description": "Crisp night air shimmers over Bethlehem, the royal town of King David! Above a humble stone stable-cave, an extraordinary star gleams brightly. Inside, warm lamp-glow falls upon a stone feeding trough—a manger—where newborn baby Jesus rests wrapped in strips of cloth. Amazed shepherds lean on their staffs beside bowed Wise Men from the East! A pilgrim road leads NORTH five miles up to Jerusalem.",
      "roleNotes": {
        "disciple": "As a Disciple, you marvel at John's words: 'The Word became flesh and made His dwelling among us'—beginning right here in a feeding trough!",
        "stranger": "As a Stranger from afar, seeing Eastern Magi welcomed beside local shepherds assures you this Savior came for all nations!",
        "healed": "As One Healed, seeing the Almighty Savior enter the world as a vulnerable infant fills your heart with awe at His humility.",
        "pharisee": "As a Pharisee, Micah 5:2 echoes immediately in your mind: 'But you, Bethlehem Ephrathah... out of you will come for Me one who will be ruler over Israel!'",
        "shepherd": "As a Shepherd, tears of joy fill your eyes—heaven's angels announced the Messiah's birth to night-shift shepherds in the fields first!"
      },
      "exits": {
        "north": "jerusalem"
      },
      "story": {
        "title": "The Nativity — Birth of Jesus, Shepherds & Wise Men",
        "books": [
          "Matthew",
          "Luke",
          "John"
        ],
        "verses": "Luke 1:26–38; Luke 2:1–20; Matthew 1:18–2:15; John 1:14",
        "paraphrase": "In the beginning was the Word, and the Word became flesh and dwelt among us (John 1:14). After the angel Gabriel announced to the virgin Mary in Nazareth that she would conceive the Son of the Most High by the Holy Spirit, an angel of the Lord also assured righteous Joseph in a dream: 'Do not be afraid to take Mary home as your wife... give Him the name Jesus, because He will save His people from their sins'—fulfilling Isaiah's prophecy of Immanuel, 'God with us.' When Caesar Augustus decreed a census, Joseph and Mary traveled to David's town of Bethlehem. Because there was no guest room available for them, Mary wrapped her newborn firstborn Son in cloths and placed Him in a manger. Out in nearby fields, an angel announced to terrified shepherds: 'I bring you good news that will cause great joy for all the people. Today in the town of David a Savior has been born to you; He is the Messiah, the Lord!' Suddenly a heavenly host praised God saying, 'Glory to God in the highest heaven, and on earth peace!' Later, Wise Men (Magi) from the East followed His rising star to Bethlehem, bowed in worship, and presented treasures of gold, frankincense, and myrrh—before Joseph was warned in a dream to flee King Herod's jealousy into Egypt and afterward settle in Nazareth.",
        "keyLesson": "In Jesus' birth, God Himself ('Immanuel — God with us') entered our world in humble love to save His people from their sins, welcoming both lowly shepherds and distant Gentile seekers.",
        "reflection": {
          "question": "In the Nativity accounts (Matthew 1:21 & Luke 2:10–12), why was the child named 'Jesus,' and what sign did the angel give the shepherds?",
          "choices": [
            "Because He would wear a golden crown in Herod's palace",
            "Because He will save His people from their sins; and the sign was a baby wrapped in cloths and lying in a manger",
            "Because Caesar Augustus chose the name during the census"
          ],
          "correctIndex": 1,
          "explanation": "Matthew 1:21 explains the name Jesus ('The Lord Saves'): 'because He will save His people from their sins,' while Luke 2:12 gives the humble sign of a baby wrapped in cloths lying in a manger."
        }
      },
      "items": [
        {
          "id": "stone-manger",
          "name": "Hay-Lined Stone Manger",
          "aliases": [
            "manger",
            "crib",
            "trough",
            "cloths",
            "swaddling"
          ],
          "description": "A carved limestone feeding trough filled with sweet straw—the unmistakable sign the angel promised the shepherds.",
          "portable": false,
          "readText": "Paraphrase of Luke 2:7, 12: 'She wrapped Him in cloths and placed Him in a manger, because there was no guest room available for them... This will be a sign to you!'",
          "verse": "Luke 2:7, 12"
        },
        {
          "id": "frankincense-pouch",
          "name": "Small Vial of Frankincense Resin",
          "aliases": [
            "frankincense",
            "vial",
            "incense",
            "gifts",
            "gold",
            "myrrh"
          ],
          "description": "A fragrant tear of golden-white resin dropped near the Magi's saddlebags—one of the royal gifts of gold, frankincense, and myrrh.",
          "portable": true,
          "verse": "Matthew 2:11"
        }
      ],
      "characters": [
        {
          "id": "mary-nativity",
          "name": "Mary (Mother of Jesus)",
          "aliases": [
            "mary",
            "mother",
            "virgin"
          ],
          "role": "Handmaid of the Lord",
          "description": "Resting beside the manger with quiet wonder, Mary treasures every word spoken by angels and shepherds, pondering them in her heart.",
          "greeting": "My soul glorifies the Lord, and my spirit rejoices in God my Savior! Though we had only this humble stable after the long journey from Nazareth, every promise the angel Gabriel spoke has come true.",
          "greetingVerse": "Luke 1:46–47; Luke 2:19",
          "fallback": "Mary smiles gently beside the manger: 'You may ask me about the angel Gabriel's visit, my song of praise, why we came to Bethlehem, or what I am pondering tonight.'",
          "qa": [
            {
              "topic": "gabriel",
              "sampleQuestion": "What did the angel Gabriel tell you in Nazareth?",
              "keywords": [
                "gabriel",
                "angel",
                "nazareth",
                "conceive",
                "holy spirit",
                "impossible",
                "servant",
                "son of god"
              ],
              "answer": "Gabriel told me, 'Do not be afraid, Mary; you have found favor with God. You will conceive and give birth to a Son, and you are to call Him Jesus. He will be great and will be called the Son of the Most High, and His kingdom will never end!' When I asked how this could be, he said the Holy Spirit would come upon me—for no word from God will ever fail! So I answered, 'I am the Lord's servant. May your word to me be fulfilled.'",
              "verse": "Luke 1:30–38",
              "lesson": "God's miraculous promises are received through humble surrender: 'Nothing is impossible with God.'"
            },
            {
              "topic": "manger",
              "sampleQuestion": "Why was Jesus laid in a manger here in Bethlehem?",
              "keywords": [
                "manger",
                "inn",
                "room",
                "guest",
                "census",
                "caesar",
                "cloths",
                "born",
                "bethlehem"
              ],
              "answer": "Caesar Augustus issued a decree for a census of the entire Roman world, so Joseph and I traveled from Nazareth to Bethlehem because Joseph belongs to the house and line of King David. Every guest room in town was overflowing with travelers, so when my baby was born, I wrapped Him snugly in cloths and laid Him in this manger.",
              "verse": "Luke 2:1–7",
              "lesson": "God used even a Roman emperor's census to fulfill prophecy in Bethlehem, while the King of heaven entered our world in utter humility."
            },
            {
              "topic": "song",
              "sampleQuestion": "Why did you praise God so joyfully when visiting Elizabeth?",
              "keywords": [
                "song",
                "magnificat",
                "praise",
                "elizabeth",
                "humble",
                "mighty",
                "mercy",
                "ponder",
                "heart"
              ],
              "answer": "When my relative Elizabeth greeted me and the child in her womb leaped for joy, praise poured from my heart! God has been mindful of the humble state of His servant—He scatters the proud, lifts up the humble, fills the hungry with good things, and remembers His mercy to Abraham's family forever. Tonight I am treasuring all these wonders and pondering them in my heart.",
              "verse": "Luke 1:41–55; Luke 2:19",
              "lesson": "Mary models both exuberant gratitude for God's faithfulness and quiet meditation on His works."
            }
          ]
        },
        {
          "id": "joseph-nativity",
          "name": "Joseph (Son of David)",
          "aliases": [
            "joseph",
            "carpenter",
            "father",
            "husband"
          ],
          "role": "Guardian from David's Royal Line",
          "description": "A steady, protective carpenter adjusting a warm wool blanket beside Mary and the Child, attentive to every word from God.",
          "greeting": "Peace be with you, friend. Truly, God is with us—Immanuel! Whenever fear or confusion arose, the Lord sent His angel in a dream to guide every step our family takes.",
          "greetingVerse": "Matthew 1:20–24",
          "fallback": "Joseph nods thoughtfully: 'Ask me about the angel's dream, what the name Jesus and Immanuel mean, or how God protects the Child from King Herod.'",
          "qa": [
            {
              "topic": "dream",
              "sampleQuestion": "What did the angel tell you in your dream about Mary and the Child's name?",
              "keywords": [
                "dream",
                "angel",
                "afraid",
                "wife",
                "name",
                "jesus",
                "save",
                "sins",
                "immanuel"
              ],
              "answer": "Before we were married, I planned to break our engagement quietly so Mary wouldn't face disgrace. But an angel of the Lord appeared to me in a dream saying, 'Joseph son of David, do not be afraid to take Mary home as your wife, because what is conceived in her is from the Holy Spirit. She will give birth to a Son, and you are to give Him the name Jesus, because He will save His people from their sins!' That fulfills the prophet's word: they will call Him Immanuel—which means 'God with us.'",
              "verse": "Matthew 1:19–25",
              "lesson": "Both Jesus' saving mission ('He will save His people from their sins') and divine presence ('God with us') were proclaimed from the start."
            },
            {
              "topic": "herod",
              "sampleQuestion": "Why is King Herod troubled, and where will you take the Child to keep Him safe?",
              "keywords": [
                "herod",
                "egypt",
                "flee",
                "safe",
                "protect",
                "king",
                "danger",
                "return"
              ],
              "answer": "King Herod clings fiercely to his throne and grew deeply disturbed hearing of a newborn King! Whenever danger threatens, God warns me in dreams: we must slip away by night to Egypt until Herod is gone—fulfilling 'Out of Egypt I called My Son'—and later raise Jesus safely in Galilee at Nazareth.",
              "verse": "Matthew 2:3, 13–15, 19–23",
              "lesson": "Joseph's prompt obedience to God's word protected the young Messiah from earthly tyrants."
            }
          ]
        },
        {
          "id": "shepherd-eliab",
          "name": "Eliab the Shepherd",
          "aliases": [
            "shepherd",
            "shepherds",
            "eliab",
            "herdsman"
          ],
          "role": "Eyewitness from the Bethlehem Fields",
          "description": "Still breathless from running in from the dark pastures, gripping a weathered shepherd's crook with shining eyes.",
          "greeting": "You should have seen the sky over our sheepfold tonight! One moment it was pitch dark—the next, the glory of the Lord shone all around us and heaven burst into song!",
          "greetingVerse": "Luke 2:8–14",
          "fallback": "Eliab leans excitedly on his crook: 'Ask me what the angels sang in the fields, what sign we were given, or what we are telling the whole town!'",
          "qa": [
            {
              "topic": "angels",
              "sampleQuestion": "What happened while you were watching your flocks at night?",
              "keywords": [
                "angels",
                "angel",
                "sky",
                "glory",
                "fields",
                "sheep",
                "flocks",
                "song",
                "peace",
                "terrified",
                "joy"
              ],
              "answer": "We were out in the fields keeping watch over our flocks at night when an angel of the Lord appeared and God's glory shone around us! We were terrified, so the angel said, 'Do not be afraid! I bring you good news that will cause great joy for all the people. Today in the town of David a Savior has been born to you; He is the Messiah, the Lord!' Then a vast company of the heavenly host appeared, praising God: 'Glory to God in the highest heaven, and on earth peace to those on whom His favor rests!'",
              "verse": "Luke 2:8–14",
              "lesson": "The Gospel is 'good news of great joy for all the people,' bringing glory to God and peace to humanity."
            },
            {
              "topic": "sign",
              "sampleQuestion": "How did you know where to find the newborn Messiah?",
              "keywords": [
                "sign",
                "find",
                "hurried",
                "baby",
                "tell",
                "spread",
                "manger"
              ],
              "answer": "The angel gave us an unmistakable sign: 'You will find a baby wrapped in cloths and lying in a manger.' A King in a feeding trough—where even poor shepherds aren't turned away at the door! We hurried off, found Mary, Joseph, and the Baby just as we had been told, and now we are telling everyone while glorifying and praising God!",
              "verse": "Luke 2:12, 15–20",
              "lesson": "Hearing good news from God leads to eager faith, worship, and sharing what we have seen and heard."
            }
          ]
        },
        {
          "id": "magi-balthazar",
          "name": "Balthazar of the Magi",
          "aliases": [
            "magi",
            "wise men",
            "wise man",
            "balthazar",
            "east",
            "kings"
          ],
          "role": "Astronomer-Sage from the East",
          "description": "Dressed in embroidered Eastern travel robes beside ornate chests of gold, frankincense, and myrrh.",
          "greeting": "Across hundreds of desert miles we followed His rising star, asking, 'Where is the One who has been born King of the Jews?' When the star stopped right here, we were overjoyed beyond measure!",
          "greetingVerse": "Matthew 2:1–2, 9–10",
          "fallback": "Balthazar bows respectfully: 'Ask me about the rising star, what the chief priests read from Micah's prophecy, or the meaning of our three gifts!'",
          "qa": [
            {
              "topic": "star",
              "sampleQuestion": "How did the star and the Scriptures lead you to Bethlehem?",
              "keywords": [
                "star",
                "east",
                "jerusalem",
                "prophecy",
                "micah",
                "priests",
                "scribes",
                "lead"
              ],
              "answer": "We saw His star when it rose in the East and came first to Jerusalem to worship Him. King Herod gathered the chief priests and teachers of the law, who read from the prophet Micah: 'But you, Bethlehem, in the land of Judah, are by no means least among the rulers of Judah; for out of you will come a ruler who will shepherd My people Israel!' Heading south from Jerusalem, the star went ahead of us until it stopped right over the place where the Child was!",
              "verse": "Matthew 2:1–10",
              "lesson": "Creation's signs pointed the Magi forward, while God's written Word pinpointed Bethlehem as the promised Messiah's birthplace."
            },
            {
              "topic": "gifts",
              "sampleQuestion": "What gifts did you bring to Jesus, and why didn't you return to Herod?",
              "keywords": [
                "gifts",
                "gold",
                "frankincense",
                "myrrh",
                "treasure",
                "treasures",
                "worship",
                "herod",
                "route"
              ],
              "answer": "Seeing the Child with His mother Mary, we bowed down and worshiped Him! Opening our treasures, we presented Him with gifts fit for a divine, sacrificial King: gold, frankincense, and myrrh. Though Herod claimed he wanted to worship too, God warned us in a dream not to go back to Herod—so we will return to our country by another route!",
              "verse": "Matthew 2:11–12",
              "lesson": "True seekers from all nations bow in worship before Jesus, giving Him their finest treasures and obeying God over earthly rulers."
            }
          ]
        }
      ]
    },
    {
      "id": "jerusalem",
      "name": "Jerusalem — Temple Courts, Upper Room & Garden Tomb",
      "region": "Judea",
      "coords": {
        "x": 1,
        "y": 3
      },
      "description": "Cream-white limestone colonnades of Jerusalem's grand Temple gleam in the sunlight! Here righteous Simeon once blessed the infant Jesus and twelve-year-old Jesus amazed teachers; here Nicodemus came by night, a poor widow dropped two copper coins, Jesus shared the Upper Room meal, gave His life at Golgotha, and rose from the garden tomb! Roads lead SOUTH to Bethlehem, WEST to Emmaus, EAST to Bethany, and NORTH into Samaria.",
      "roleNotes": {
        "disciple": "As a Disciple, the Upper Room words echo deeply: 'Love one another: as I have loved you, so you must love one another' (John 13:34).",
        "stranger": "As a Stranger, hearing Simeon call Jesus 'a light for revelation to the Gentiles' and hearing John 3:16 ('for God so loved the world') welcomes you home!",
        "healed": "As One Healed, looking toward Calvary reminds you that by His wounds and outpoured blood, our deepest sickness—sin—is forgiven.",
        "pharisee": "As a Pharisee, seeing respected council member Nicodemus listening earnestly to Jesus about being 'born again' challenges your own heart!",
        "shepherd": "As a Shepherd, knowing Jesus called Himself the Good Shepherd who lays down His life for the sheep (John 10:11) brings tears to your eyes."
      },
      "exits": {
        "south": "bethlehem",
        "west": "emmaus",
        "east": "bethany",
        "north": "sychar"
      },
      "story": {
        "title": "Born Again, Greatest Love, The Cross & The Empty Tomb",
        "books": [
          "Matthew",
          "Mark",
          "Luke",
          "John"
        ],
        "verses": "Luke 2:25–52; John 3:1–21; Mark 12:28–44; Luke 22:19–20; Matthew 28:1–10; John 20:1–29",
        "paraphrase": "Throughout Jesus' life, Jerusalem witnessed God's redemptive plan. Forty days after His birth, righteous Simeon held the infant Jesus in the Temple praising God for 'Your salvation... a light for revelation to the Gentiles,' and at age twelve young Jesus sat among the teachers in His Father's house. During His ministry, Pharisee ruler Nicodemus visited Jesus at night and heard: 'Very truly I tell you, no one can see the kingdom of God unless they are born again... For God so loved the world that He gave His one and only Son, that whoever believes in Him shall not perish but have eternal life!' In the Temple, Jesus taught the Greatest Commandment (loving God wholeheartedly and loving our neighbor) and praised a poor widow's two copper coins. In the Upper Room, He washed His disciples' feet (John 13) and gave the bread and cup of the new covenant. Crucified at Golgotha—praying 'Father, forgive them' and crying 'It is finished!' (John 19:30)—Jesus rose bodily on the third day! Angels announced at the empty tomb, 'He has risen, just as He said!' Mary Magdalene met the risen Lord in the garden, and when doubting Thomas saw Jesus' hands and side, he exclaimed: 'My Lord and my God!'",
        "keyLesson": "God so loved the world that He gave His one and only Son—who died for our sins and rose victorious from the grave so everyone who believes receives eternal life.",
        "reflection": {
          "question": "When Pharisee leader Nicodemus came to Jesus at night in Jerusalem (John 3:3, 16), what did Jesus teach about entering God's Kingdom and eternal life?",
          "choices": [
            "Only wealthy Temple donors can enter God's Kingdom",
            "We must be born again by the Spirit, and whoever believes in God's one and only Son receives eternal life",
            "We must memorize three hundred Roman laws"
          ],
          "correctIndex": 1,
          "explanation": "In John 3:3–16, Jesus taught Nicodemus that we must be born again of the Spirit, because 'God so loved the world that He gave His one and only Son, that whoever believes in Him shall not perish but have eternal life.'"
        }
      },
      "items": [
        {
          "id": "treasury-chest",
          "name": "Temple Treasury Offering Chest",
          "aliases": [
            "chest",
            "treasury",
            "coins",
            "mites"
          ],
          "description": "A brass offering trumpet in the Temple court where a poor widow dropped two tiny copper coins—all she had to live on.",
          "portable": false,
          "verse": "Mark 12:41–44; Luke 21:1–4"
        },
        {
          "id": "empty-tomb-linen",
          "name": "Dawn Resurrection Scroll",
          "aliases": [
            "scroll",
            "dawn",
            "tomb",
            "note"
          ],
          "description": "A joyful eyewitness parchment summarizing the empty tomb seen by the women, Peter, and John.",
          "portable": true,
          "readText": "Paraphrase of Matthew 28:5–6, Luke 24:5–6 & John 20:6–8: 'Do not be afraid! Why look for the living among the dead? He is not here; He has risen, just as He said—and the head cloth lay neatly folded by itself!'",
          "verse": "Matthew 28:6; Luke 24:6; John 20:7"
        }
      ],
      "characters": [
        {
          "id": "nicodemus",
          "name": "Nicodemus",
          "aliases": [
            "nicodemus",
            "pharisee",
            "ruler",
            "scholar"
          ],
          "role": "Pharisee & Seeker by Night",
          "description": "A dignified member of the Jewish ruling council carrying myrrh and aloes, forever changed by his midnight conversation with Jesus.",
          "greeting": "Shalom, traveler. Once I crept to Jesus in the dark because I feared what fellow Pharisees would say—yet the light of His words in John 3 changed my heart forever!",
          "greetingVerse": "John 3:1–2; John 19:39",
          "fallback": "Nicodemus leans in thoughtfully: 'Ask me what Jesus meant by being born again, what He said about God loving the world, or about Simeon's Temple blessing.'",
          "qa": [
            {
              "topic": "born again",
              "sampleQuestion": "What did Jesus mean when He told you, 'You must be born again'?",
              "keywords": [
                "born",
                "again",
                "spirit",
                "wind",
                "old",
                "kingdom",
                "night",
                "water"
              ],
              "answer": "I asked how someone already grown old could enter their mother's womb a second time! Jesus explained: 'Very truly I tell you, no one can enter the kingdom of God unless they are born of water and the Spirit. Flesh gives birth to flesh, but the Spirit gives birth to spirit.' Like the wind you hear though you cannot see where it comes from, God's Spirit makes dead hearts brand new!",
              "verse": "John 3:3–8",
              "lesson": "Religion on the outside cannot save us; God's Holy Spirit gives us new spiritual birth from above."
            },
            {
              "topic": "loved",
              "sampleQuestion": "How does God save the world through His Son?",
              "keywords": [
                "love",
                "loved",
                "world",
                "john 3 16",
                "believe",
                "perish",
                "eternal life",
                "snake",
                "lifted",
                "condemn"
              ],
              "answer": "Just as Moses lifted up the bronze snake in the wilderness so bitten Israelites who looked lived, Jesus said the Son of Man must be lifted up on the cross! 'For God so loved the world that He gave His one and only Son, that whoever believes in Him shall not perish but have eternal life. For God did not send His Son into the world to condemn the world, but to save the world through Him!'",
              "verse": "John 3:14–17",
              "lesson": "God's heart toward the world is sacrificial love—eternal life comes through trusting Jesus lifted up for us."
            },
            {
              "topic": "simeon",
              "sampleQuestion": "What happened here in the Temple when Jesus was a child?",
              "keywords": [
                "simeon",
                "anna",
                "baby",
                "twelve",
                "boy",
                "temple",
                "parents",
                "light",
                "gentiles"
              ],
              "answer": "Temple elders still remember devout Simeon cradling baby Jesus and praying, 'My eyes have seen Your salvation... a light for revelation to the Gentiles, and the glory of Your people Israel,' while aged prophetess Anna gave thanks! And at twelve years old, Jesus sat right here listening and asking deep questions, telling Mary and Joseph: 'Didn't you know I had to be in My Father's house?'",
              "verse": "Luke 2:28–38, 46–49",
              "lesson": "Even from infancy and boyhood in Luke 2, Jesus was recognized as God's salvation and knew God intimately as His Father."
            }
          ]
        },
        {
          "id": "mary-magdalene",
          "name": "Mary Magdalene",
          "aliases": [
            "mary",
            "magdalene",
            "garden",
            "witness"
          ],
          "role": "First Witness of the Risen Lord",
          "description": "Radiant with joy after encountering the risen Jesus outside the empty garden tomb at sunrise.",
          "greeting": "I have seen the Lord! I stood weeping outside the empty tomb thinking someone had taken Him away—until Jesus spoke one word: 'Mary!'",
          "greetingVerse": "John 20:16–18; Matthew 28:9",
          "fallback": "Mary Magdalene beams: 'Ask me about the cross, how Jesus called my name at the tomb, or how doubting Thomas came to believe!'",
          "qa": [
            {
              "topic": "cross",
              "sampleQuestion": "What did Jesus say and accomplish on the cross?",
              "keywords": [
                "cross",
                "crucified",
                "finished",
                "forgive",
                "paradise",
                "thief",
                "curtain",
                "centurion"
              ],
              "answer": "On the cross He prayed, 'Father, forgive them,' promised a repentant thief 'Today you will be with Me in paradise,' entrusted His mother to beloved John, and declared triumphantly, 'It is finished!'—meaning our debt was paid in full! As the Temple curtain tore in two from top to bottom, the centurion confessed, 'Surely He was the Son of God!'",
              "verse": "Luke 23:34, 43; John 19:26–30; Matthew 27:51, 54",
              "lesson": "Together all four Gospels show the fullness of the cross: forgiveness, finished atonement, and open access to God."
            },
            {
              "topic": "resurrection",
              "sampleQuestion": "What happened at the tomb on Sunday morning, and what about Thomas?",
              "keywords": [
                "tomb",
                "risen",
                "empty",
                "mary",
                "gardener",
                "thomas",
                "doubt",
                "hands",
                "side",
                "believe"
              ],
              "answer": "After angels rolled back the stone saying 'He has risen!', I wept in the garden mistaking Him for the gardener—until He said, 'Mary!' Later Jesus stood among the disciples saying 'Peace be with you!' Thomas wasn't there and doubted until eight days later when Jesus invited him to touch His hands and side. Thomas cried out, 'My Lord and my God!' And Jesus said: 'Blessed are those who have not seen and yet have believed!'",
              "verse": "Matthew 28:2–6; John 20:14–29",
              "lesson": "Jesus meets both grieving hearts and honest doubters personally—blessing everyone today who trusts Him without seeing physically."
            }
          ]
        }
      ]
    },
    {
      "id": "emmaus",
      "name": "Road to Emmaus — Sunset Village Inn",
      "region": "Judea",
      "coords": {
        "x": 0,
        "y": 3
      },
      "description": "Seven miles west of Jerusalem, amber sunset light warms a village inn at Emmaus. Upon the wooden supper table rests a freshly broken loaf of bread beside glowing oil lamps. The road runs EAST back to Jerusalem.",
      "roleNotes": {
        "disciple": "As a Disciple, hearing how all the Scriptures point to Jesus sets your own heart burning within you!",
        "stranger": "As a Stranger, you smile knowing Cleopas asked the disguised Lord if He was 'the only visitor to Jerusalem' who didn't know recent events!",
        "healed": "As One Healed, seeing sorrowful downcast faces healed into triumphant joy reminds you Jesus restores troubled hearts too.",
        "pharisee": "As a Pharisee, hearing Jesus trace the Messiah from Moses through all the Prophets unlocks Scriptures you read your whole life!",
        "shepherd": "As a Shepherd, simple hospitality—sharing an evening loaf at a village table—became the moment the King revealed Himself!"
      },
      "exits": {
        "east": "jerusalem"
      },
      "story": {
        "title": "Burning Hearts & Broken Bread at Emmaus",
        "books": [
          "Luke",
          "Mark"
        ],
        "verses": "Luke 24:13–35; Mark 16:12–13",
        "paraphrase": "On resurrection afternoon, Cleopas and another follower walked seven miles from Jerusalem to Emmaus with downcast faces, grieving Jesus' crucifixion. The risen Jesus drew near and walked with them, though their eyes were kept from recognizing Him. Gently rebuking how slow they were to believe all the prophets spoke—'Did not the Messiah have to suffer these things and then enter His glory?'—He began with Moses and all the Prophets and explained everything written in the Scriptures concerning Himself! Invited inside for evening supper, Jesus took bread, gave thanks, broke it, and gave it to them. Immediately their eyes were opened and they recognized Him! Exclaiming, 'Were not our hearts burning within us while He talked with us on the road and opened the Scriptures to us?' they hurried right back to Jerusalem announcing: 'It is true! The Lord has risen!'",
        "keyLesson": "Every part of the Bible points to Jesus—the Messiah who suffered before entering glory—and walking with Him sets discouraged hearts ablaze.",
        "reflection": {
          "question": "On the road to Emmaus (Luke 24:26–32), what caused the two disciples' hearts to burn within them before recognizing Jesus at the table?",
          "choices": [
            "Running uphill for seven miles without water",
            "Jesus opening Moses and all the Prophets to explain everything in the Scriptures concerning Himself",
            "Sitting beside a roaring fireplace at the inn"
          ],
          "correctIndex": 1,
          "explanation": "In Luke 24:27, 32, Jesus explained everything in Moses and all the Prophets concerning Himself, making their hearts burn within them before opening their eyes as He broke the bread."
        }
      },
      "items": [
        {
          "id": "emmaus-scroll",
          "name": "Prophets & Messiah Study Scroll",
          "aliases": [
            "scroll",
            "moses",
            "prophets",
            "bread"
          ],
          "description": "Parchment notes from the Emmaus inn table tracing how Moses, Psalms, and the Prophets foretold the risen Christ.",
          "portable": true,
          "readText": "Paraphrase of Luke 24:27, 44: 'Everything written about Me in the Law of Moses, the Prophets, and the Psalms must be fulfilled!'",
          "verse": "Luke 24:27, 44"
        }
      ],
      "characters": [
        {
          "id": "cleopas",
          "name": "Cleopas",
          "aliases": [
            "cleopas",
            "disciple",
            "traveler"
          ],
          "role": "Eyewitness on the Emmaus Road",
          "description": "Tying his cloak to rush back to Jerusalem, beaming beside the warm broken bread on the supper table.",
          "greeting": "He is risen indeed! We thought our hope had died on Friday, yet Jesus Himself walked beside us opening the Scriptures until our hearts burned within us!",
          "greetingVerse": "Luke 24:32–34",
          "fallback": "Cleopas gestures to the table: 'Ask me about our walk on the road, what Jesus taught from Moses and the Prophets, or how we recognized Him!'",
          "qa": [
            {
              "topic": "scriptures",
              "sampleQuestion": "What did Jesus teach you from Moses and the Prophets on the road?",
              "keywords": [
                "scriptures",
                "moses",
                "prophets",
                "suffer",
                "glory",
                "bible",
                "burning",
                "heart",
                "sad"
              ],
              "answer": "When we told Him how crushed we were by the crucifixion, He asked, 'Did not the Messiah have to suffer these things and then enter His glory?' Starting with Moses and all the Prophets, He showed how the entire Bible points to Himself—setting our hearts on fire!",
              "verse": "Luke 24:25–27, 32",
              "lesson": "The cross was never an accident—all Scripture reveals God's plan for the Messiah to save through suffering and rise in glory."
            },
            {
              "topic": "bread",
              "sampleQuestion": "How were your eyes opened to recognize Jesus?",
              "keywords": [
                "bread",
                "broke",
                "eyes",
                "opened",
                "recognize",
                "table",
                "stay",
                "supper"
              ],
              "answer": "We urged Him, 'Stay with us, for evening is falling.' At the table He took bread, blessed it, broke it, and handed it to us—and right then our eyes were opened and we saw it was Jesus!",
              "verse": "Luke 24:29–31, 35",
              "lesson": "Inviting Jesus to dwell with us opens our spiritual eyes to recognize His living presence."
            }
          ]
        }
      ]
    },
    {
      "id": "bethany",
      "name": "Bethany — Mount of Olives & Lazarus's Tomb",
      "region": "Judea",
      "coords": {
        "x": 2,
        "y": 3
      },
      "description": "Olive groves shade the hillside village of Bethany just east of Jerusalem. Near Martha and Mary's welcoming courtyard—still fragrant with costly nard perfume—stands an open rock-cut tomb with its stone rolled away! Roads lead WEST over the Mount of Olives into Jerusalem and EAST down the canyon road to Jericho.",
      "roleNotes": {
        "disciple": "As a Disciple, Mary sitting attentively at Jesus' feet reminds you that listening to His word is the 'one thing needed.'",
        "stranger": "As a Stranger, meeting a man who walked out of his own grave after four days leaves you breathless at Jesus' power!",
        "healed": "As One Healed, seeing Jesus weep openly beside His friends' grief before raising Lazarus moves you deeply—He shares our tears!",
        "pharisee": "As a Pharisee, you know Jewish mourning lasts past day three—raising Lazarus on the fourth day proves undeniable divine creation power!",
        "shepherd": "As a Shepherd, watching pilgrims wave branches for the humble King riding a donkey colt delights your heart."
      },
      "exits": {
        "west": "jerusalem",
        "east": "jericho"
      },
      "story": {
        "title": "Mary & Martha, Costly Perfume & Raising Lazarus",
        "books": [
          "Matthew",
          "Mark",
          "Luke",
          "John"
        ],
        "verses": "Luke 10:38–42; John 11:1–44; John 12:1–8; Mark 14:3–9; Matthew 21:1–9",
        "paraphrase": "In Bethany lived three siblings Jesus dearly loved: Martha, Mary, and Lazarus. Earlier, while Martha worried over many serving tasks, Mary sat at the Lord's feet listening to His word—choosing the 'one thing needed' (Luke 10:42). Later, when Lazarus died and lay in the tomb four days, grieving Martha met Jesus and heard His mighty declaration: 'I am the resurrection and the life. The one who believes in Me will live, even though they die!' Moved to tears alongside Mary ('Jesus wept,' John 11:35), Jesus ordered the tomb stone removed, prayed to the Father, and called in a loud voice: 'Lazarus, come out!' Out walked the dead man alive! Days before Passover, Mary poured a pound of pure nard on Jesus' feet (and head), filling the whole house with fragrance as Jesus prepared to ride a humble colt over the Mount of Olives into Jerusalem amid cries of 'Hosanna to the Son of David!'",
        "keyLesson": "Jesus weeps with us in our grief, invites us to treasure His word above anxious busyness, and is Himself the Resurrection and the Life.",
        "reflection": {
          "question": "Before calling Lazarus out of the tomb after four days in Bethany (John 11:25–26), what 'I AM' statement did Jesus declare to Martha?",
          "choices": [
            "'I am the resurrection and the life. The one who believes in Me will live, even though they die'",
            "'I am building a stone fortress on the Mount of Olives'",
            "'I am waiting until the end of time to help you'"
          ],
          "correctIndex": 0,
          "explanation": "In John 11:25–26, Jesus revealed that resurrection isn't merely a future event—He Himself is 'the resurrection and the life,' conquering death for all who believe in Him."
        }
      },
      "items": [
        {
          "id": "olive-palm-branch",
          "name": "Mount of Olives Palm & Olive Branch",
          "aliases": [
            "branch",
            "palm",
            "olive"
          ],
          "description": "A green branch waved along the Bethany ridge as crowds shouted, 'Hosanna to the Son of David! Blessed is He who comes in the name of the Lord!'",
          "portable": true,
          "verse": "Matthew 21:8–9; John 12:13"
        }
      ],
      "characters": [
        {
          "id": "martha-bethany",
          "name": "Martha of Bethany",
          "aliases": [
            "martha",
            "sister"
          ],
          "role": "Confessor of Faith & Hostess",
          "description": "Welcoming travelers with peaceful grace, pointing with awe toward the empty tomb where her brother lay four days.",
          "greeting": "Welcome to Bethany! Jesus taught me both to lay down anxious worry at His feet—and to trust Him even in front of a sealed grave!",
          "greetingVerse": "Luke 10:41–42; John 11:25–27",
          "fallback": "Martha smiles warmly: 'Ask me about overcoming worry while serving, or what Jesus declared to me before raising my brother Lazarus!'",
          "qa": [
            {
              "topic": "resurrection",
              "sampleQuestion": "What did Jesus tell you when Lazarus had been in the tomb four days?",
              "keywords": [
                "lazarus",
                "resurrection",
                "life",
                "four days",
                "tomb",
                "dead",
                "believe",
                "live",
                " wept",
                "tears"
              ],
              "answer": "I told Him, 'Lord, if You had been here, my brother would not have died!' When I said I knew Lazarus would rise at the last day, Jesus looked at me and said: 'I am the resurrection and the life. The one who believes in Me will live, even though they die; and whoever lives by believing in Me will never die. Do you believe this?' I answered, 'Yes, Lord! I believe that You are the Messiah, the Son of God!' Then Jesus wept with us, ordered the stone rolled away, and shouted, 'Lazarus, come out!'",
              "verse": "John 11:21–27, 35, 43–44",
              "lesson": "Jesus both shares our tears of sorrow ('Jesus wept') and holds sovereign victory over life and death."
            },
            {
              "topic": "worry",
              "sampleQuestion": "What did Jesus teach you when you felt overwhelmed by serving?",
              "keywords": [
                "worry",
                "worried",
                "serving",
                "mary",
                "kitchen",
                "one thing",
                "distracted"
              ],
              "answer": "When I complained that Mary sat listening while I worked alone, Jesus said tenderly: 'Martha, Martha, you are worried and upset about many things, but few things are needed—or indeed only one. Mary has chosen what is better, and it will not be taken away from her.'",
              "verse": "Luke 10:40–42",
              "lesson": "Sitting at Jesus' feet to hear His word must always come before frantic busyness."
            }
          ]
        },
        {
          "id": "lazarus",
          "name": "Lazarus of Bethany",
          "aliases": [
            "lazarus",
            "brother"
          ],
          "role": "Living Witness Raised After Four Days",
          "description": "Healthy, smiling, and very much alive at the supper table, greeting crowds who traveled from Jerusalem just to see him!",
          "greeting": "Yes, touch my hand—I am truly alive! Four days wrapped in linen inside that dark cave, until the voice of Jesus called me out by name!",
          "greetingVerse": "John 11:43–44; John 12:9",
          "fallback": "Lazarus laughs joyfully: 'Ask me what happened at the tomb or how my sister Mary honored Jesus at our dinner!'",
          "qa": [
            {
              "topic": "come out",
              "sampleQuestion": "What happened when Jesus called your name outside the tomb?",
              "keywords": [
                "tomb",
                "grave",
                "linen",
                "unbind",
                "free",
                "voice",
                "name",
                "four",
                "miracle"
              ],
              "answer": "Death itself cannot ignore the voice of Jesus! When He cried out, 'Lazarus, come out!' life surged back into me at once. I walked out still wrapped in burial strips, and Jesus told our friends: 'Take off the grave clothes and let him go!'",
              "verse": "John 11:43–44",
              "lesson": "Jesus calls dead hearts to life by name and sets us free from everything that bound us."
            },
            {
              "topic": "perfume",
              "sampleQuestion": "How did Mary show her gratitude at the Bethany supper?",
              "keywords": [
                "mary",
                "perfume",
                "nard",
                "alabaster",
                "feet",
                "hair",
                "judas",
                "waste",
                "burial"
              ],
              "answer": "At our dinner given in Jesus' honor, Mary took a pound of pure nard worth a year's wages, poured it out, and wiped Jesus' feet with her hair until the whole house was filled with fragrance! When Judas grumbled about the cost, Jesus defended her loving gift as preparation for His burial.",
              "verse": "John 12:2–8; Mark 14:3–9",
              "lesson": "Extravagant gratitude poured out on Jesus is never wasted—its fragrance fills the whole world."
            }
          ]
        }
      ]
    },
    {
      "id": "jericho",
      "name": "Jericho — Sycamore Road & Palm Gate",
      "region": "Jordan Plain",
      "coords": {
        "x": 3,
        "y": 3
      },
      "description": "Date palms sway in the warm breeze of oasis Jericho. Beside the dusty city gate lies a blind beggar's discarded wool cloak, while down the street a spreading sycamore-fig tree shades Zacchaeus's courtyard! Roads climb WEST up the rugged pass to Bethany and run NORTH along the Jordan River.",
      "roleNotes": {
        "disciple": "As a Disciple, seeing healed Bartimaeus immediately follow Jesus up the road inspires your own faithfulness.",
        "stranger": "As a Stranger, hearing the Good Samaritan story set on this very road shows neighbor-love crosses every border!",
        "healed": "As One Healed, Bartimaeus's shout—'Son of David, have mercy on me!'—sounds just like your own cry of faith!",
        "pharisee": "As a Pharisee, watching despised tax collector Zacchaeus joyfully repay fourfold challenges every prejudice about who can be saved!",
        "shepherd": "As a Shepherd, knowing Jesus seeks and saves one lost person like a shepherd finding one lost sheep warms your heart."
      },
      "exits": {
        "west": "bethany",
        "north": "jordan-river"
      },
      "story": {
        "title": "Blind Bartimaeus, Zacchaeus & The Good Samaritan Road",
        "books": [
          "Matthew",
          "Mark",
          "Luke"
        ],
        "verses": "Matthew 20:29–34; Mark 10:46–52; Luke 10:25–37; Luke 18:35–19:10",
        "paraphrase": "Jericho sits at the bottom of the steep canyon road from Jerusalem—the setting of Jesus' Parable of the Good Samaritan, where a merciful Samaritan cared for a wounded traveler passed by others, teaching us to 'Go and do likewise' (Luke 10:37). Outside Jericho, blind Bartimaeus (and his companion, Matthew 20:30) cried out, 'Lord, Son of David, have mercy on us!' Refusing to be silenced by the crowd, he threw aside his cloak when Jesus called, asked to see, and received sight through faith, following Jesus with praise! Inside Jericho, wealthy chief tax collector Zacchaeus climbed a sycamore-fig tree because he was short. Looking up, Jesus called him down to stay at his house! Moved by grace to give half his wealth to the poor and repay anyone cheated fourfold, Zacchaeus heard Jesus proclaim: 'Today salvation has come to this house... For the Son of Man came to seek and to save the lost.'",
        "keyLesson": "Jesus stops for persistent cries of mercy, seeks and saves the lost by grace, and calls us to show neighborly mercy to all.",
        "reflection": {
          "question": "In Jericho (Luke 19:5–10), what transformed Zacchaeus from a greedy tax collector into a generous giver to the poor?",
          "choices": [
            "Strict threats from the town council",
            "Jesus looking up into the sycamore tree, calling him by name, and welcoming him with saving grace",
            "Falling out of the sycamore branches"
          ],
          "correctIndex": 1,
          "explanation": "In Luke 19:5–10, Jesus sought Zacchaeus out personally with grace before Zacchaeus ever changed—and that grace transformed his heart, proving 'the Son of Man came to seek and to save the lost.'"
        }
      },
      "items": [
        {
          "id": "sycamore-fig",
          "name": "Sycamore-Fig Leaf & Branch",
          "aliases": [
            "sycamore",
            "tree",
            "leaf",
            "fig"
          ],
          "description": "A broad green leaf from the low-branching sycamore tree Zacchaeus climbed to catch sight of Jesus.",
          "portable": true,
          "verse": "Luke 19:4"
        }
      ],
      "characters": [
        {
          "id": "zacchaeus",
          "name": "Zacchaeus",
          "aliases": [
            "zacchaeus",
            "tax collector",
            "collector"
          ],
          "role": "Transformed Chief Tax Collector",
          "description": "Short in stature but towering in newfound joy as he hands bags of silver to Jericho's poor.",
          "greeting": "Come in! Today salvation came to my house—Jesus looked right up into that sycamore tree, knew my name, and came home with me!",
          "greetingVerse": "Luke 19:5, 9",
          "fallback": "Zacchaeus beams: 'Ask me why I climbed the tree, how my money changed hands, or what Jesus said about the lost!'",
          "qa": [
            {
              "topic": "lost",
              "sampleQuestion": "What happened when Jesus stopped beneath your sycamore tree?",
              "keywords": [
                "tree",
                "sycamore",
                "short",
                "house",
                "poor",
                "half",
                "four",
                "lost",
                "salvation",
                "money"
              ],
              "answer": "Too short to see past the crowd, I climbed the sycamore tree ahead of Him. Jesus looked up and said, 'Zacchaeus, come down immediately. I must stay at your house today!' His kindness broke my greed—I pledged half my goods to the poor and fourfold repayment to anyone I cheated, and Jesus declared: 'For the Son of Man came to seek and to save the lost!'",
              "verse": "Luke 19:3–10",
              "lesson": "Grace reaches out to sinners first and produces joyful, practical repentance."
            }
          ]
        },
        {
          "id": "bartimaeus",
          "name": "Bartimaeus",
          "aliases": [
            "bartimaeus",
            "blind",
            "beggar",
            "neighbor",
            "samaritan"
          ],
          "role": "Healed Beggar & Jericho Road Witness",
          "description": "Gazing brightly at the sunlit hills after years of darkness beside the Jericho highway.",
          "greeting": "I was blind, and now I see! Neither the noisy crowd nor years of begging could keep Jesus' compassion from reaching me on this Jericho road!",
          "greetingVerse": "Mark 10:47–52; Matthew 20:34",
          "fallback": "Bartimaeus smiles warmly: 'Ask me how Jesus healed my eyes, or about the Good Samaritan story told about this very road!'",
          "qa": [
            {
              "topic": "mercy",
              "sampleQuestion": "How did you receive your sight when the crowd told you to be quiet?",
              "keywords": [
                "blind",
                "see",
                "sight",
                "mercy",
                "son of david",
                "quiet",
                "crowd",
                "cloak",
                "faith"
              ],
              "answer": "The louder people scolded us to hush, the louder I cried, 'Son of David, have mercy on me!' Moved with compassion, Jesus stopped, called me forward, asked 'What do you want Me to do for you?', touched our eyes, and said, 'Your faith has healed you!' Immediately I saw and followed Him!",
              "verse": "Mark 10:48–52; Matthew 20:30–34; Luke 18:39–43",
              "lesson": "Bold, humble faith cries out to Jesus for mercy and follows Him gratefully."
            },
            {
              "topic": "neighbor",
              "sampleQuestion": "What did Jesus teach in the Parable of the Good Samaritan about this road?",
              "keywords": [
                "neighbor",
                "samaritan",
                "robbers",
                "priest",
                "levite",
                "parable",
                "road"
              ],
              "answer": "When a legal expert asked 'Who is my neighbor?', Jesus described a man robbed and beaten on this Jericho road. A priest and Levite walked past, but a Samaritan showed mercy—binding his wounds and paying for his care at an inn. True love doesn't ask where mercy stops; it goes and shows mercy to anyone in need!",
              "verse": "Luke 10:29–37",
              "lesson": "Loving our neighbor means crossing cultural boundaries with active, compassionate help."
            }
          ]
        }
      ]
    },
    {
      "id": "sychar",
      "name": "Sychar in Samaria — Jacob's Ancient Well",
      "region": "Samaria",
      "coords": {
        "x": 1,
        "y": 2
      },
      "description": "Under the bright midday sun at the foot of Mount Gerizim in Samaria sits Jacob's deep stone well. Beside its rim stands an abandoned clay water jar—left behind by a joyful woman rushing into town to tell everyone she met the Messiah! The central hill road runs SOUTH to Jerusalem and NORTH into Galilee at Nain.",
      "roleNotes": {
        "disciple": "As a Disciple, hearing Jesus say 'My food is to do the will of Him who sent Me' lifts your eyes to the spiritual harvest all around!",
        "stranger": "As a Stranger, watching Jesus cross deep ethnic barriers in Samaria proves no outsider is excluded from God's family!",
        "healed": "As One Healed, seeing a lonely, ashamed outcast at noon become a bold town evangelist fills your heart with joy.",
        "pharisee": "As a Pharisee, you know Jews normally avoid Samaritans—yet Jesus teaches that true worshipers worship the Father in the Spirit and in truth!",
        "shepherd": "As a Shepherd, fresh 'living water' bubbling up within sounds sweeter than any desert spring!"
      },
      "exits": {
        "south": "jerusalem",
        "north": "nain"
      },
      "story": {
        "title": "The Woman at the Well & Living Water",
        "books": [
          "John"
        ],
        "verses": "John 4:1–42",
        "paraphrase": "Leaving Judea for Galilee, Jesus 'had to go through Samaria' and sat wearily by Jacob's well at noon. When a Samaritan woman came alone to draw water, Jesus surprised her by asking for a drink—crossing sharp cultural and gender barriers. He told her: 'If you knew the gift of God and who it is that asks you for a drink, you would have asked Him and He would have given you living water... Whoever drinks the water I give them will never thirst. Indeed, the water I give them will become in them a spring of water welling up to eternal life!' Gently revealing He knew all about her five broken marriages without condemning her, Jesus taught that true worshipers worship the Father not merely on one mountain, 'but in the Spirit and in truth.' When she spoke of the coming Messiah, Jesus declared plainly: 'I, the one speaking to you—I am He!' Leaving her water jar, she told the whole town, and many Samaritans believed, declaring: 'We know that this man really is the Savior of the world!'",
        "keyLesson": "Jesus crosses every barrier to meet thirsty souls with grace, offering Living Water—eternal life in the Spirit—and calling us to worship God in spirit and truth.",
        "reflection": {
          "question": "At Jacob's Well in Samaria (John 4:13–14, 24), what did Jesus offer the Samaritan woman, and how did He say true worshipers worship the Father?",
          "choices": [
            "A new rope bucket, and worshiping only on Mount Gerizim",
            "Living water welling up to eternal life, and worshiping the Father in the Spirit and in truth",
            "Silver coins to move to Capernaum"
          ],
          "correctIndex": 1,
          "explanation": "In John 4:14, 24, Jesus promised living water becoming an inner spring of eternal life, and taught that God seeks worshipers who worship 'in the Spirit and in truth.'"
        }
      },
      "items": [
        {
          "id": "left-water-jar",
          "name": "Forgotten Clay Water Jar",
          "aliases": [
            "jar",
            "water jar",
            "pitcher",
            "well"
          ],
          "description": "The heavy clay pitcher left right beside Jacob's Well when the Samaritan woman ran into Sychar brimming with Living Water!",
          "portable": false,
          "verse": "John 4:28"
        }
      ],
      "characters": [
        {
          "id": "samaritan-woman",
          "name": "Photini (Woman of Samaria)",
          "aliases": [
            "woman",
            "samaritan",
            "photini"
          ],
          "role": "Witness of Living Water",
          "description": "Returning from town surrounded by eager neighbors coming out to hear Jesus for themselves.",
          "greeting": "Come, see a man who told me everything I ever did—yet spoke to me with kindness instead of scorn! Could this not be the Messiah, the Savior of the world?",
          "greetingVerse": "John 4:29, 42",
          "fallback": "She gestures to the deep stone well: 'Ask me about the living water Jesus promised, true worship in Spirit and truth, or why I left my water jar behind!'",
          "qa": [
            {
              "topic": "living water",
              "sampleQuestion": "What is the 'living water' Jesus offered you at the well?",
              "keywords": [
                "water",
                "living",
                "thirst",
                "thirsty",
                "spring",
                "well",
                "drink",
                "eternal"
              ],
              "answer": "I came at hot noon to avoid people's stares, drawing water that only leaves you thirsty again tomorrow. Jesus told me: 'Everyone who drinks this well water will be thirsty again, but whoever drinks the water I give them will never thirst—it will become in them a spring of water welling up to eternal life!'",
              "verse": "John 4:10, 13–14",
              "lesson": "Earthly things leave souls thirsty again and again; only Jesus satisfies our deepest spiritual thirst forever."
            },
            {
              "topic": "worship",
              "sampleQuestion": "What did Jesus say about where and how we should worship God, and who He is?",
              "keywords": [
                "worship",
                "spirit",
                "truth",
                "mountain",
                "messiah",
                "christ",
                "savior",
                "jar"
              ],
              "answer": "When I asked whether our Samaritan mountain or Jerusalem is the right place to worship, Jesus said: 'God is spirit, and His worshipers must worship in the Spirit and in truth!' And when I said I knew Messiah is coming to explain everything, Jesus looked right at me and said, 'I, the one speaking to you—I am He!' I dropped my jar and told the whole town!",
              "verse": "John 4:20–29",
              "lesson": "Jesus openly revealed His Messianic identity to a Samaritan woman, showing God seeks sincere hearts everywhere."
            }
          ]
        }
      ]
    },
    {
      "id": "jordan-river",
      "name": "Jordan River — Wilderness Reed Crossing",
      "region": "Jordan Valley",
      "coords": {
        "x": 3,
        "y": 1
      },
      "description": "Clear green waters rush over smooth stones between tamarisk reeds along the Jordan River! Here John the Baptist called crowds to repentance, pointed at Jesus crying 'Look, the Lamb of God, who takes away the sin of the world!' and baptized Jesus as heaven opened. Trails run NORTH to Bethsaida, WEST to the Sea of Galilee, and SOUTH down the valley to Jericho.",
      "roleNotes": {
        "disciple": "As a Disciple, you remember Andrew and John first started following Jesus right here after hearing John call Him the Lamb of God!",
        "stranger": "As a Stranger, hearing Jesus called 'the Lamb of God who takes away the sin of the WORLD' tells you nobody is left out!",
        "healed": "As One Healed, stepping by the cleansing waters reminds you how sweet a washed, forgiven conscience feels.",
        "pharisee": "As a Pharisee, John's warning—not to rely merely on calling Abraham our father without fruits of repentance—pierces deeply!",
        "shepherd": "As a Shepherd, calling Jesus 'the Lamb of God' immediately pictures a spotless Passover lamb given to save the flock!"
      },
      "exits": {
        "north": "bethsaida",
        "west": "sea-of-galilee",
        "south": "jericho"
      },
      "story": {
        "title": "Behold the Lamb of God & The Baptism of Jesus",
        "books": [
          "Matthew",
          "Mark",
          "Luke",
          "John"
        ],
        "verses": "Matthew 3:1–17; Mark 1:2–11; Luke 3:2–22; John 1:19–42",
        "paraphrase": "Along the Jordan River, John the Baptist fulfilled Isaiah's voice in the wilderness: 'Prepare the way for the Lord!' Preaching repentance shown by practical sharing and honesty (Luke 3:10–14), John declared One far mightier was coming who would baptize with the Holy Spirit. When Jesus came to be baptized 'to fulfill all righteousness' (Matthew 3:15), heaven opened, the Holy Spirit descended on Him like a dove, and the Father's voice proclaimed: 'This is My Son, whom I love; with Him I am well pleased!' Seeing Jesus walk by the next day, John exclaimed: 'Look, the Lamb of God, who takes away the sin of the world!' Hearing this, two of John's disciples—including Andrew—followed Jesus, heard His warm invitation 'Come, and you will see,' and Andrew immediately ran to bring his brother Simon Peter to the Messiah!",
        "keyLesson": "Revealed at the Jordan by Father and Spirit, Jesus is both God's beloved Son and the spotless Lamb of God who takes away the sin of the world.",
        "reflection": {
          "question": "In John 1:29 at the Jordan River, what title did John the Baptist proclaim when he saw Jesus coming toward him?",
          "choices": [
            "'Look, the General of Rome!'",
            "'Look, the Lamb of God, who takes away the sin of the world!'",
            "'Look, the Chief Tax Collector of Galilee!'"
          ],
          "correctIndex": 1,
          "explanation": "In John 1:29, John the Baptist identified Jesus' saving sacrifice right at the start of His ministry: 'Look, the Lamb of God, who takes away the sin of the world!'"
        }
      },
      "items": [
        {
          "id": "jordan-stone",
          "name": "Polished Jordan River Pebble",
          "aliases": [
            "stone",
            "pebble",
            "rock"
          ],
          "description": "A smooth river stone reminding travelers to bear genuine fruit in keeping with repentance.",
          "portable": true,
          "verse": "Matthew 3:8–9; Luke 3:8"
        }
      ],
      "characters": [
        {
          "id": "john-baptist",
          "name": "John the Baptist",
          "aliases": [
            "john",
            "baptist",
            "prophet"
          ],
          "role": "Forerunner & Herald of the Lamb",
          "description": "Standing in camel-hair garments along the rushing ford, pointing everyone away from himself toward Jesus.",
          "greeting": "He must become greater; I must become less! Look to Jesus—the beloved Son of God and the Lamb who takes away the sin of the world!",
          "greetingVerse": "John 1:29; John 3:30",
          "fallback": "John points across the water: 'Ask me about the Lamb of God, what happened when heaven opened at Jesus' baptism, or what true repentance looks like.'",
          "qa": [
            {
              "topic": "lamb",
              "sampleQuestion": "Why did you call Jesus 'the Lamb of God'?",
              "keywords": [
                "lamb",
                "sin",
                "world",
                "passover",
                "takes away",
                "sacrifice",
                "andrew"
              ],
              "answer": "When I saw Jesus coming toward me, God showed me clearly who He is: 'Look, the Lamb of God, who takes away the sin of the world!' Just as Passover lamb's blood spared households in Egypt, Jesus came to bear away sin once for all—and hearing that, my own disciples ran to follow Him!",
              "verse": "John 1:29, 35–37",
              "lesson": "John's highest joy was pointing seekers directly to Jesus as Savior."
            },
            {
              "topic": "baptism",
              "sampleQuestion": "Why did sinless Jesus get baptized, and what happened?",
              "keywords": [
                "baptized",
                "baptism",
                "righteousness",
                "dove",
                "heaven",
                "voice",
                "beloved",
                "son",
                "spirit",
                "repent"
              ],
              "answer": "I tried to deter Him, saying, 'I need to be baptized by You!' Yet Jesus replied, 'Let it be so now; it is proper for us to do this to fulfill all righteousness'—identifying Himself humbly with the sinners He came to rescue. As He came up from the water praying, heaven opened, the Spirit descended like a dove upon Him, and the Father's voice said: 'This is My Son, whom I love; with Him I am well pleased!'",
              "verse": "Matthew 3:13–17; Mark 1:9–11; Luke 3:21–22",
              "lesson": "Father, Son, and Holy Spirit shone together at the Jordan as Jesus stepped into His saving mission."
            }
          ]
        }
      ]
    },
    {
      "id": "sea-of-galilee",
      "name": "Sea of Galilee — Fishing Boat on Deep Waters",
      "region": "Galilee",
      "coords": {
        "x": 2,
        "y": 1
      },
      "description": "You stand on the wet cedar planks of a Galilean fishing boat rocking gently on mirror-calm blue water! Here Jesus stilled a howling squall with 'Quiet! Be still!', walked across storm-tossed waves at dawn saying 'Take courage! It is I,' and shared a charcoal breakfast on shore after rising! Routes lead NORTH to Capernaum, WEST to Nain, and EAST to the Jordan River.",
      "roleNotes": {
        "disciple": "As a Disciple, Peter sinking only when he looked at the wind instead of Jesus teaches you to keep your eyes fixed on the Lord!",
        "stranger": "As a Stranger, hearing seasoned sailors marvel that wind and waves obey a Man's voice reveals He is Creator!",
        "healed": "As One Healed, Jesus reaching out immediately to catch sinking Peter assures you He never lets weak faith drown.",
        "pharisee": "As a Pharisee, you know Job 9:8 & Psalm 107:29 say God alone treads on the waves of the sea and stills the storm!",
        "shepherd": "As a Shepherd, hearing the risen Jesus tell Peter 'Feed My lambs... Take care of My sheep' by the shore moves your soul."
      },
      "exits": {
        "north": "capernaum",
        "west": "nain",
        "east": "jordan-river"
      },
      "story": {
        "title": "Calming the Storm, Walking on Water & Shore Restoration",
        "books": [
          "Matthew",
          "Mark",
          "Luke",
          "John"
        ],
        "verses": "Luke 5:1–11; Mark 4:35–41; Matthew 14:22–33; John 21:1–17",
        "paraphrase": "The Sea of Galilee witnessed unforgettable lessons in faith across all four Gospels. After a miraculous catch of fish at Jesus' word, Simon Peter, James, and John left everything to fish for people (Luke 5:10–11). Caught in a fierce evening squall while Jesus slept on a stern cushion, terrified disciples woke Him—and He rebuked the wind and waves with 'Quiet! Be still!' leaving them in awe (Mark 4:39–41). Another night, battling headwinds far from land, they saw Jesus walking on the lake! Saying 'Take courage! It is I. Don't be afraid,' He invited Peter to come on the water. When Peter looked at the wind and began to sink crying 'Lord, save me!', Jesus immediately caught him—and in the boat everyone worshiped Him saying, 'Truly You are the Son of God!' (Matthew 14:27–33). Here too, after His resurrection, Jesus cooked fish over a charcoal fire and gently restored Peter three times: 'Do you love Me?... Feed My sheep' (John 21:15–17).",
        "keyLesson": "Jesus rules wind and sea as the Son of God, catches us immediately when we cry 'Lord, save me!', and lovingly restores us when we stumble.",
        "reflection": {
          "question": "In Matthew 14:29–31 on the Sea of Galilee, why did Peter begin to sink while walking on the water toward Jesus, and what happened when he cried 'Lord, save me!'?",
          "choices": [
            "His sandals were too heavy, so he swam back to shore alone",
            "He saw the wind and became afraid, and immediately Jesus reached out His hand and caught him",
            "Jesus waited an hour before helping him into the boat"
          ],
          "correctIndex": 1,
          "explanation": "In Matthew 14:30–31, Peter sank when his focus shifted from Jesus to the fearful wind—yet the instant he cried 'Lord, save me!', Jesus 'immediately reached out His hand and caught him.'"
        }
      },
      "items": [
        {
          "id": "mended-net",
          "name": "Stone Fishing Net Sinker",
          "aliases": [
            "net",
            "sinker",
            "weight",
            "fish"
          ],
          "description": "A carved basalt net weight reminding fishermen of Jesus' call: 'Come, follow Me, and I will send you out to fish for people.'",
          "portable": true,
          "verse": "Matthew 4:19; Mark 1:17; Luke 5:10"
        }
      ],
      "characters": [
        {
          "id": "peter-boat",
          "name": "Simon Peter",
          "aliases": [
            "peter",
            "simon",
            "fisherman",
            "sailor"
          ],
          "role": "Fisherman & Restored Apostle",
          "description": "Dripping wet cloak over his shoulders, gripping the boat's gunwale with a humble, grateful smile.",
          "greeting": "Don't look at the waves—keep your eyes on Jesus! On this lake I saw Him still a storm with two words, catch me when I sank on the water, and forgive my three denials around a warm breakfast fire!",
          "greetingVerse": "Matthew 14:30–31; John 21:15–17",
          "fallback": "Peter smiles warmly: 'Ask me about walking on the water, Jesus calming the storm, or how He restored me by the charcoal fire!'",
          "qa": [
            {
              "topic": "water",
              "sampleQuestion": "What happened when you stepped out of the boat onto the waves?",
              "keywords": [
                "walk",
                "walking",
                "water",
                "waves",
                "sink",
                "sinking",
                "wind",
                "save",
                "courage",
                "son of god"
              ],
              "answer": "Before dawn Jesus came walking across the choppy lake saying, 'Take courage! It is I. Don't be afraid!' I blurted out, 'Lord, if it's You, tell me to come to You on the water.' 'Come,' He said! As long as I looked at Jesus, I actually walked on the water! When I looked at the howling wind, terror hit and I sank, shouting the shortest prayer in the world: 'Lord, save me!' Immediately Jesus reached out and caught me—and in the boat we all worshiped Him: 'Truly You are the Son of God!'",
              "verse": "Matthew 14:25–33",
              "lesson": "Faith walks steadily when fixed on Jesus, and even faltering faith is rescued immediately when we cry to Him."
            },
            {
              "topic": "storm",
              "sampleQuestion": "How did Jesus calm the storm, and how did He restore you after the resurrection?",
              "keywords": [
                "storm",
                "quiet",
                "still",
                "sleep",
                "cushion",
                "fire",
                "charcoal",
                "love",
                "sheep",
                "feed",
                "restore"
              ],
              "answer": "When waves swamped our boat, Jesus rose from the stern cushion and commanded, 'Quiet! Be still!' turning the raging sea to glass! And after His resurrection, even though I had denied knowing Him three times around a fire, Jesus cooked us breakfast on the beach and asked me gently three times, 'Simon son of John, do you love Me?'—commissioning me anew: 'Feed My sheep!'",
              "verse": "Mark 4:38–41; John 21:9, 15–17",
              "lesson": "Failure is never final with Jesus—His grace restores repentant followers to loving service."
            }
          ]
        }
      ]
    },
    {
      "id": "nain",
      "name": "Nain — Southern Galilee Town Gate",
      "region": "Galilee",
      "coords": {
        "x": 1,
        "y": 1
      },
      "description": "Beneath the stone arch of Nain's town gate on Hill Moreh, weeping has turned into joyful celebration as a widow embraces her newly raised only son! Roads lead WEST to Nazareth, EAST to the Sea of Galilee, and SOUTH into Samaria toward Sychar.",
      "roleNotes": {
        "disciple": "As a Disciple, seeing Jesus touch a funeral bier unasked shows His Kingdom brings life wherever death reigned.",
        "stranger": "As a Stranger, hearing the whole town cry 'God has come to help His people!' shows Jesus' unmistakable divine mercy.",
        "healed": "As One Healed, the Lord's tender words—'Don't cry'—echo the exact compassion that healed your own life!",
        "pharisee": "As a Pharisee, you recall Elijah and Elisha raised widow's sons only through long prayer—yet Jesus raised this boy with a single command of His own authority!",
        "shepherd": "As a Shepherd, protecting a vulnerable widow who had lost her only support shows God's heart for the defenseless."
      },
      "exits": {
        "west": "nazareth",
        "east": "sea-of-galilee",
        "south": "sychar"
      },
      "story": {
        "title": "Compassion at the Gate — Raising the Widow's Son",
        "books": [
          "Luke"
        ],
        "verses": "Luke 7:11–23",
        "paraphrase": "Approaching the gate of Nain, Jesus met a funeral procession carrying out the dead only son of a grieving widow. When the Lord saw her, His heart went out to her and He said, 'Don't cry.' Stepping up to touch the open coffin, He commanded: 'Young man, I say to you, get up!' Immediately the dead man sat up and began to talk, and Jesus gave him back to his mother! Awestruck crowds praised God, and when John the Baptist's messengers asked if Jesus was truly the One to come, Jesus pointed to His works fulfilling Isaiah: the blind see, the lame walk, lepers are cleansed, the dead are raised, and good news is proclaimed to the poor.",
        "keyLesson": "Unprompted, Jesus' heart goes out to the grieving, and His authoritative word conquers death itself.",
        "reflection": {
          "question": "At the town gate of Nain (Luke 7:13–15), what moved Jesus to stop the funeral procession and raise the young man?",
          "choices": [
            "When the Lord saw the grieving widow, His heart went out to her in tender compassion",
            "A wealthy official offered gold coins",
            "The crowd blocked the road to Nazareth"
          ],
          "correctIndex": 0,
          "explanation": "Luke 7:13 emphasizes Jesus' spontaneous mercy: 'When the Lord saw her, His heart went out to her and He said, \"Don't cry,\"' before speaking life to her son."
        }
      },
      "items": [
        {
          "id": "gate-memorial-stone",
          "name": "Carved Gate Stone of Nain",
          "aliases": [
            "stone",
            "gate",
            "arch"
          ],
          "description": "Sun-warmed limestone at the threshold where Jesus met tears with resurrection power.",
          "portable": false,
          "verse": "Luke 7:12–15"
        }
      ],
      "characters": [
        {
          "id": "widow-nain",
          "name": "The Widow of Nain",
          "aliases": [
            "widow",
            "mother",
            "woman"
          ],
          "role": "Mother Restored to Joy",
          "description": "Holding her living son's hand tightly while praising God at the city gate.",
          "greeting": "God has visited His people! I was too heartbroken even to speak a prayer, yet Jesus saw my tears, told me 'Do not weep,' and gave my only son back alive!",
          "greetingVerse": "Luke 7:13–16",
          "fallback": "She smiles through joyful tears: 'Ask me how Jesus raised my son or how He answered John's messengers!'",
          "qa": [
            {
              "topic": "son",
              "sampleQuestion": "How did Jesus bring your only son back to life?",
              "keywords": [
                "son",
                "dead",
                "alive",
                "weep",
                "cry",
                "compassion",
                "coffin",
                "get up",
                "john",
                "signs"
              ],
              "answer": "His heart went out to me when He saw me weeping. He touched the bier and commanded, 'Young man, I say to you, get up!' Instantly my boy sat up and spoke, and Jesus gave him back to me—proving to everyone, including John's messengers, that He is the promised Messiah!",
              "verse": "Luke 7:13–22",
              "lesson": "Jesus notices unspoken sorrow and holds power over death itself."
            }
          ]
        }
      ]
    },
    {
      "id": "nazareth",
      "name": "Nazareth — Carpenter's Village & Hilltop Synagogue",
      "region": "Galilee",
      "coords": {
        "x": 0,
        "y": 1
      },
      "description": "Terraced homes and olive presses dot the Galilean ridge of Nazareth, where Jesus grew up in wisdom and stature after returning from Egypt. Inside the limestone synagogue rests the unrolled Scroll of Isaiah! Roads run NORTH to Cana and EAST toward Nain and the lake.",
      "roleNotes": {
        "disciple": "As a Disciple, hearing Jesus announce Isaiah's Jubilee—good news to the poor and freedom for captives—defines the mission you share!",
        "stranger": "As a Stranger, hearing Jesus remind Nazareth how God blessed outsiders like Naaman the Syrian encourages your heart!",
        "healed": "As One Healed, 'recovery of sight for the blind and setting the oppressed free' is your own living testimony!",
        "pharisee": "As a Pharisee, hearing Jesus roll up Isaiah 61 and say 'Today this Scripture is fulfilled in your hearing' demands a decision!",
        "shepherd": "As a Shepherd, knowing the King of heaven worked humbly for years here with carpenter's tools honors honest labor."
      },
      "exits": {
        "north": "cana",
        "east": "nain"
      },
      "story": {
        "title": "Growing Up in Nazareth & Fulfilling Isaiah's Scroll",
        "books": [
          "Matthew",
          "Mark",
          "Luke"
        ],
        "verses": "Matthew 2:23; Luke 2:39–40, 51–52; Luke 4:16–30; Matthew 13:53–58; Mark 6:1–6",
        "paraphrase": "After returning from Egypt, Joseph and Mary settled in Nazareth—fulfilling what the prophets said, that He would be called a Nazarene (Matthew 2:23)—where Jesus grew in wisdom and stature, and in favor with God and people (Luke 2:52). Beginning His public ministry, Jesus stood in Nazareth's synagogue on the Sabbath and read from the scroll of Isaiah: 'The Spirit of the Lord is on Me, because He has anointed Me to proclaim good news to the poor. He has sent Me to proclaim freedom for the prisoners and recovery of sight for the blind, to set the oppressed free, to proclaim the year of the Lord's favor.' Sitting down, He declared: 'Today this Scripture is fulfilled in your hearing!' Though amazed at His wisdom, neighbors stumbled in unbelief saying, 'Isn't this the carpenter's son?'—and Jesus marveled at their lack of faith.",
        "keyLesson": "Jesus fulfills Isaiah's promise as the Spirit-anointed Liberator, yet familiarity and pride can blind hearts unless we receive Him in humble faith.",
        "reflection": {
          "question": "In Nazareth's synagogue (Luke 4:18–21), what did Jesus declare immediately after reading Isaiah's prophecy of good news for the poor and freedom for captives?",
          "choices": [
            "'Wait another five hundred years for this promise'",
            "'Today this Scripture is fulfilled in your hearing'",
            "'Only synagogue elders may hear this scroll'"
          ],
          "correctIndex": 1,
          "explanation": "In Luke 4:21, Jesus proclaimed that God's promised Messianic rescue in Isaiah 61 had arrived right then in His own person: 'Today this Scripture is fulfilled in your hearing.'"
        }
      },
      "items": [
        {
          "id": "isaiah-scroll",
          "name": "Scroll of the Prophet Isaiah",
          "aliases": [
            "scroll",
            "isaiah",
            "parchment"
          ],
          "description": "Heavy parchment scroll opened at the synagogue lectern to Isaiah 61.",
          "portable": false,
          "readText": "Paraphrase of Luke 4:18–19: 'The Spirit of the Lord is upon Me to proclaim good news to the poor, release to captives, sight to the blind, and the year of the Lord's favor.'",
          "verse": "Luke 4:18–19"
        },
        {
          "id": "olive-staff",
          "name": "Galilean Olivewood Staff",
          "aliases": [
            "staff",
            "stick",
            "walking staff"
          ],
          "description": "A smooth carpenter-turned walking staff from Nazareth's workshop.",
          "portable": true,
          "verse": "Mark 6:3, 8"
        }
      ],
      "characters": [
        {
          "id": "jesus-nazareth",
          "name": "Jesus of Nazareth",
          "aliases": [
            "jesus",
            "rabbi",
            "teacher",
            "carpenter",
            "lord"
          ],
          "role": "Anointed Messiah",
          "description": "Speaking with gracious authority beside the synagogue lectern where Isaiah's scroll rests.",
          "greeting": "Today God's promised year of favor has arrived! Come with a humble, trusting heart and receive the good news of freedom and sight.",
          "greetingVerse": "Luke 4:18–21",
          "fallback": "Jesus looks kindly at you: 'Ask Me about Isaiah's scroll, good news for the poor, or why hometown familiarity led many here to doubt.'",
          "qa": [
            {
              "topic": "scroll",
              "sampleQuestion": "What does Isaiah's scroll reveal about why You came?",
              "keywords": [
                "scroll",
                "isaiah",
                "mission",
                "poor",
                "blind",
                "free",
                "spirit",
                "fulfilled"
              ],
              "answer": "The Spirit of the Lord anointed Me to bring good news to the poor, freedom to captives, sight to the blind, and relief to the crushed—and today this Scripture is fulfilled as you hear it!",
              "verse": "Luke 4:18–21",
              "lesson": "Jesus came to liberate broken lives spiritually and physically."
            },
            {
              "topic": "unbelief",
              "sampleQuestion": "Why did people in Your own hometown struggle to believe?",
              "keywords": [
                "hometown",
                "nazareth",
                "unbelief",
                "doubt",
                "prophet",
                "carpenter",
                "faith"
              ],
              "answer": "A prophet is not without honor except in his own town! Because they watched Me grow up by Joseph's workbench, pride kept them from trusting God's power right in front of them.",
              "verse": "Matthew 13:55–58; Mark 6:3–6; Luke 4:24",
              "lesson": "Humble faith sees God's glory where proud familiarity sees only the ordinary."
            }
          ]
        }
      ]
    },
    {
      "id": "cana",
      "name": "Cana of Galilee — Festive Wedding Courtyard",
      "region": "Galilee",
      "coords": {
        "x": 0,
        "y": 0
      },
      "description": "Lanterns and vine garlands brighten a joyful village courtyard in Cana of Galilee! Near the doorway stand six massive stone water jars—each holding twenty to thirty gallons—now brimming with the finest Ruby wedding wine! Roads lead SOUTH to Nazareth and EAST to the Mount of Beatitudes.",
      "roleNotes": {
        "disciple": "As a Disciple, John 2:11 rings true—seeing this first sign in Cana reveals Jesus' glory and deepens your faith in Him!",
        "stranger": "As a Stranger, discovering Jesus' very first miracle blessed an ordinary village wedding shows God delights in human joy!",
        "healed": "As One Healed, meeting the Capernaum Royal Official whose dying boy Jesus healed from miles away with a single word thrills your heart!",
        "pharisee": "As a Pharisee, you notice Jesus used six stone jars meant for ceremonial handwashing—turning ritual water into overflowing new covenant joy!",
        "shepherd": "As a Shepherd, Mary's simple advice to the servants—'Do whatever He tells you'—is wisdom anyone can live by!"
      },
      "exits": {
        "south": "nazareth",
        "east": "beatitudes"
      },
      "story": {
        "title": "Water Into Wine (First Sign) & The Official's Son",
        "books": [
          "John"
        ],
        "verses": "John 2:1–11; John 4:46–54",
        "paraphrase": "On the third day a wedding took place at Cana in Galilee, attended by Jesus' mother, Jesus, and His disciples. When the wedding wine ran out—a painful disgrace for the young couple—Jesus' mother told Him, 'They have no more wine,' and instructed the servants: 'Do whatever He tells you.' Nearby stood six stone water jars used for ceremonial washing, each holding twenty to thirty gallons. Jesus told the servants, 'Fill the jars with water,' so they filled them to the brim. Then He told them, 'Now draw some out and take it to the master of the banquet.' Tasting the water that had been turned into choice wine, the amazed steward told the bridegroom, 'Everyone brings out the choice wine first... but you have saved the best till now!' What Jesus did here in Cana was the first of the signs through which He revealed His glory, and His disciples believed in Him. Returning later to Cana, Jesus also spoke a single word—'Go, your son will live'—healing a royal official's dying son miles away in Capernaum!",
        "keyLesson": "When we 'do whatever He tells us,' Jesus turns emptiness and ritual into overflowing new joy—saving the best for those who trust His word.",
        "reflection": {
          "question": "At the wedding in Cana (John 2:5, 11), what instruction did Mary give the servants, and what was the result of Jesus' first sign?",
          "choices": [
            "'Go buy wine in Nazareth,' and the guests went home early",
            "'Do whatever He tells you,' and Jesus revealed His glory so His disciples believed in Him",
            "'Hide the six stone jars,' and no one noticed"
          ],
          "correctIndex": 1,
          "explanation": "In John 2:5, 11, Mary told the servants 'Do whatever He tells you,' and through this first miraculous sign Jesus revealed His divine glory and strengthened His disciples' faith."
        }
      },
      "items": [
        {
          "id": "stone-water-jar",
          "name": "Six Ceremonial Stone Jars",
          "aliases": [
            "jars",
            "jar",
            "stone jars",
            "wine",
            "water"
          ],
          "description": "Six carved limestone jars filled to the brim at Jesus' command—150 gallons of pure water transformed into the finest wedding wine!",
          "portable": false,
          "verse": "John 2:6–9"
        }
      ],
      "characters": [
        {
          "id": "banquet-steward",
          "name": "Master of the Banquet",
          "aliases": [
            "steward",
            "master",
            "servant",
            "host"
          ],
          "role": "Amazed Wedding Steward",
          "description": "Holding a silver tasting cup with wide-eyed delight while musicians play festive melodies.",
          "greeting": "In all my years hosting Galilean weddings, I have NEVER tasted wine this rich—and the servants whisper they drew it straight out of the water jars!",
          "greetingVerse": "John 2:9–10",
          "fallback": "The steward raises his cup: 'Ask me about the water turned to wine, Mary's advice to the servants, or the Royal Official who ran up from Capernaum!'",
          "qa": [
            {
              "topic": "wine",
              "sampleQuestion": "How did Jesus save the wedding feast when the wine ran out?",
              "keywords": [
                "wine",
                "water",
                "jars",
                "best",
                "servants",
                "mary",
                "sign",
                "glory",
                "wedding"
              ],
              "answer": "Mary simply told the servants, 'Do whatever He tells you!' Jesus had them fill those six stone jars to the brim with water and bring a cup to me. Not knowing where it came from, I told the bridegroom, 'You have saved the best till now!' Through this first sign Jesus revealed His glory, and His disciples put their faith in Him!",
              "verse": "John 2:3–11",
              "lesson": "Jesus never gives stingily—He brings abundant joy and saves the best for His people."
            },
            {
              "topic": "official",
              "sampleQuestion": "What happened when the Royal Official begged Jesus to heal his dying son?",
              "keywords": [
                "official",
                "son",
                "capernaum",
                "live",
                "fever",
                "hour",
                "word",
                "believe"
              ],
              "answer": "A royal official hiked twenty miles up from Capernaum begging Jesus to come down before his little boy died! Jesus simply told him, 'Go; your son will live.' Taking Jesus at His bare word, the man started home—and his servants met him on the road shouting that the fever vanished at that exact seventh hour! His whole household believed!",
              "verse": "John 4:46–53",
              "lesson": "Distance is no obstacle to Jesus' word; true faith trusts His promise even before seeing the outcome."
            }
          ]
        }
      ]
    },
    {
      "id": "beatitudes",
      "name": "Mount of Beatitudes — Breezy Galilean Hillside",
      "region": "Galilee",
      "coords": {
        "x": 1,
        "y": 0
      },
      "description": "Wildflowers—scarlet lilies of the field—carpet a gentle green slope overlooking the sparkling blue Sea of Galilee, while birds wheel effortlessly overhead! Seated on a basalt boulder, Jesus teaches crowds and disciples the Beatitudes, the Lord's Prayer, and building life on solid rock. Trails run WEST to Cana and EAST down to Capernaum.",
      "roleNotes": {
        "disciple": "As a Disciple, Jesus calls YOU 'the salt of the earth' and 'the light of the world'—called to let your good deeds glorify the Father!",
        "stranger": "As a Stranger, hearing the Golden Rule—'do to others what you would have them do to you'—shines with crystal clarity!",
        "healed": "As One Healed, 'Blessed are those who mourn, for they will be comforted' speaks straight to every tear Jesus wiped away!",
        "pharisee": "As a Pharisee, hearing Jesus say 'Do not think I came to abolish the Law, but to fulfill it—and look at the heart, not outward show!' searches your soul.",
        "shepherd": "As a Shepherd, watching the birds and wild lilies reminds you your heavenly Father feeds and clothes His children faithfully!"
      },
      "exits": {
        "west": "cana",
        "east": "capernaum"
      },
      "story": {
        "title": "The Sermon on the Mount — Beatitudes, Prayer & Solid Rock",
        "books": [
          "Matthew",
          "Luke"
        ],
        "verses": "Matthew 5:1–7:29; Luke 6:17–49",
        "paraphrase": "Seeing the crowds, Jesus went up on a mountainside, sat down as Israel's true Teacher, and opened His mouth to bless those the world overlooks: 'Blessed are the poor in spirit, for theirs is the kingdom of heaven. Blessed are those who mourn... the meek... those who hunger and thirst for righteousness... the merciful... the pure in heart... the peacemakers!' Calling His followers salt of the earth and light of the world, He fulfilled the Law from the inside out—calling us even to love our enemies and pray for those who mistreat us. He taught us to pray simply to 'Our Father in heaven,' not to worry about tomorrow since the Father feeds the birds and clothes the lilies, to 'seek first His kingdom and His righteousness' (Matthew 6:33), and to treat others as we wish to be treated. Concluding, He warned that everyone who hears His words and puts them into practice is like a wise builder who built his house on the rock—standing firm when storms crash!",
        "keyLesson": "God's upside-down Kingdom blesses humble, merciful hearts, frees us from worry to seek God's Kingdom first, and stands unshakable when we practice Jesus' words.",
        "reflection": {
          "question": "At the close of the Sermon on the Mount (Matthew 7:24–27; Luke 6:47–49), who does Jesus compare to a wise builder whose house stands firm in a storm?",
          "choices": [
            "Someone who only listens to sermons without changing how they live",
            "Everyone who hears Jesus' words and puts them into practice",
            "Someone who builds as close to the sandy beach as possible"
          ],
          "correctIndex": 1,
          "explanation": "In Matthew 7:24 and Luke 6:47–48, wisdom isn't merely admiring Jesus' teaching—it is hearing His words and putting them into practice, building life on solid rock."
        }
      },
      "items": [
        {
          "id": "galilee-lily",
          "name": "Pressed Scarlet Lily of the Field",
          "aliases": [
            "lily",
            "flower",
            "lilies",
            "wildflower"
          ],
          "description": "A vibrant hillside flower reminding you not to worry—not even King Solomon in all his splendor was dressed like one of these!",
          "portable": true,
          "verse": "Matthew 6:28–29; Luke 12:27"
        }
      ],
      "characters": [
        {
          "id": "jesus-mount",
          "name": "Jesus Teaching on the Mount",
          "aliases": [
            "jesus",
            "teacher",
            "rabbi",
            "lord"
          ],
          "role": "King Teaching Kingdom Life",
          "description": "Seated among wildflowers with crowds gathered closely, speaking words that astonish everyone with genuine authority.",
          "greeting": "Blessed are the poor in spirit, for theirs is the kingdom of heaven! Come sit on the hillside and learn how children of your heavenly Father live, pray, and trust.",
          "greetingVerse": "Matthew 5:3; Matthew 7:28–29",
          "fallback": "Jesus gestures to the birds and lilies: 'Ask Me about the Beatitudes, how to pray and overcome worry, or building your house on the rock!'",
          "qa": [
            {
              "topic": "beatitudes",
              "sampleQuestion": "Who is truly blessed in the Kingdom of Heaven?",
              "keywords": [
                "blessed",
                "beatitudes",
                "poor in spirit",
                "meek",
                "merciful",
                "pure",
                "peacemakers",
                "salt",
                "light",
                "enemies"
              ],
              "answer": "The world calls the proud and ruthless lucky, yet blessed are the poor in spirit who know their need for God, the meek, those hungering for righteousness, the merciful, the pure in heart, and peacemakers! Let your light shine before others, and love even your enemies—just as your Father in heaven is merciful!",
              "verse": "Matthew 5:3–16, 44; Luke 6:20–36",
              "lesson": "Kingdom character reflects the generous, merciful heart of our heavenly Father."
            },
            {
              "topic": "prayer",
              "sampleQuestion": "How should we pray, and how do we stop worrying about life?",
              "keywords": [
                "pray",
                "prayer",
                "our father",
                "forgive",
                "worry",
                "anxious",
                "birds",
                "lilies",
                "seek first",
                "kingdom"
              ],
              "answer": "Pray simply and sincerely: 'Our Father in heaven, hallowed be Your name, Your kingdom come, Your will be done... Give us today our daily bread, and forgive us our debts as we forgive others.' And do not worry about food or clothes! Look at the birds and lilies your Father cares for—seek first His kingdom and His righteousness, and all these things will be given to you!",
              "verse": "Matthew 6:9–13, 25–33",
              "lesson": "Knowing God as our caring Father replaces anxious worry with daily trust and Kingdom priorities."
            },
            {
              "topic": "rock",
              "sampleQuestion": "What is the difference between building on rock and building on sand?",
              "keywords": [
                "rock",
                "sand",
                "house",
                "wise",
                "foolish",
                "storm",
                "rain",
                "practice",
                "obey",
                "golden rule"
              ],
              "answer": "Both builders hear My words, and storms hit both houses! Yet everyone who hears these words of Mine and puts them into practice—treating others as you want them to treat you—builds on solid rock that floods cannot shake. Hearing without doing builds on sand!",
              "verse": "Matthew 7:12, 24–27; Luke 6:46–49",
              "lesson": "True discipleship joins hearing Jesus' word with joyful everyday obedience."
            }
          ]
        }
      ]
    },
    {
      "id": "capernaum",
      "name": "Capernaum — Crowded House & White Synagogue",
      "region": "Galilee",
      "coords": {
        "x": 2,
        "y": 0
      },
      "description": "Bustling Capernaum serves as Jesus' Galilean home base! Sunlight pours through a newly opened hole in a courtyard roof where four friends lowered a paralyzed man, while nearby stands the synagogue built by a humble Roman centurion—where Jesus also taught 'I am the bread of life!' Roads go WEST to the Mount of Beatitudes, EAST to Bethsaida, and SOUTH to the Sea of Galilee.",
      "roleNotes": {
        "disciple": "As a Disciple, hearing Matthew (Levi) leave his tax booth at a single 'Follow Me' reminds you Jesus turns outsiders into apostles!",
        "stranger": "As a Stranger, hearing Jesus marvel at a Gentile Roman centurion's great faith proves outsiders are welcomed at God's banquet!",
        "healed": "As One Healed, hearing Jesus tell the paralyzed man 'Take heart, son; your sins are forgiven' celebrates double healing—body and soul!",
        "pharisee": "As a Pharisee, watching the paralyzed man stand up and carry his mat answers your silent question: the Son of Man truly holds authority to forgive sins!",
        "shepherd": "As a Shepherd, seeing four loyal friends carry a helpless neighbor up onto a roof shows true community care."
      },
      "exits": {
        "west": "beatitudes",
        "east": "bethsaida",
        "south": "sea-of-galilee"
      },
      "story": {
        "title": "Forgiveness Through the Roof, Centurion's Faith & Bread of Life",
        "books": [
          "Matthew",
          "Mark",
          "Luke",
          "John"
        ],
        "verses": "Matthew 8:5–13; Matthew 9:1–13; Mark 2:1–17; Luke 5:17–32; Luke 7:1–10; John 6:35, 68",
        "paraphrase": "In Capernaum, four friends refused to let a packed house stop them—opening the roof above Jesus to lower their paralyzed friend on a mat! Seeing their faith, Jesus forgave his sins and healed him visibly so everyone would know the Son of Man has authority on earth to forgive sins (Mark 2:5–12; Matthew 9:2–8; Luke 5:20–25). Calling tax collector Matthew ('Follow Me!'), Jesus explained He came as Physician not for those claiming righteousness, but for sinners. Here too a humble Roman centurion pleaded for his paralyzed servant, saying, 'Lord, I do not deserve to have You come under my roof. But just say the word, and my servant will be healed!' Amazed at such faith, Jesus healed the servant that very moment (Matthew 8:8–13; Luke 7:6–10). And in Capernaum's synagogue, Jesus declared: 'I am the bread of life. Whoever comes to Me will never go hungry'—prompting Simon Peter's confession: 'Lord, to whom shall we go? You have the words of eternal life!' (John 6:35, 68).",
        "keyLesson": "Jesus possesses divine authority to forgive sins, heals by His spoken word in response to humble faith, and is Himself the Bread of Life.",
        "reflection": {
          "question": "What amazed Jesus about the Roman centurion in Capernaum (Matthew 8:8–10; Luke 7:7–9)?",
          "choices": [
            "The size of his Roman legion's shields",
            "His humble faith that Jesus only needed to 'just say the word' for his servant to be healed",
            "His knowledge of Galilean fishing nets"
          ],
          "correctIndex": 1,
          "explanation": "In Matthew 8:8–10 and Luke 7:7–9, the centurion recognized Jesus' supreme authority—trusting that a single spoken word from Jesus was enough to heal from afar."
        }
      },
      "items": [
        {
          "id": "terracotta-lamp",
          "name": "Capernaum Clay Oil Lamp",
          "aliases": [
            "lamp",
            "oil lamp",
            "light"
          ],
          "description": "A small olive-oil lamp placed on a stand to give light to everyone in the house.",
          "portable": true,
          "verse": "Matthew 5:15; Mark 4:21; Luke 8:16"
        }
      ],
      "characters": [
        {
          "id": "matthew-levi",
          "name": "Matthew (Levi)",
          "aliases": [
            "matthew",
            "levi",
            "tax",
            "apostle"
          ],
          "role": "Former Tax Collector & Gospel Writer",
          "description": "Holding a reed pen and inkhorn, eagerly recording Jesus' teachings and miracles in Capernaum.",
          "greeting": "Yesterday I sat despised at Capernaum's tax booth—today I walk with the Great Physician who forgives sins and feeds hungry souls as the Bread of Life!",
          "greetingVerse": "Matthew 9:9–13; Mark 2:14–17",
          "fallback": "Matthew smiles: 'Ask me about the paralyzed man lowered through the roof, why Jesus called me from my tax booth, or the Bread of Life teaching!'",
          "qa": [
            {
              "topic": "forgiveness",
              "sampleQuestion": "Why did Jesus tell the paralyzed man 'Your sins are forgiven' before healing his legs?",
              "keywords": [
                "forgive",
                "forgiveness",
                "sins",
                "roof",
                "friends",
                "paralyzed",
                "mat",
                "authority",
                "doctor",
                "sinners"
              ],
              "answer": "Seeing the four friends' faith through that opened roof, Jesus met the man's deepest need first—forgiving his sins! Then, to prove to doubting scribes that the Son of Man has authority on earth to forgive sins, He told the man to rise, take his mat, and walk home! And when critics complained about Jesus eating at my house, He said: 'It is not the healthy who need a doctor, but the sick!'",
              "verse": "Matthew 9:2–13; Mark 2:4–17; Luke 5:19–32",
              "lesson": "Jesus heals both body and soul, welcoming anyone humble enough to admit they need the Doctor."
            },
            {
              "topic": "centurion",
              "sampleQuestion": "Tell me about the Roman centurion and Jesus' 'Bread of Life' words!",
              "keywords": [
                "centurion",
                "roman",
                "servant",
                "word",
                "bread",
                "bread of life",
                "hungry",
                "eternal"
              ],
              "answer": "A Roman centurion humbly told Jesus, 'Just say the word, and my servant will be healed'—and Jesus marveled at his faith! And right in Capernaum's synagogue, Jesus taught: 'I am the bread of life. Whoever comes to Me will never go hungry!' As Peter said, where else could anyone go? Jesus alone has the words of eternal life!",
              "verse": "Matthew 8:8–10; John 6:35, 68",
              "lesson": "Jesus' word carries absolute healing authority, and He Himself sustains our souls with eternal life."
            }
          ]
        }
      ]
    },
    {
      "id": "bethsaida",
      "name": "Bethsaida — Green Hillside of Five Thousand",
      "region": "Galilee",
      "coords": {
        "x": 3,
        "y": 0
      },
      "description": "Soft green spring grass covers a wide hillside near Bethsaida where five thousand families just feasted from a young boy's five small barley loaves and two fish! Twelve full wicker baskets of leftovers sit neatly in a row. Paths lead WEST to Capernaum and SOUTH down to the Jordan River.",
      "roleNotes": {
        "disciple": "As a Disciple, holding one of the twelve leftover baskets teaches you never to doubt what Jesus can multiply in your hands!",
        "stranger": "As a Stranger, being welcomed onto the green grass and fed freely shows the lavish hospitality of God's Kingdom!",
        "healed": "As One Healed, remembering how Jesus gently led Bethsaida's blind man by the hand until he saw clearly touches your heart!",
        "pharisee": "As a Pharisee, watching Jesus multiply bread in the wilderness recalls Moses' manna and Elisha feeding a hundred men (2 Kings 4)—on a far grander Messianic scale!",
        "shepherd": "As a Shepherd, Mark 6:34 rings in your ears: Jesus had compassion on them because they were like sheep without a shepherd!"
      },
      "exits": {
        "west": "capernaum",
        "south": "jordan-river"
      },
      "story": {
        "title": "Feeding the Five Thousand — The Miracle in All Four Gospels",
        "books": [
          "Matthew",
          "Mark",
          "Luke",
          "John"
        ],
        "verses": "Matthew 14:13–21; Mark 6:30–44; Mark 8:22–26; Luke 9:10–17; John 6:1–15",
        "paraphrase": "Apart from the resurrection, the Feeding of the Five Thousand is the one miracle recorded in all four Gospels—Matthew, Mark, Luke, and John! When a vast crowd followed Jesus to a remote hillside near Bethsaida, He had compassion on them because they were like sheep without a shepherd, welcoming them, teaching God's Kingdom, and healing the sick. Testing Philip ('Where shall we buy bread for these people to eat?'), Jesus heard Andrew point out a young boy with five small barley loaves and two small fish—asking, 'How far will they go among so many?' Having everyone sit on the green grass, Jesus took the loaves, gave thanks to heaven, and distributed to all—five thousand men besides women and children—as much as they wanted! When all were satisfied, Jesus said, 'Gather the pieces that are left over. Let nothing be wasted,' filling twelve baskets! Near Bethsaida also, Jesus took a blind man by the hand and restored his vision until he saw everything clearly (Mark 8:22–25).",
        "keyLesson": "Recorded in all four Gospels, this miracle proves Jesus is our compassionate Shepherd who multiplies even a child's small gift into overflowing abundance.",
        "reflection": {
          "question": "In John 6:8–13 (alongside Matthew 14, Mark 6, and Luke 9), who brought the five small barley loaves and two fish that Jesus multiplied to feed five thousand?",
          "choices": [
            "A wealthy merchant caravan from Damascus",
            "A young boy whom Andrew brought to Jesus, leaving twelve baskets of leftovers",
            "Twelve bakers from Jerusalem"
          ],
          "correctIndex": 1,
          "explanation": "John 6:8–9 adds the precious eyewitness detail that Andrew brought a boy with five small barley loaves and two small fish—which Jesus blessed to satisfy thousands with twelve baskets left over!"
        }
      },
      "items": [
        {
          "id": "barley-basket",
          "name": "Wicker Basket of Barley Loaves",
          "aliases": [
            "basket",
            "loaves",
            "bread",
            "fish"
          ],
          "description": "One of twelve full baskets gathered at Jesus' word: 'Let nothing be wasted!'",
          "portable": true,
          "verse": "John 6:12–13; Mark 6:43"
        }
      ],
      "characters": [
        {
          "id": "boy-with-lunch",
          "name": "Micah (The Boy with Five Loaves)",
          "aliases": [
            "boy",
            "lad",
            "child",
            "micah",
            "andrew"
          ],
          "role": "Young Giver on the Hillside",
          "description": "Grinning from ear to ear beside Apostle Andrew as five thousand full people thank God!",
          "greeting": "My mother packed me just five little barley cakes and two dried fish for the hike—and when I handed my lunch to Jesus, it fed the whole hillside!",
          "greetingVerse": "John 6:9, 11",
          "fallback": "Young Micah beams: 'Ask me how Jesus multiplied my five loaves and two fish, or about the blind man Jesus healed outside Bethsaida!'",
          "qa": [
            {
              "topic": "loaves",
              "sampleQuestion": "What happened when you gave your five barley loaves and two fish to Jesus?",
              "keywords": [
                "loaves",
                "fish",
                "five",
                "two",
                "lunch",
                "boy",
                "baskets",
                "twelve",
                "hungry",
                "compassion",
                "shepherd"
              ],
              "answer": "Andrew asked what five tiny barley loaves and two fish could do among thousands, yet Jesus welcomed my small lunch! Having everyone sit on the grass like a Good Shepherd caring for His flock, Jesus looked up to heaven, gave thanks, and kept breaking bread and fish until everyone ate all they wanted—with twelve full baskets left over!",
              "verse": "John 6:8–13; Matthew 14:14–21; Mark 6:34–44; Luke 9:11–17",
              "lesson": "No gift or person is too small when placed gratefully into Jesus' hands."
            },
            {
              "topic": "blind",
              "sampleQuestion": "How did Jesus heal the blind man here at Bethsaida?",
              "keywords": [
                "blind",
                "trees",
                "walking",
                "eyes",
                "sight",
                "clearly",
                "hand"
              ],
              "answer": "Jesus took the blind man gently by the hand outside our village! First the man said, 'I see people; they look like trees walking around.' Then Jesus laid His hands on his eyes again, and he saw everything crystal clear!",
              "verse": "Mark 8:22–25",
              "lesson": "Jesus patiently leads us step by step until our spiritual eyes see Him clearly."
            }
          ]
        }
      ]
    }
  ]
};
window.MARK_LUKE_WORLD_DATA = {
  "worldId": "roads-of-mark-and-luke-v1",
  "title": "Roads of Galilee & Judea",
  "subtitle": "A Text Adventure Through the Stories of Jesus in Mark & Luke",
  "introText": "Put on your sandals and pick up your traveler's journal. Across the hills of Galilee, the waters of the Jordan, and the road up to Jerusalem, crowds are gathering around Jesus of Nazareth. Travel from city to city, examine what you find, read the Gospel accounts from Mark and Luke, and ask Jesus, His disciples, and eyewitnesses questions to hear answers grounded in Scripture.",
  "startLocation": "nazareth",
  "locations": [
    {
      "id": "nazareth",
      "name": "Nazareth — Hilltop Synagogue",
      "region": "Galilee",
      "coords": {
        "x": 1,
        "y": 0
      },
      "description": "White limestone homes cling to a sunlit ridge in Galilee. Inside the cool stone synagogue of Nazareth, Jesus' hometown, townsfolk whisper in amazement and debate. Sunlight falls across the reader's lectern where an unrolled prophetic scroll rests. A dusty hill road leads EAST down toward Capernaum by the lake, while a valley footpath winds SOUTH toward the village of Nain.",
      "exits": {
        "east": "capernaum",
        "south": "nain"
      },
      "story": {
        "title": "The Scroll of Isaiah in Jesus' Hometown",
        "books": [
          "Luke",
          "Mark"
        ],
        "verses": "Luke 4:16–30; Mark 6:1–6",
        "paraphrase": "Jesus came to Nazareth, where He had been brought up, and went into the synagogue on the Sabbath day as was His custom. When He stood up to read, the scroll of the prophet Isaiah was handed to Him. Unrolling it, He read: 'The Spirit of the Lord is upon Me, because He has anointed Me to proclaim good news to the poor. He has sent Me to proclaim freedom for the prisoners and recovery of sight for the blind, to set the oppressed free, to proclaim the year of the Lord's favor.' Rolling up the scroll, He sat down while every eye in the synagogue was fixed on Him, and said, 'Today this Scripture is fulfilled in your hearing.' Though people were amazed at His gracious words, many stumbled in unbelief because they knew Him only as the local carpenter's son, and Jesus marveled at their lack of faith.",
        "keyLesson": "Jesus came as God's anointed Messiah to bring good news to the poor, healing to the broken, and freedom to the captive—yet pride and familiarity can blind people from trusting Him.",
        "reflection": {
          "question": "In the synagogue at Nazareth (Luke 4:18–21), which prophet's scroll did Jesus read before saying, 'Today this Scripture is fulfilled in your hearing'?",
          "choices": [
            "The scroll of Isaiah",
            "The scroll of Jonah",
            "The scroll of Amos"
          ],
          "correctIndex": 0,
          "explanation": "In Luke 4:17–21, Jesus was handed the scroll of the prophet Isaiah (quoting Isaiah 61:1–2) and declared that God's promised year of favor was fulfilled that very day."
        }
      },
      "items": [
        {
          "id": "isaiah-scroll",
          "name": "Scroll of Isaiah",
          "aliases": [
            "scroll",
            "isaiah",
            "parchment",
            "scripture"
          ],
          "description": "A heavy parchment scroll wound on wooden rollers at the synagogue lectern, opened to the words of Isaiah.",
          "portable": false,
          "readText": "Paraphrase of Luke 4:18–19: 'The Spirit of the Lord rests upon Me, for He has anointed Me to bring good news to the poor, release to captives, sight to the blind, freedom to the bruised, and to announce the time of the Lord's favor.'",
          "verse": "Luke 4:17–19"
        },
        {
          "id": "olive-staff",
          "name": "Olivewood Walking Staff",
          "aliases": [
            "staff",
            "walking staff",
            "stick",
            "cane"
          ],
          "description": "A smooth Galilee olivewood staff leaning by the doorway—sturdy enough for the long roads from Galilee to Jerusalem.",
          "portable": true,
          "verse": "Mark 6:8"
        }
      ],
      "characters": [
        {
          "id": "jesus-nazareth",
          "name": "Jesus of Nazareth",
          "aliases": [
            "jesus",
            "rabbi",
            "teacher",
            "lord",
            "master",
            "carpenter"
          ],
          "role": "Teacher & Anointed Messiah",
          "description": "Calm and resolute, Jesus speaks with quiet authority and deep compassion as neighbors crowd around the synagogue benches.",
          "greeting": "Peace to you, traveler. You have heard the words of the prophet read aloud today: God has not forgotten the poor, the blind, or the crushed in spirit. Today this promise of Scripture is coming true right before your eyes.",
          "greetingVerse": "Luke 4:18–21",
          "fallback": "Jesus looks warmly at you: 'Consider what was read from Isaiah today—ask Me about the scroll, the good news for the poor, or why a prophet is doubted in his own hometown.'",
          "qa": [
            {
              "topic": "mission",
              "sampleQuestion": "What is Your mission according to the scroll of Isaiah?",
              "keywords": [
                "mission",
                "scroll",
                "isaiah",
                "spirit",
                "anointed",
                "purpose",
                "sent",
                "fulfilled"
              ],
              "answer": "The Spirit of the Lord is upon Me because He has anointed Me to bring good news to the poor. God sent Me to announce release to captives, sight to the blind, freedom for those weighed down by oppression, and the season of the Lord's favor—and today that promise is fulfilled as you hear it.",
              "verse": "Luke 4:18–21",
              "lesson": "Jesus defines His ministry through Isaiah's prophecy: spiritual rescue, mercy, sight, and restoration."
            },
            {
              "topic": "hometown",
              "sampleQuestion": "Why do people in Nazareth struggle to believe in You?",
              "keywords": [
                "hometown",
                "nazareth",
                "prophet",
                "unbelief",
                "believe",
                "doubt",
                "carpenter",
                "accept",
                "faith"
              ],
              "answer": "Truly I tell you, no prophet is welcomed in his own hometown. Even in Elijah's and Elisha's days, when many in Israel doubted, God showed mercy to outsiders like a widow in Sidon and Naaman the Syrian who trusted His word. Where hearts close in unbelief, they miss the mighty works God desires to do.",
              "verse": "Luke 4:24–27; Mark 6:4–6",
              "lesson": "Familiarity without humble faith caused many in Nazareth to miss God's work right in front of them."
            },
            {
              "topic": "poor",
              "sampleQuestion": "Who are the poor and brokenhearted You came to help?",
              "keywords": [
                "poor",
                "blind",
                "captive",
                "prisoners",
                "oppressed",
                "free",
                "good news",
                "gospel"
              ],
              "answer": "God's Kingdom comes warmly to everyone who knows their deep need for mercy—both those suffering hardship and those longing to be freed from sin and spiritual blindness. Turn, believe the good news, and walk in God's favor.",
              "verse": "Mark 1:15; Luke 4:18",
              "lesson": "The good news of God's Kingdom is received by humble hearts who recognize their need for God's grace."
            }
          ]
        },
        {
          "id": "synagogue-attendant",
          "name": "Ezra the Synagogue Attendant",
          "aliases": [
            "attendant",
            "ezra",
            "servant",
            "keeper"
          ],
          "role": "Keeper of the Scrolls",
          "description": "An elderly attendant carefully guarding the wooden chest where the Torah and Prophets scrolls are kept.",
          "greeting": "I handed Jesus the scroll of Isaiah myself! At first everyone marveled at the gracious words coming from His lips, asking, 'Isn't this Joseph's son?' Then tempers flared when He spoke of God's grace reaching beyond our town.",
          "greetingVerse": "Luke 4:20–22",
          "fallback": "Ezra adjusts his shawl: 'You can ask me about the crowd's reaction or where Jesus traveled next.'",
          "qa": [
            {
              "topic": "crowd",
              "sampleQuestion": "How did the crowd react to Jesus' teaching?",
              "keywords": [
                "crowd",
                "people",
                "angry",
                "cliff",
                "hill",
                "amazed",
                "reaction",
                "happened"
              ],
              "answer": "At first they spoke well of Him and wondered at His wisdom. Yet when He challenged their pride, furious men drove Him to the brow of the hill to throw Him down—but He walked right through the middle of them and went on His way toward Capernaum!",
              "verse": "Luke 4:22, 28–30",
              "lesson": "Human praise can quickly turn to anger when pride is challenged, yet nothing could stop Jesus before His appointed time."
            },
            {
              "topic": "capernaum",
              "sampleQuestion": "Where did Jesus go after leaving Nazareth?",
              "keywords": [
                "where",
                "next",
                "capernaum",
                "road",
                "travel",
                "east",
                "nain"
              ],
              "answer": "He headed EAST down the hills to Capernaum, a busy fishing town on the Sea of Galilee, teaching with astonishing authority—and people also speak of a wondrous mercy SOUTH in the village of Nain.",
              "verse": "Luke 4:31–32",
              "lesson": "From Nazareth, Jesus brought His teaching and healing ministry down to Capernaum and the villages of Galilee."
            }
          ]
        }
      ]
    },
    {
      "id": "capernaum",
      "name": "Capernaum — The Crowded Courtyard House",
      "region": "Galilee",
      "coords": {
        "x": 2,
        "y": 0
      },
      "description": "Dark basalt stone walls surround a bustling fisherman's courtyard in Capernaum. People press shoulder-to-shoulder around the doorway, craning their necks to hear inside. Above you, sunlight streams through a freshly opened gap in the clay-and-branch roof! Roads run WEST up to Nazareth, EAST along the lakeshore to Bethsaida, and SOUTH down to the docks on the Sea of Galilee.",
      "exits": {
        "west": "nazareth",
        "east": "bethsaida",
        "south": "sea-of-galilee"
      },
      "story": {
        "title": "Four Friends, an Open Roof, and Authority to Forgive",
        "books": [
          "Mark",
          "Luke"
        ],
        "verses": "Mark 2:1–12; Luke 5:17–26",
        "paraphrase": "When word spread that Jesus had returned home to Capernaum, so many people gathered—including Pharisees and teachers of the law—that there was no room left, not even outside the door, while He preached the word to them. Four men arrived carrying a paralyzed friend on a mat. Unable to get past the crowd, they climbed onto the roof, made an opening through the tiles and clay above Jesus, and lowered the man on his mat into the middle of the room. When Jesus saw their faith, He said to the paralyzed man, 'Friend, your sins are forgiven.' Some teachers of the law thought to themselves, 'Who can forgive sins but God alone?' Knowing their thoughts, Jesus asked which is easier—to say 'Your sins are forgiven,' or 'Get up and walk'? Then, to prove that the Son of Man has authority on earth to forgive sins, He told the man, 'I tell you, get up, take your mat, and go home!' Immediately he stood up in front of everyone, took his mat, and went home praising God.",
        "keyLesson": "Jesus sees persistent faith and possesses divine authority not only to heal our bodies, but to forgive our deepest need—our sins.",
        "reflection": {
          "question": "Why did Jesus heal the paralyzed man physically in front of the scribes in Capernaum (Mark 2:10–11; Luke 5:24)?",
          "choices": [
            "Because the scribes asked Him for a sign from the sky",
            "So they would know that the Son of Man has authority on earth to forgive sins",
            "To reward the owner of the house for repairing the roof"
          ],
          "correctIndex": 1,
          "explanation": "In Mark 2:10–11 and Luke 5:24, Jesus healed the paralyzed man visibly so everyone would know that the Son of Man truly holds God's authority on earth to forgive sins."
        }
      },
      "items": [
        {
          "id": "clay-roof-tile",
          "name": "Broken Clay Roof Tile",
          "aliases": [
            "tile",
            "roof",
            "clay",
            "opening"
          ],
          "description": "A piece of sun-baked clay tile stacked neatly beside the outer stairs where four determined friends opened the roof.",
          "portable": false,
          "verse": "Luke 5:19; Mark 2:4"
        },
        {
          "id": "terracotta-lamp",
          "name": "Small Terracotta Oil Lamp",
          "aliases": [
            "lamp",
            "oil lamp",
            "light"
          ],
          "description": "A palm-sized Galilean clay lamp filled with olive oil. Jesus teaches that no one lights a lamp to hide it under a jar, but puts it on a stand so those who enter may see the light.",
          "portable": true,
          "readText": "Engraved reminder from Luke 8:16 & Mark 4:21: 'A lamp is brought in not to be hidden under a basket or bed, but placed on its stand to give light.'",
          "verse": "Luke 8:16; Mark 4:21"
        }
      ],
      "characters": [
        {
          "id": "jesus-capernaum",
          "name": "Jesus",
          "aliases": [
            "jesus",
            "rabbi",
            "teacher",
            "lord",
            "son of man"
          ],
          "role": "Son of Man",
          "description": "Standing beneath the shaft of sunlight from the opened roof, Jesus speaks both gently to the hurting and piercingly to doubting scribes.",
          "greeting": "Come near and listen to the word of God. When those four friends refused to let a crowd keep their friend from Me, I saw their faith—and gave him both a forgiven heart and restored strength.",
          "greetingVerse": "Mark 2:5; Luke 5:20",
          "fallback": "Jesus invites your question: 'Ask Me about forgiving sins, the faith of the four friends, or why I also share meals with tax collectors and sinners.'",
          "qa": [
            {
              "topic": "forgiveness",
              "sampleQuestion": "How can You tell a man his sins are forgiven?",
              "keywords": [
                "forgive",
                "forgiveness",
                "sin",
                "sins",
                "authority",
                "blasphemy",
                "god alone",
                "scribes",
                "son of man"
              ],
              "answer": "Why do hearts question this? Which is easier: to say, 'Your sins are forgiven,' or to say, 'Get up and walk'? So that you may know for certain that the Son of Man has authority on earth to forgive sins—I commanded the paralyzed man to rise, take up his mat, and walk home whole!",
              "verse": "Mark 2:7–11; Luke 5:21–24",
              "lesson": "The miracle of healing proved Jesus' unseen and even greater divine authority to forgive sins."
            },
            {
              "topic": "friends",
              "sampleQuestion": "What moved You about the four friends on the roof?",
              "keywords": [
                "friends",
                "four",
                "roof",
                "faith",
                "mat",
                "paralyzed",
                "lowered",
                "tiles"
              ],
              "answer": "When they found no way through the crowd, love and faith made a way from above. Seeing their active trust, I spoke peace and forgiveness over their friend before lifting him to his feet.",
              "verse": "Mark 2:3–5; Luke 5:18–20",
              "lesson": "Faith expresses itself in loving perseverance, bringing others into the presence of Jesus."
            },
            {
              "topic": "sinners",
              "sampleQuestion": "Why do You eat with tax collectors like Levi and sinners?",
              "keywords": [
                "levi",
                "tax",
                "sinners",
                "eat",
                "doctor",
                "physician",
                "sick",
                "righteous"
              ],
              "answer": "It is not the healthy who need a doctor, but the sick! I have not come to call those who think themselves righteous, but sinners to repentance and new life.",
              "verse": "Mark 2:15–17; Luke 5:30–32",
              "lesson": "Jesus is the Great Physician who welcomes repentant sinners rather than turning away the broken."
            }
          ]
        },
        {
          "id": "simon-peter",
          "name": "Simon Peter",
          "aliases": [
            "peter",
            "simon",
            "fisherman"
          ],
          "role": "Fisherman & Disciple",
          "description": "A weathered Galilean fisherman with calloused hands and eager eyes, welcoming visitors at the threshold of his home.",
          "greeting": "Welcome to Capernaum! We have never seen anything like this—first Jesus rebuked my mother-in-law's high fever by taking her hand so she rose well at once, and today a paralyzed man walked right out that door carrying his own bed!",
          "greetingVerse": "Mark 1:29–31; Mark 2:12",
          "fallback": "Simon Peter grins warmly: 'Ask me about my mother-in-law's healing, the crowds at sunset, or our boat SOUTH on the Sea of Galilee.'",
          "qa": [
            {
              "topic": "fever",
              "sampleQuestion": "What happened to your mother-in-law here in Capernaum?",
              "keywords": [
                "mother",
                "fever",
                "sick",
                "healed",
                "hand",
                "house",
                "sunset"
              ],
              "answer": "She was lying in bed burning with a severe fever. When we told Jesus about her, He went to her, rebuked the fever, and took her by the hand—instantly the fever left her and she got up to serve us! By sunset the whole town brought their sick to the door, and He laid His hands on every one of them.",
              "verse": "Mark 1:30–34; Luke 4:38–40",
              "lesson": "Jesus cares personally for individuals as well as crowds, restoring people to wholeness and joyful service."
            },
            {
              "topic": "prayer",
              "sampleQuestion": "Where did Jesus go early in the morning?",
              "keywords": [
                "morning",
                "pray",
                "prayer",
                "quiet",
                "alone",
                "preach",
                "towns"
              ],
              "answer": "Very early while it was still dark, Jesus got up and went out to a solitary place to pray. When we found Him and said, 'Everyone is looking for You!' He replied that He must preach the good news of God's Kingdom to the other towns also—for that is why He was sent.",
              "verse": "Mark 1:35–38; Luke 4:42–43",
              "lesson": "Even in the busiest ministry, Jesus prioritized quiet prayer with the Father and stayed focused on proclaiming God's Kingdom."
            }
          ]
        }
      ]
    },
    {
      "id": "bethsaida",
      "name": "Bethsaida — Green Hillside Above the Lake",
      "region": "Galilee",
      "coords": {
        "x": 3,
        "y": 0
      },
      "description": "Spring grass blankets a quiet hillside near Bethsaida overlooking the shimmering lake. People sit in orderly groups of fifties and hundreds while a gentle breeze carries the aroma of baked barley bread. Paths lead WEST back to Capernaum and SOUTH down into the Jordan River valley.",
      "exits": {
        "west": "capernaum",
        "south": "jordan-river"
      },
      "story": {
        "title": "Five Loaves, Two Fish, and Sight at Bethsaida",
        "books": [
          "Mark",
          "Luke"
        ],
        "verses": "Mark 6:30–44; Mark 8:22–26; Luke 9:10–17",
        "paraphrase": "Jesus withdrew with His apostles toward the town called Bethsaida so they could rest, yet a vast crowd learned of it and ran ahead on foot. When Jesus saw the great multitude, He had compassion on them because they were like sheep without a shepherd, so He welcomed them, taught them many things about the Kingdom of God, and healed those who needed curing. Late in the afternoon the Twelve urged Him to send the crowd away to buy food, for they had only five loaves of bread and two fish. Instead, Jesus told them, 'You give them something to eat.' Having the people sit on the green grass in groups, Jesus took the five loaves and two fish, looked up to heaven, blessed and broke the loaves, and gave them to His disciples to set before the crowd. All five thousand men—along with others—ate and were completely satisfied, and the disciples picked up twelve basketfuls of broken pieces left over! Near Bethsaida also, Jesus took a blind man by the hand outside the village and lovingly restored his sight until he saw everything clearly.",
        "keyLesson": "Jesus is the compassionate Shepherd who welcomes the weary, teaches God's Kingdom, and multiplies small offerings in His hands into overflowing provision.",
        "reflection": {
          "question": "When the disciples wanted to send the hungry crowd away near Bethsaida (Mark 6:34–43; Luke 9:11–17), how much food did they bring to Jesus, and how many baskets of leftovers remained?",
          "choices": [
            "Seven loaves and three fish, with seven baskets left over",
            "Five loaves and two fish, with twelve baskets of broken pieces left over",
            "Twelve loaves and five fish, with two baskets left over"
          ],
          "correctIndex": 1,
          "explanation": "Both Mark 6:38–43 and Luke 9:13–17 record that Jesus blessed five loaves and two fish, satisfied five thousand men, and filled twelve baskets with leftovers."
        }
      },
      "items": [
        {
          "id": "wicker-basket",
          "name": "Wicker Basket of Barley Bread",
          "aliases": [
            "basket",
            "bread",
            "loaves",
            "wicker",
            "food"
          ],
          "description": "One of twelve woven Galilean travel baskets brimming with fragrant broken pieces of barley bread left over after thousands ate.",
          "portable": true,
          "verse": "Mark 6:43; Luke 9:17"
        }
      ],
      "characters": [
        {
          "id": "jesus-bethsaida",
          "name": "Jesus",
          "aliases": [
            "jesus",
            "rabbi",
            "shepherd",
            "lord",
            "teacher"
          ],
          "role": "Compassionate Shepherd",
          "description": "Looking over the thousands seated on the green grass, Jesus lifts His eyes toward heaven with thanksgiving before breaking bread.",
          "greeting": "Do not turn the weary away. My heart goes out to this crowd, for they have been wandering like sheep without a shepherd. Sit on the green grass, listen to the Kingdom of God, and see how generously the Father provides.",
          "greetingVerse": "Mark 6:34; Luke 9:11",
          "fallback": "Jesus smiles gently: 'Ask Me about compassion for the crowd, how five loaves fed thousands, or the blind man led outside Bethsaida.'",
          "qa": [
            {
              "topic": "compassion",
              "sampleQuestion": "Why didn't You send the crowd away when You were tired?",
              "keywords": [
                "compassion",
                "tired",
                "rest",
                "sheep",
                "shepherd",
                "crowd",
                "welcome",
                "kingdom"
              ],
              "answer": "Though we came seeking quiet rest, seeing thousands hungry for truth moved My heart with compassion—they were like sheep without a shepherd. So I welcomed them, spoke to them about the Kingdom of God, and healed those in need.",
              "verse": "Mark 6:31–34; Luke 9:11",
              "lesson": "Interruptions never exhaust Jesus' compassion; He shepherds people both spiritually with truth and practically with care."
            },
            {
              "topic": "loaves",
              "sampleQuestion": "How could five loaves and two fish feed five thousand?",
              "keywords": [
                "loaves",
                "bread",
                "fish",
                "five",
                "two",
                "feed",
                "hungry",
                "eat",
                "multiply",
                "enough"
              ],
              "answer": "What looks impossible when you count only your own coins becomes abundant when placed in God's hands. Looking up to heaven, I gave thanks, broke the loaves, and handed them to the disciples—and everyone ate until fully satisfied, leaving twelve baskets overflowing!",
              "verse": "Mark 6:41–44; Luke 9:16–17",
              "lesson": "Little becomes much when surrendered with thanksgiving into Jesus' hands."
            },
            {
              "topic": "blindness",
              "sampleQuestion": "What happened when people brought the blind man to You at Bethsaida?",
              "keywords": [
                "blind",
                "trees",
                "walking",
                "eyes",
                "sight",
                "hand",
                "outside",
                "clearly"
              ],
              "answer": "I took him personally by the hand and led him outside the village. At first touch he looked up and said, 'I see people; they look like trees walking around.' Then I laid My hands on his eyes once more—his sight was completely restored, and he saw everything clearly! Even my disciples are learning step by step to see clearly who I am.",
              "verse": "Mark 8:22–25",
              "lesson": "In Mark 8, the two-stage healing at Bethsaida also mirrors how the disciples were moving from blurry understanding to clear faith in Jesus as Messiah."
            }
          ]
        },
        {
          "id": "andrew-bethsaida",
          "name": "Andrew of Bethsaida",
          "aliases": [
            "andrew",
            "disciple",
            "apostle"
          ],
          "role": "Apostle from Bethsaida",
          "description": "Holding one of the twelve full baskets, Andrew shakes his head in joyful wonder at what he just distributed.",
          "greeting": "We calculated it would take more than half a year's wages—two hundred denarii—just to give everyone a bite! Yet each of us twelve apostles is now holding a full basket of leftovers!",
          "greetingVerse": "Mark 6:37, 43",
          "fallback": "Andrew gestures to his basket: 'Ask me about the twelve baskets or what Jesus told us when we wanted to send the people away.'",
          "qa": [
            {
              "topic": "baskets",
              "sampleQuestion": "What did you learn from gathering the twelve baskets?",
              "keywords": [
                "baskets",
                "twelve",
                "leftovers",
                "wages",
                "denarii",
                "give",
                "disciples"
              ],
              "answer": "When we told Jesus to send the people away to surrounding farms, He challenged us: 'You give them something to eat!' We started with almost nothing—five loaves and two fish—and ended up holding twelve full baskets, one in the hands of each doubting apostle!",
              "verse": "Mark 6:36–43; Luke 9:12–17",
              "lesson": "Jesus invites His followers to participate in His work, turning human inadequacy into unmistakable proof of His sufficiency."
            }
          ]
        }
      ]
    },
    {
      "id": "nain",
      "name": "Nain — The Town Gate of Tears Turned to Joy",
      "region": "Galilee",
      "coords": {
        "x": 1,
        "y": 1
      },
      "description": "At the weathered stone gate of Nain on the slope of Hill Moreh, a crowd of townsfolk stands in stunned, joyful awe! Where mourners had been weeping moments ago beside a wooden bier, neighbors now embrace and glorify God. A single dusty hill track leads NORTH back toward Nazareth.",
      "exits": {
        "north": "nazareth"
      },
      "story": {
        "title": "Jesus Raises the Widow's Son at Nain",
        "books": [
          "Luke"
        ],
        "verses": "Luke 7:11–23",
        "paraphrase": "Jesus traveled to a town called Nain, accompanied by His disciples and a large crowd. As He approached the town gate, a dead person was being carried out—the only son of his mother, and she was a widow. When the Lord saw her, His heart went out to her and He said, 'Don't cry.' Then He went up and touched the open coffin, and those carrying it stood still. Jesus said, 'Young man, I say to you, get up!' The dead man sat up and began to talk, and Jesus gave him back to his mother! Everyone was filled with awe and praised God, saying, 'A great prophet has appeared among us! God has come to help His people!' Soon afterward, when messengers from John the Baptist asked if Jesus was truly the One to come, Jesus pointed to these very works: the blind see, the lame walk, lepers are cleansed, the dead are raised, and good news is proclaimed to the poor.",
        "keyLesson": "Unasked, the Lord sees the grief of the vulnerable with tender compassion, and His word holds authority even over death itself.",
        "reflection": {
          "question": "In Luke 7:13–15, what moved Jesus to stop the funeral procession at the gate of Nain and raise the young man?",
          "choices": [
            "The town elders paid a large temple offering",
            "When the Lord saw the grieving widow, His heart went out to her in compassion",
            "A Roman centurion ordered the crowd to halt"
          ],
          "correctIndex": 1,
          "explanation": "Luke 7:13 highlights Jesus' pure, unprompted mercy: 'When the Lord saw her, His heart went out to her and He said, \"Don't cry,\"' before speaking life to her son."
        }
      },
      "items": [
        {
          "id": "stone-gate-nain",
          "name": "Carved Arch of Nain's Gate",
          "aliases": [
            "gate",
            "arch",
            "stone",
            "bier"
          ],
          "description": "The ancient limestone archway of Nain where two crowds met: a procession of death leaving the city, and the Prince of Life entering it.",
          "portable": false,
          "verse": "Luke 7:12"
        }
      ],
      "characters": [
        {
          "id": "widow-of-nain",
          "name": "The Widow of Nain",
          "aliases": [
            "widow",
            "mother",
            "woman"
          ],
          "role": "Mother Restored to Joy",
          "description": "Tears of grief still glisten on her cheeks, now transformed into radiant joy as she holds her living son's arm.",
          "greeting": "Blessed be the Lord who has visited His people! I had lost my husband and now my only son—I didn't even have the strength to ask for a miracle, yet Jesus saw my tears and spoke life!",
          "greetingVerse": "Luke 7:12–16",
          "fallback": "The widow clasps her hands: 'Ask me about what Jesus said to me, how He raised my son, or what the townspeople declared.'",
          "qa": [
            {
              "topic": "compassion",
              "sampleQuestion": "What did Jesus say when He saw you weeping at the gate?",
              "keywords": [
                "weep",
                "cry",
                "tears",
                "compassion",
                "saw",
                "widow",
                "heart",
                "mercy"
              ],
              "answer": "Before anyone begged Him, the Lord looked right at me, His heart went out to me, and He said so gently, 'Do not weep.' Only One who holds power over death could tell a grieving mother not to cry—and make good on His word!",
              "verse": "Luke 7:13",
              "lesson": "Jesus notices sorrow before we even know how to pray, meeting human grief with both tenderness and divine power."
            },
            {
              "topic": "miracle",
              "sampleQuestion": "How did Jesus bring your son back to life?",
              "keywords": [
                "son",
                "dead",
                "alive",
                "coffin",
                "bier",
                "get up",
                "arise",
                "talk",
                "raised",
                "miracle"
              ],
              "answer": "He stepped forward and touched the bier without fear of ceremonial uncleanness, and the bearers stood still. Then He commanded, 'Young man, I say to you, get up!' At once my boy sat up and began speaking, and Jesus placed him right back into my arms!",
              "verse": "Luke 7:14–15",
              "lesson": "Instead of death making Jesus unclean, Jesus' touch and word banish death and restore broken families."
            }
          ]
        },
        {
          "id": "johns-messenger",
          "name": "Messenger of John",
          "aliases": [
            "messenger",
            "disciple of john",
            "traveler"
          ],
          "role": "Witness Reporting Back to John",
          "description": "A dust-covered disciple of John the Baptist taking rapid notes on a wax tablet to carry back to John in prison.",
          "greeting": "John the Baptist sent two of us to ask Jesus plainly, 'Are You the One who is to come, or should we expect someone else?' Wait until John hears what our own eyes and ears have witnessed today!",
          "greetingVerse": "Luke 7:19–22",
          "fallback": "The messenger taps his tablet: 'Ask me how Jesus answered John's question about whether He is the Messiah.'",
          "qa": [
            {
              "topic": "messiah",
              "sampleQuestion": "How did Jesus answer John's question, 'Are You the One who is to come?'",
              "keywords": [
                "john",
                "messiah",
                "one to come",
                "expect",
                "answer",
                "signs",
                "proof",
                "prison"
              ],
              "answer": "Right at that moment Jesus cured many of diseases and evil spirits and gave sight to many who were blind. Then He told us: 'Go back and report to John what you have seen and heard: the blind receive sight, the lame walk, those with leprosy are cleansed, the deaf hear, the dead are raised, and good news is proclaimed to the poor!'",
              "verse": "Luke 7:20–23",
              "lesson": "When doubts arise, Jesus points us back to the concrete fulfillment of God's Scriptures and His works of mercy."
            }
          ]
        }
      ]
    },
    {
      "id": "sea-of-galilee",
      "name": "Sea of Galilee — Wooden Fishing Boat",
      "region": "Galilee",
      "coords": {
        "x": 2,
        "y": 1
      },
      "description": "You stand aboard a sturdy cedar-and-oak Galilean fishing boat rocking gently on glass-smooth water! Moments ago, fierce wind gusts had funnelled down the surrounding gorges, drenching the planks—yet now an eerie, breathtaking calm blankets the lake. Oars point NORTH back to Capernaum's harbor and EAST toward the mouth of the Jordan River.",
      "exits": {
        "north": "capernaum",
        "east": "jordan-river"
      },
      "story": {
        "title": "The Miraculous Catch & Calming the Storm",
        "books": [
          "Mark",
          "Luke"
        ],
        "verses": "Mark 4:35–41; Luke 5:1–11; Luke 8:22–25",
        "paraphrase": "On these waters of Galilee, Simon had once fished all night catching nothing—until at Jesus' word he let down the nets in deep water and caught so many fish that two boats began to sink, prompting Jesus to say, 'Don't be afraid; from now on you will fish for people.' Later, when evening came, Jesus said to His disciples, 'Let us go over to the other side.' As they sailed, a furious squall swept down on the lake so that waves broke over the boat, nearly swamping it, while Jesus was in the stern sleeping on a cushion. The disciples woke Him in panic: 'Teacher, don't You care if we drown? Master, we are perishing!' Getting up, Jesus rebuked the wind and said to the raging waves, 'Quiet! Be still!' Immediately the wind died down and it was completely calm. He asked them, 'Why are you so afraid? Where is your faith?' Filled with awe, they asked one another, 'Who is this? Even the wind and the waves obey Him!'",
        "keyLesson": "Because Jesus is Lord over creation itself, even wind and waves obey His voice—calling us to trust His care in every storm.",
        "reflection": {
          "question": "After Jesus rebuked the wind and waves with 'Quiet! Be still!' (Mark 4:39–41; Luke 8:24–25), what question did the awestruck disciples ask one another?",
          "choices": [
            "'When will we reach the shore of Tyre?'",
            "'Who is this? Even the wind and the waves obey Him!'",
            "'Who forgot to lower the anchor before nightfall?'"
          ],
          "correctIndex": 1,
          "explanation": "In Mark 4:41 and Luke 8:25, calming the sea revealed divine authority that belonged to God alone (Psalm 107:29), leaving the disciples asking in awe, 'Who is this? Even the wind and the waves obey Him!'"
        }
      },
      "items": [
        {
          "id": "stern-cushion",
          "name": "Leather Stern Cushion",
          "aliases": [
            "cushion",
            "pillow",
            "stern"
          ],
          "description": "The rower's heavy leather cushion tucked under the stern bench where Jesus slept peacefully even while waves crashed into the boat.",
          "portable": false,
          "verse": "Mark 4:38"
        },
        {
          "id": "mended-net",
          "name": "Linen Fishing Net Weight",
          "aliases": [
            "net",
            "nets",
            "weight",
            "sinker"
          ],
          "description": "A small stone net-sinker tied with linen cord, reminding the fishermen of the day they left everything to fish for people.",
          "portable": true,
          "verse": "Luke 5:4–11; Mark 1:17–18"
        }
      ],
      "characters": [
        {
          "id": "jesus-boat",
          "name": "Jesus",
          "aliases": [
            "jesus",
            "master",
            "teacher",
            "lord",
            "rabbi"
          ],
          "role": "Lord of Wind and Sea",
          "description": "Standing near the stern with water droplets still glistening on His cloak, Jesus radiates unshakeable peace over the mirror-still lake.",
          "greeting": "Why let fear drown out your trust? When I tell you, 'Let us cross over to the other side,' no storm on these waters can overturn the Father's care.",
          "greetingVerse": "Mark 4:35, 40; Luke 8:22, 25",
          "fallback": "Jesus gestures across the calm water: 'Ask Me about calming the storm, overcoming fear through faith, or calling fishermen to catch people.'",
          "qa": [
            {
              "topic": "storm",
              "sampleQuestion": "How did You stop the furious storm on the lake?",
              "keywords": [
                "storm",
                "wind",
                "waves",
                "squall",
                "quiet",
                "still",
                "peace",
                "calm",
                "sleep",
                "drown"
              ],
              "answer": "Though the gale raged and water filled the boat, creation knows its Maker's voice. I rose, rebuked the wind, and spoke to the sea, 'Quiet! Be still!' At once the wind ceased and great calm settled upon the deep.",
              "verse": "Mark 4:39; Luke 8:24",
              "lesson": "Jesus speaks to chaotic nature with effortless sovereign authority—a single word brings complete peace."
            },
            {
              "topic": "faith",
              "sampleQuestion": "Why did You ask the disciples, 'Where is your faith?'",
              "keywords": [
                "faith",
                "afraid",
                "fear",
                "care",
                "perish",
                "trust",
                "why"
              ],
              "answer": "In their panic they cried, 'Teacher, don't You care if we drown?' Fear forgets that I am right in the boat with you! Faith rests not in calm weather, but in knowing who is beside you and trusting My word.",
              "verse": "Mark 4:38, 40; Luke 8:25",
              "lesson": "Storms expose whether we trust our circumstances or trust Jesus' presence and care."
            },
            {
              "topic": "fishermen",
              "sampleQuestion": "What happened when Simon let down the nets into deep water?",
              "keywords": [
                "nets",
                "fish",
                "catch",
                "deep",
                "boats",
                "follow",
                "fishermen",
                "people"
              ],
              "answer": "After a whole night of empty nets, Simon obeyed My word: 'Put out into deep water, and let down the nets for a catch.' Their nets nearly tore from the multitude of fish! When Simon fell at My knees feeling unworthy, I told him: 'Do not be afraid; from now on you will be catching people for life!'",
              "verse": "Luke 5:4–10; Mark 1:17",
              "lesson": "Obedience to Jesus' word turns futility into abundance, and His grace calls ordinary people into eternal purpose."
            }
          ]
        },
        {
          "id": "john-zebedee",
          "name": "John (Son of Zebedee)",
          "aliases": [
            "john",
            "zebedee",
            "disciple",
            "sailor"
          ],
          "role": "Fisherman & Apostle",
          "description": "Bailing the last seawater out of the hull, John stares out across the glassy lake in hushed reverence.",
          "greeting": "I grew up sailing this lake my whole life, and that squall had us sinking fast! Usually after a wind stops, waves still chop for hours—yet the instant Jesus spoke, both wind AND water went dead flat!",
          "greetingVerse": "Mark 4:39–41",
          "fallback": "John looks at you wide-eyed: 'Ask me what we whispered to each other when the sea went silent.'",
          "qa": [
            {
              "topic": "identity",
              "sampleQuestion": "Who did you realize Jesus must be when the waves obeyed?",
              "keywords": [
                "who",
                "obey",
                "awe",
                "terrified",
                "psalm",
                "god",
                "realize",
                "waves"
              ],
              "answer": "In our Scriptures, only the Lord God rules the raging sea and stills its mounting waves! So when the lake turned to glass at Jesus' command, we looked at each other in holy awe asking, 'Who then is this, that He commands even winds and water, and they obey Him?'",
              "verse": "Luke 8:25; Mark 4:41",
              "lesson": "Mark and Luke show Jesus' identity through His deeds: He acts with the sovereign power of Israel's Creator God."
            }
          ]
        }
      ]
    },
    {
      "id": "jordan-river",
      "name": "Jordan River — Wilderness Reed Crossing",
      "region": "Jordan Valley",
      "coords": {
        "x": 3,
        "y": 1
      },
      "description": "Green reeds and tamarisk trees fringe the rushing waters of the Jordan River where travelers wade across smooth stones. Wild honeybees hum near the sandstone banks. Trails follow the river NORTH toward Bethsaida, WEST to the boats on the Sea of Galilee, and SOUTH down the warm rift valley toward Jericho.",
      "exits": {
        "north": "bethsaida",
        "west": "sea-of-galilee",
        "south": "jericho"
      },
      "story": {
        "title": "Preparing the Way & The Baptism of Jesus",
        "books": [
          "Mark",
          "Luke"
        ],
        "verses": "Mark 1:2–11; Luke 3:2–22",
        "paraphrase": "Fulfilling Isaiah's prophecy of 'a voice calling in the wilderness, Prepare the way for the Lord, make straight paths for Him,' John the Baptist appeared along the Jordan River preaching a baptism of repentance for the forgiveness of sins. When crowds, tax collectors, and soldiers asked, 'What should we do then?' John urged them to bear fruit in keeping with repentance—sharing tunics and food with those who have none, collecting no more than required, and treating people fairly. When people wondered if John might be the Messiah, he answered, 'One more powerful than I is coming, the straps of whose sandals I am not worthy to untie. I baptize you with water, but He will baptize you with the Holy Spirit!' When Jesus also was baptized and was praying, heaven was torn open, the Holy Spirit descended on Him in bodily form like a dove, and a voice came from heaven: 'You are My Son, whom I love; with You I am well pleased.'",
        "keyLesson": "True repentance turns hearts back to God in practical love, preparing us for Jesus—the beloved Son anointed with the Holy Spirit.",
        "reflection": {
          "question": "When Jesus was baptized in the Jordan River and prayed (Mark 1:10–11; Luke 3:21–22), what happened as heaven opened?",
          "choices": [
            "Thunder shook Mount Sinai and fire fell upon an altar",
            "The Holy Spirit descended like a dove and the Father's voice said, 'You are My beloved Son; with You I am well pleased'",
            "The Jordan River parted from bank to bank"
          ],
          "correctIndex": 1,
          "explanation": "In Mark 1:10–11 and Luke 3:21–22, Father, Son, and Holy Spirit are revealed together: the Spirit descends like a dove upon the praying Son, while the Father's voice affirms His love and delight."
        }
      },
      "items": [
        {
          "id": "jordan-stone",
          "name": "Smooth River Stone",
          "aliases": [
            "stone",
            "pebble",
            "rock",
            "river stone"
          ],
          "description": "A water-polished limestone pebble from the Jordan ford—John warned that God could raise up children for Abraham even out of these stones, so true repentance matters more than pedigree.",
          "portable": true,
          "verse": "Luke 3:8"
        }
      ],
      "characters": [
        {
          "id": "john-baptist",
          "name": "John the Baptist",
          "aliases": [
            "john",
            "baptist",
            "prophet"
          ],
          "role": "Voice in the Wilderness",
          "description": "Clothed in camel's hair with a leather belt around his waist, John stands ankle-deep in the cool Jordan current pointing travelers toward Jesus.",
          "greeting": "Prepare the way for the Lord, and make straight paths for Him! Do not rely merely on words—let your heart turn back to God and get ready for the One who is far greater than I.",
          "greetingVerse": "Mark 1:3, 7; Luke 3:4, 16",
          "fallback": "John points toward the river: 'Ask me what repentance looks like in daily life, how Jesus is greater than I am, or what happened when heaven opened at His baptism.'",
          "qa": [
            {
              "topic": "repentance",
              "sampleQuestion": "What should we do to show true repentance?",
              "keywords": [
                "repent",
                "repentance",
                "fruit",
                "fruits",
                "what should we do",
                "share",
                "tunic",
                "food",
                "fair",
                "live"
              ],
              "answer": "Produce fruit in keeping with a changed heart! Anyone who has two shirts should share with the one who has none, and anyone who has food should do the same. Collect nothing dishonestly, accuse no one falsely, and be content—turning away from selfishness toward God.",
              "verse": "Luke 3:8, 10–14",
              "lesson": "In Luke 3, genuine repentance always overflows into generosity, honesty, and care for neighbors."
            },
            {
              "topic": "jesus",
              "sampleQuestion": "Are you the Messiah, or who is coming after you?",
              "keywords": [
                "messiah",
                "christ",
                "sandals",
                "holy spirit",
                "water",
                "fire",
                "greater",
                "mightier"
              ],
              "answer": "I am not the Messiah! I baptize you with water, calling you to turn from sin, but One far more powerful than I has come—I am not even worthy to stoop down and untie the straps of His sandals. He baptizes with the Holy Spirit and fire!",
              "verse": "Mark 1:7–8; Luke 3:15–16",
              "lesson": "John faithfully pointed away from himself to the unmatched majesty and Spirit-giving power of Jesus."
            },
            {
              "topic": "baptism",
              "sampleQuestion": "What happened when Jesus was baptized in the Jordan?",
              "keywords": [
                "baptized",
                "baptism",
                "heaven",
                "dove",
                "voice",
                "beloved",
                "son",
                "pleased",
                "opened"
              ],
              "answer": "As Jesus came up out of the water praying, we saw heaven torn open and the Holy Spirit descending upon Him in bodily form like a dove! And a voice spoke from heaven: 'You are My Son, whom I love; with You I am well pleased.'",
              "verse": "Mark 1:9–11; Luke 3:21–22",
              "lesson": "At the Jordan, heaven publicly affirmed Jesus as God's beloved, Spirit-anointed Son before His ministry began."
            }
          ]
        }
      ]
    },
    {
      "id": "jericho",
      "name": "Jericho — Sycamore Tree & Palm Gate",
      "region": "Judea & Jordan Plain",
      "coords": {
        "x": 3,
        "y": 2
      },
      "description": "Date palms and balsam gardens scent the warm air of ancient Jericho. Just inside the sunlit road stands a broad-branched sycamore-fig tree, while near the city gate an abandoned beggar's cloak lies beside the stones. Pilgrim roads lead NORTH up the Jordan River valley and WEST climbing steep canyon switchbacks toward Bethany and Jerusalem.",
      "exits": {
        "north": "jordan-river",
        "west": "bethany"
      },
      "story": {
        "title": "Blind Bartimaeus, Zacchaeus, and the Jericho Road",
        "books": [
          "Mark",
          "Luke"
        ],
        "verses": "Mark 10:46–52; Luke 10:25–37; Luke 18:35–43; Luke 19:1–10",
        "paraphrase": "Jericho stands at the foot of the steep road to Jerusalem—the very road Jesus described in His Parable of the Good Samaritan, teaching that true neighbor-love shows mercy across every barrier. As Jesus approached and passed through Jericho, blind Bartimaeus sat begging by the roadside. Hearing that Jesus of Nazareth was passing by, he shouted, 'Jesus, Son of David, have mercy on me!' Though people scolded him to be quiet, he shouted all the louder. Jesus stopped, called him near, and asked, 'What do you want Me to do for you?' 'Rabbi, I want to see!' Bartimaeus answered. 'Go,' said Jesus, 'your faith has healed you'—and immediately he received his sight and followed Jesus along the road praising God! Inside Jericho, a wealthy chief tax collector named Zacchaeus was too short to see over the crowd, so he ran ahead and climbed a sycamore-fig tree. Looking up, Jesus said, 'Zacchaeus, come down immediately. I must stay at your house today!' Transformed by grace while people muttered, Zacchaeus pledged half his possessions to the poor and fourfold repayment to anyone he had cheated, and Jesus declared: 'Today salvation has come to this house... For the Son of Man came to seek and to save the lost.'",
        "keyLesson": "No one is too overlooked like blind Bartimaeus or too despised like Zacchaeus—the Son of Man stops in love to seek, heal, and save the lost.",
        "reflection": {
          "question": "According to Luke 19:10 in Jericho, why did Jesus welcome Zacchaeus and stay at his house?",
          "choices": [
            "Because Zacchaeus was already the most popular elder in Jericho",
            "Because 'the Son of Man came to seek and to save the lost'",
            "To collect taxes for the road repairs to Bethany"
          ],
          "correctIndex": 1,
          "explanation": "Luke 19:10 gives the centerpiece verse of Luke's Gospel right in Zacchaeus's home: 'For the Son of Man came to seek and to save the lost.'"
        }
      },
      "items": [
        {
          "id": "bartimaeus-cloak",
          "name": "Cast-Aside Beggar's Cloak",
          "aliases": [
            "cloak",
            "coat",
            "garment"
          ],
          "description": "A patched wool beggar's cloak thrown eagerly aside on the dust when Jesus called blind Bartimaeus to come to Him.",
          "portable": false,
          "verse": "Mark 10:50"
        },
        {
          "id": "sycamore-tree",
          "name": "Spreading Sycamore-Fig Tree",
          "aliases": [
            "tree",
            "sycamore",
            "branches",
            "fig tree"
          ],
          "description": "A sturdy low-branching sycamore-fig tree overhanging Jericho's main street—perfect for a short man determined to catch sight of Jesus.",
          "portable": false,
          "verse": "Luke 19:4"
        }
      ],
      "characters": [
        {
          "id": "bartimaeus",
          "name": "Bartimaeus",
          "aliases": [
            "bartimaeus",
            "blind man",
            "beggar",
            "timaeus"
          ],
          "role": "Healed Beggar Following on the Way",
          "description": "Beaming as he gazes up at the palm fronds and blue sky for the first time, Bartimaeus refuses to stop praising God.",
          "greeting": "Look at the sunlight on those hills—I can SEE! People told me to hush and stay on the roadside, but Jesus stood still at the sound of my cry!",
          "greetingVerse": "Mark 10:48–52; Luke 18:39–43",
          "fallback": "Bartimaeus smiles brightly: 'Ask me what I shouted to Jesus, why I threw off my cloak, or what Jesus asked me!'",
          "qa": [
            {
              "topic": "mercy",
              "sampleQuestion": "What happened when the crowd told you to be quiet?",
              "keywords": [
                "crowd",
                "quiet",
                "shout",
                "mercy",
                "son of david",
                "cry",
                "blind"
              ],
              "answer": "Many rebuked me to stay silent, thinking Jesus had no time for a blind beggar—so I shouted all the more, 'Son of David, have mercy on me!' And Jesus stopped right in the road and told them, 'Call him here!'",
              "verse": "Mark 10:47–49; Luke 18:38–40",
              "lesson": "Persistent, humble cries for mercy always reach Jesus' ears, even when crowds try to silence them."
            },
            {
              "topic": "sight",
              "sampleQuestion": "What did Jesus ask you before healing your eyes?",
              "keywords": [
                "ask",
                "want",
                "see",
                "sight",
                "cloak",
                "healed",
                "faith",
                "follow"
              ],
              "answer": "Throwing aside my cloak, I jumped up and came to Him. He asked me kindly, 'What do you want Me to do for you?' I answered, 'Rabbi, I want to see!' He told me, 'Go, your faith has healed you.' Instantly I saw—and now I gladly follow Him up the road!",
              "verse": "Mark 10:50–52; Luke 18:41–43",
              "lesson": "Jesus invites us to pour out our honest desires in faith, and true gratitude leads to following Him."
            }
          ]
        },
        {
          "id": "zacchaeus",
          "name": "Zacchaeus",
          "aliases": [
            "zacchaeus",
            "tax collector",
            "collector"
          ],
          "role": "Transformed Chief Tax Collector",
          "description": "A short, richly dressed official standing beside a banquet table outside his home, joyfully distributing silver coins to poor neighbors.",
          "greeting": "Come in, friend! An hour ago I was hiding up in those sycamore leaves, hated by the whole city—until Jesus looked up, called me by name, and invited Himself to my home!",
          "greetingVerse": "Luke 19:5–6",
          "fallback": "Zacchaeus claps his hands: 'Ask me why I climbed the tree, how grace changed my wealth, or what Jesus said about saving the lost!'",
          "qa": [
            {
              "topic": "tree",
              "sampleQuestion": "Why did you climb the sycamore tree, and what did Jesus say?",
              "keywords": [
                "tree",
                "sycamore",
                "short",
                "climb",
                "house",
                "stay",
                "name",
                "welcome"
              ],
              "answer": "I wanted desperately to see who Jesus was, but being short, I couldn't see over the crowd that blocked me. So I ran ahead and climbed that sycamore-fig tree! When Jesus reached the spot, He looked up and said, 'Zacchaeus, come down immediately. I must stay at your house today!' I came down at once and welcomed Him gladly!",
              "verse": "Luke 19:3–6",
              "lesson": "Before we ever reach God, Jesus knows us by name and takes the initiative to enter our lives."
            },
            {
              "topic": "lost",
              "sampleQuestion": "How did meeting Jesus change your heart and your wealth?",
              "keywords": [
                "poor",
                "half",
                "money",
                "wealth",
                "cheated",
                "four",
                "repay",
                "lost",
                "salvation",
                "sinners"
              ],
              "answer": "People muttered that Jesus had gone to be the guest of a sinner. Yet His kindness melted my greed! I stood up and told the Lord: 'Look, Lord! Here and now I give half of my possessions to the poor, and if I have cheated anybody out of anything, I will pay back four times the amount!' And Jesus declared, 'Today salvation has come to this house... For the Son of Man came to seek and to save the lost!'",
              "verse": "Luke 19:7–10",
              "lesson": "Jesus' grace doesn't excuse sin—it transforms selfish hearts into joyful, generous givers."
            }
          ]
        },
        {
          "id": "judean-traveler",
          "name": "Traveler on the Jericho Road",
          "aliases": [
            "traveler",
            "pilgrim",
            "samaritan",
            "lawyer"
          ],
          "role": "Pilgrim Recounting Jesus' Parable",
          "description": "A dusty traveler tightening straps on a donkey pack before climbing the steep road WEST toward Bethany and Jerusalem.",
          "greeting": "Watch yourself on the steep canyon road between Jerusalem and Jericho! That is the exact road Jesus used when an expert in the law asked Him, 'And who is my neighbor?'",
          "greetingVerse": "Luke 10:29–30",
          "fallback": "The traveler adjusts his pack: 'Ask me about the Good Samaritan parable or who Jesus says is our neighbor.'",
          "qa": [
            {
              "topic": "neighbor",
              "sampleQuestion": "Who did Jesus say is my neighbor on the Jericho road?",
              "keywords": [
                "neighbor",
                "samaritan",
                "good samaritan",
                "parable",
                "robbers",
                "priest",
                "levite",
                "mercy",
                "eternal life"
              ],
              "answer": "Jesus told of a man beaten by robbers on this road and left half dead. Both a priest and a Levite passed by on the other side, but a Samaritan took pity on him—bandaging his wounds with oil and wine, setting him on his own donkey, and paying for his care at an inn! Jesus asked which of the three proved to be a neighbor—the one who had mercy on him—and told us: 'Go and do likewise!'",
              "verse": "Luke 10:30–37",
              "lesson": "Instead of asking who qualifies as our neighbor, Jesus calls us to BE a merciful neighbor to anyone in need."
            }
          ]
        }
      ]
    },
    {
      "id": "bethany",
      "name": "Bethany — Mount of Olives & Martha's Courtyard",
      "region": "Judea",
      "coords": {
        "x": 2,
        "y": 2
      },
      "description": "Ancient gnarled olive trees shade the peaceful hillside village of Bethany on the eastern slope of the Mount of Olives. Through an open courtyard doorway comes the clatter of serving bowls alongside quiet, attentive conversation—and a lingering scent of costly nard perfume. The canyon road descends EAST to Jericho, while the ridge path crests WEST directly into Jerusalem.",
      "exits": {
        "east": "jericho",
        "west": "jerusalem"
      },
      "story": {
        "title": "Listening at Jesus' Feet & Costly Devotion in Bethany",
        "books": [
          "Luke",
          "Mark"
        ],
        "verses": "Luke 10:38–42; Mark 14:3–9; Mark 11:1–10",
        "paraphrase": "As Jesus and His disciples traveled toward Jerusalem, He came to the village of Bethany where a woman named Martha opened her home to Him. Her sister Mary sat at the Lord's feet listening to what He said, while Martha was distracted by all the preparations to be made. Coming to Him, Martha asked, 'Lord, don't You care that my sister has left me to do the work by myself? Tell her to help me!' The Lord answered tenderly, 'Martha, Martha, you are worried and upset about many things, but few things are needed—or indeed only one. Mary has chosen what is better, and it will not be taken away from her.' In Bethany also, days before Passover, a woman broke an alabaster jar of very expensive pure nard and poured it on Jesus' head. When some scolded her for 'wasting' it, Jesus defended her: 'Leave her alone... She did what she could. She poured perfume on My body beforehand to prepare for My burial. Truly I tell you, wherever the gospel is preached throughout the world, what she has done will also be told, in memory of her.'",
        "keyLesson": "Before busyness and anxious service, the one thing most needed is sitting at Jesus' feet to listen to His word and love Him wholeheartedly.",
        "reflection": {
          "question": "When Martha was worried and distracted by many preparations in Bethany (Luke 10:41–42), what did Jesus say Mary had chosen?",
          "choices": [
            "The easiest chore in the kitchen",
            "What is better—the one thing needed, sitting at the Lord's feet listening to His word",
            "A journey back to Galilee"
          ],
          "correctIndex": 1,
          "explanation": "In Luke 10:39–42, Jesus gently reminded Martha that listening attentively to His word is the 'one thing needed'—the good portion that will never be taken away."
        }
      },
      "items": [
        {
          "id": "alabaster-flask",
          "name": "Broken Alabaster Jar",
          "aliases": [
            "jar",
            "alabaster",
            "perfume",
            "nard",
            "flask"
          ],
          "description": "Translucent white alabaster fragments still fragrant with pure Himalayan nard poured out in loving devotion before Jesus' burial.",
          "portable": false,
          "verse": "Mark 14:3–9"
        },
        {
          "id": "olive-branch",
          "name": "Leafy Mount of Olives Branch",
          "aliases": [
            "branch",
            "olive branch",
            "leaves",
            "palm"
          ],
          "description": "A silvery-green branch cut along the Mount of Olives road where pilgrims spread cloaks and branches shouting, 'Blessed is the King who comes in the name of the Lord!'",
          "portable": true,
          "verse": "Mark 11:8–10; Luke 19:37–38"
        }
      ],
      "characters": [
        {
          "id": "martha-bethany",
          "name": "Martha of Bethany",
          "aliases": [
            "martha",
            "hostess"
          ],
          "role": "Hospitable Hostess",
          "description": "Setting down a tray of figs and flatbread with a peaceful sigh, Martha sits down closer to hear every word of teaching.",
          "greeting": "Welcome to our home in Bethany! I used to think honoring the Lord meant rushing around worried about ten dishes at once—until Jesus spoke my name twice with such kindness and calmed my anxious heart.",
          "greetingVerse": "Luke 10:38, 41",
          "fallback": "Martha smiles warmly: 'Ask me what Jesus taught me when I was worried and distracted by serving.'",
          "qa": [
            {
              "topic": "worry",
              "sampleQuestion": "What did Jesus say when you asked Him to tell Mary to help you?",
              "keywords": [
                "worry",
                "worried",
                "upset",
                "distracted",
                "serving",
                "work",
                "kitchen",
                "many things",
                "one thing",
                "better"
              ],
              "answer": "I burst in asking, 'Lord, don't You care that my sister left me to serve alone?' And He answered so gently: 'Martha, Martha, you are worried and upset about many things, but only one thing is needed. Mary has chosen the good portion, and it will not be taken away from her.' Serving Jesus is good, yet listening to Him comes first!",
              "verse": "Luke 10:40–42",
              "lesson": "Even good work for God can make us anxious and irritable if it replaces quiet communion with Jesus' word."
            }
          ]
        },
        {
          "id": "mary-bethany",
          "name": "Mary of Bethany",
          "aliases": [
            "mary",
            "sister"
          ],
          "role": "Disciple at the Lord's Feet",
          "description": "Seated cross-legged near the courtyard mat, Mary treasures every word Jesus has spoken about His coming hour in Jerusalem.",
          "greeting": "Sit beside us and listen! Every word the Lord speaks brings life—and here in Bethany we have also learned that no gift poured out in love for Jesus is ever wasted.",
          "greetingVerse": "Luke 10:39; Mark 14:6–9",
          "fallback": "Mary gestures toward Jerusalem over the hill: 'Ask me about listening at Jesus' feet, the alabaster perfume, or Jesus riding the colt into Jerusalem.'",
          "qa": [
            {
              "topic": "listening",
              "sampleQuestion": "Why did you sit at Jesus' feet instead of rushing about?",
              "keywords": [
                "feet",
                "listen",
                "listening",
                "word",
                "sit",
                "learn",
                "disciple",
                "chose"
              ],
              "answer": "In our culture, sitting at a rabbi's feet is the place of a devoted disciple—and Jesus welcomed me right there! Meals come and go, but His word is the one treasure that can never be taken away.",
              "verse": "Luke 10:39, 42",
              "lesson": "Jesus welcomed women and men alike as true disciples called first to treasure His word."
            },
            {
              "topic": "perfume",
              "sampleQuestion": "Why did Jesus defend the woman who broke the alabaster jar of perfume?",
              "keywords": [
                "perfume",
                "alabaster",
                "nard",
                "waste",
                "burial",
                "jar",
                "expensive",
                "memory"
              ],
              "answer": "When guests grumbled that the costly nard could have been sold for more than three hundred denarii, Jesus said: 'Leave her alone; why are you bothering her? She has done a beautiful thing to Me... She did what she could, anointing My body beforehand for burial. Wherever the gospel is preached in the whole world, what she has done will be told in memory of her!'",
              "verse": "Mark 14:4–9",
              "lesson": "Wholehearted love that recognizes Jesus' sacrifice is cherished by Him forever."
            },
            {
              "topic": "colt",
              "sampleQuestion": "How did Jesus enter Jerusalem from the Mount of Olives?",
              "keywords": [
                "colt",
                "donkey",
                "jerusalem",
                "hosanna",
                "king",
                "peace",
                "stones",
                "weep"
              ],
              "answer": "From here on the Mount of Olives He rode a humble colt never ridden before, while crowds spread cloaks singing, 'Blessed is the King who comes in the name of the Lord!' When Pharisees demanded He silence them, Jesus answered, 'If they keep quiet, the stones will cry out!'—and He wept over Jerusalem because it did not recognize the day of God's peace.",
              "verse": "Luke 19:35–44; Mark 11:7–10",
              "lesson": "Jesus entered Jerusalem not on a warhorse, but as the humble, weeping King bringing peace through the cross."
            }
          ]
        }
      ]
    },
    {
      "id": "jerusalem",
      "name": "Jerusalem — Temple Courts & Upper Room Steps",
      "region": "Judea",
      "coords": {
        "x": 1,
        "y": 2
      },
      "description": "Massive cream-white stones of Jerusalem's Temple colonnade gleam under the Judean sky. Near the Court of the Women stand brass trumpet-shaped offering chests; across the city lane, stone stairs climb to a quiet Upper Room, while beyond the city walls travelers whisper breathlessly of Golgotha and a garden tomb found empty at dawn! Roads run EAST over the Mount of Olives to Bethany and WEST toward the village of Emmaus.",
      "exits": {
        "east": "bethany",
        "west": "emmaus"
      },
      "story": {
        "title": "Greatest Love, The Widow's Coins, The New Covenant & Empty Tomb",
        "books": [
          "Mark",
          "Luke"
        ],
        "verses": "Mark 12:28–34, 41–44; Luke 21:1–4; Luke 22:14–20; Luke 23:33–46; Mark 16:1–7; Luke 24:1–12",
        "paraphrase": "In Jerusalem's Temple courts, a scribe asked Jesus which commandment is most important of all. Jesus answered: 'Hear, O Israel: The Lord our God, the Lord is one. Love the Lord your God with all your heart and with all your soul and with all your mind and with all your strength,' and second, 'Love your neighbor as yourself.' Sitting opposite the Temple treasury, Jesus watched rich people throw in large sums, until a poor widow came and put in two tiny copper coins worth a fraction of a penny. Calling His disciples, Jesus said she had put in more than all the others—for they gave out of their surplus, while she out of her poverty put in everything she had to live on. That Passover night in an Upper Room, Jesus Himself gave everything: taking bread and the cup, He declared, 'This is My body given for you; do this in remembrance of Me... This cup is the new covenant in My blood, which is poured out for you.' Crucified at the Skull—where He prayed 'Father, forgive them' and promised a repentant criminal Paradise—Jesus gave His life as a ransom for many (Mark 10:45). Yet early on the first day of the week, women bringing spices found the stone rolled away and heard the angels proclaim: 'Why do you look for the living among the dead? He is not here; He has risen!'",
        "keyLesson": "Jesus taught total love for God and neighbor, treasured humble devotion, and poured out His own life on the cross before rising victorious from the grave.",
        "reflection": {
          "question": "When the women arrived at the tomb early on Sunday morning in Jerusalem (Luke 24:5–6; Mark 16:6), what message was announced to them?",
          "choices": [
            "'Wait forty days at the Jordan River'",
            "'Why do you look for the living among the dead? He is not here; He has risen!'",
            "'Rebuild the Temple stones in three years'"
          ],
          "correctIndex": 1,
          "explanation": "In Luke 24:5–6 and Mark 16:6, the messengers at the empty tomb declared the victorious heart of the Gospel: 'Why do you look for the living among the dead? He is not here; He has risen!'"
        }
      },
      "items": [
        {
          "id": "treasury-chest",
          "name": "Temple Treasury Offering Chest",
          "aliases": [
            "chest",
            "treasury",
            "box",
            "coins",
            "mites",
            "copper"
          ],
          "description": "One of the brass offering receptacles in the Temple court where two tiny copper coins (lepta) dropped by a poor widow rang louder in heaven than bags of gold.",
          "portable": false,
          "verse": "Mark 12:41–44; Luke 21:1–4"
        },
        {
          "id": "empty-tomb-scroll",
          "name": "Dawn Witness Note",
          "aliases": [
            "note",
            "witness",
            "tomb",
            "scroll",
            "dawn"
          ],
          "description": "A hastily penned parchment note passed from disciple to disciple across Jerusalem that Sunday morning.",
          "portable": true,
          "readText": "Paraphrase of Luke 24:2–8 & Mark 16:6–7: 'The heavy stone is rolled away! Two figures in gleaming clothes asked us: Why seek the living among the dead? He is not here—He has risen, just as He told you in Galilee that the Son of Man must be delivered over, crucified, and on the third day rise again!'",
          "verse": "Luke 24:2–8; Mark 16:6"
        }
      ],
      "characters": [
        {
          "id": "thoughtful-scribe",
          "name": "The Questioning Scribe",
          "aliases": [
            "scribe",
            "teacher of the law",
            "scholar"
          ],
          "role": "Scholar Near the Temple Colonnade",
          "description": "Unlike his hostile colleagues, this thoughtful scribe lingers by the pillars pondering Jesus' words with sincere respect.",
          "greeting": "Jesus told me I was 'not far from the Kingdom of God'! While others tried to trap Him with riddles, I asked Him honestly which commandment stands first of all—and I also watched Him point out a poor widow at the treasury.",
          "greetingVerse": "Mark 12:28, 34",
          "fallback": "The scribe strokes his beard thoughtfully: 'Ask me about the greatest commandment, the widow's two copper coins, or the Passover Upper Room.'",
          "qa": [
            {
              "topic": "commandment",
              "sampleQuestion": "What did Jesus say is the most important commandment of all?",
              "keywords": [
                "commandment",
                "greatest",
                "important",
                "love",
                "heart",
                "soul",
                "mind",
                "strength",
                "neighbor",
                "law"
              ],
              "answer": "Jesus answered clearly: 'The most important one is this: Hear, O Israel, the Lord our God, the Lord is one. Love the Lord your God with all your heart, with all your soul, with all your mind, and with all your strength. And the second is this: Love your neighbor as yourself. There is no commandment greater than these!' Truly, loving God and neighbor is worth far more than all burnt offerings.",
              "verse": "Mark 12:29–33",
              "lesson": "All true devotion to God centers on loving Him with everything we are and loving our neighbors earnestly."
            },
            {
              "topic": "widow",
              "sampleQuestion": "Why did Jesus praise the poor widow's two tiny coins?",
              "keywords": [
                "widow",
                "coins",
                "two",
                "mites",
                "copper",
                "poor",
                "rich",
                "treasury",
                "gave",
                "offering"
              ],
              "answer": "Rich donors tossed in large amounts so everyone heard the clatter, yet when a poor widow dropped in two tiny copper coins, Jesus told His disciples: 'Truly I tell you, this poor widow has put more into the treasury than all the others! They all gave out of their wealth, but she, out of her poverty, put in everything—all she had to live on.'",
              "verse": "Mark 12:41–44; Luke 21:1–4",
              "lesson": "God measures giving not by the size of the gift, but by the trust and sacrifice of the heart."
            },
            {
              "topic": "covenant",
              "sampleQuestion": "What did Jesus share with His disciples in the Upper Room?",
              "keywords": [
                "upper room",
                "passover",
                "bread",
                "cup",
                "blood",
                "covenant",
                "body",
                "remembrance",
                "ransom"
              ],
              "answer": "His followers recount that at the Passover table, Jesus took bread, gave thanks, broke it, and said, 'This is My body given for you; do this in remembrance of Me.' And taking the cup after supper, He said, 'This cup is the new covenant in My blood, which is poured out for you'—fulfilling His word that the Son of Man came not to be served, but to serve and give His life as a ransom for many!",
              "verse": "Luke 22:19–20; Mark 14:22–24; Mark 10:45",
              "lesson": "At the Last Supper, Jesus revealed the meaning of the cross: His body and blood establish God's forgiving new covenant."
            }
          ]
        },
        {
          "id": "mary-magdalene",
          "name": "Mary Magdalene",
          "aliases": [
            "mary",
            "magdalene",
            "witness",
            "women"
          ],
          "role": "Witness of the Cross & Empty Tomb",
          "description": "Breathless from running back from the garden tomb at sunrise, Mary Magdalene's face shines with astonishment and hope.",
          "greeting": "Listen—the tomb is EMPTY! We stood watching from a distance on Friday when Jesus died praying 'Father, forgive them' and breathing 'Father, into Your hands I commit My spirit.' Today at dawn we carried spices—and the stone was rolled away!",
          "greetingVerse": "Luke 23:34, 46; Luke 24:1–6; Mark 16:1–6",
          "fallback": "Mary Magdalene clasps your arm eagerly: 'Ask me about what happened at the cross, what we found at the tomb at sunrise, or where two disciples just walked WEST!'",
          "qa": [
            {
              "topic": "cross",
              "sampleQuestion": "What happened when Jesus was crucified outside Jerusalem?",
              "keywords": [
                "cross",
                "crucified",
                "forgive",
                "thief",
                "criminal",
                "paradise",
                "curtain",
                "centurion",
                "died"
              ],
              "answer": "Even on the cross, Jesus prayed for those crucifying Him: 'Father, forgive them, for they do not know what they are doing!' When one criminal beside Him pleaded, 'Jesus, remember me when You come into Your kingdom,' Jesus promised, 'Truly I tell you, today you will be with Me in paradise!' Darkness covered the land, the Temple curtain tore in two, and when the Roman centurion saw how He died, he praised God saying, 'Surely this man was the Son of God—a righteous man!'",
              "verse": "Luke 23:34, 42–47; Mark 15:38–39",
              "lesson": "At the cross, Jesus offered forgiveness to the very end, opened access to God as the Temple curtain tore, and won the confession of a Roman soldier."
            },
            {
              "topic": "risen",
              "sampleQuestion": "What did you see and hear at the tomb this morning?",
              "keywords": [
                "tomb",
                "empty",
                "risen",
                "alive",
                "stone",
                "angel",
                "angels",
                "morning",
                "spices",
                "resurrection"
              ],
              "answer": "We wondered on the way, 'Who will roll the heavy stone away from the entrance?' Yet when we looked up, the stone was already rolled back! Entering the tomb, we heard the announcement: 'Do not be alarmed! Why do you look for the living among the dead? He is not here; He has risen! Remember how He told you while still in Galilee!' And two friends just headed WEST along the road to Emmaus talking about all these things!",
              "verse": "Mark 16:3–6; Luke 24:2–9",
              "lesson": "The resurrection proves every word Jesus spoke is true—death could not hold the Living One."
            }
          ]
        }
      ]
    },
    {
      "id": "emmaus",
      "name": "Road to Emmaus — Sunset Village Inn",
      "region": "Judea",
      "coords": {
        "x": 0,
        "y": 2
      },
      "description": "Seven miles west of Jerusalem, warm amber twilight settles over a modest stone inn in the village of Emmaus. On a wooden table sits a freshly broken loaf of bread beside glowing oil lamps. The road leads EAST back up to Jerusalem so witnesses can carry the good news.",
      "exits": {
        "east": "jerusalem"
      },
      "story": {
        "title": "Burning Hearts on the Road to Emmaus",
        "books": [
          "Luke",
          "Mark"
        ],
        "verses": "Luke 24:13–35; Mark 16:12–13",
        "paraphrase": "That very day two followers—one named Cleopas—were walking to a village called Emmaus, about seven miles from Jerusalem, talking earnestly about everything that had happened. Jesus Himself came up and walked along with them, though their eyes were kept from recognizing Him. Seeing them stand still with downcast faces, He asked what they were discussing. Cleopas explained how Jesus of Nazareth—a prophet powerful in word and deed—had been crucified, though they had hoped He was the one to redeem Israel, and now women had amazed them with reports of an empty tomb! Jesus said to them, 'How foolish you are, and how slow to believe all that the prophets have spoken! Did not the Messiah have to suffer these things and then enter His glory?' And beginning with Moses and all the Prophets, He explained to them what was said in all the Scriptures concerning Himself. As evening neared at Emmaus, they urged Him, 'Stay with us.' When He was at the table with them, He took bread, gave thanks, broke it, and began to give it to them. Instantly their eyes were opened and they recognized Him! Though He vanished from their sight, they exclaimed, 'Were not our hearts burning within us while He talked with us on the road and opened the Scriptures to us?' At once they rushed back to Jerusalem announcing: 'It is true! The Lord has risen!'",
        "keyLesson": "All the Scriptures point to Jesus—who suffered before entering glory—and He opens our eyes and sets our hearts ablaze as we walk with Him.",
        "reflection": {
          "question": "On the road to Emmaus and at the evening table (Luke 24:27–32), what two moments opened the disciples' hearts and eyes to recognize the risen Jesus?",
          "choices": [
            "Seeing a royal crown and hearing Roman trumpets",
            "Hearing Him explain all the Scriptures concerning Himself, and watching Him take, bless, break, and give the bread",
            "Finding a map back to Capernaum"
          ],
          "correctIndex": 1,
          "explanation": "In Luke 24:27–32, their hearts burned within them as Jesus opened Moses and all the Prophets concerning Himself, and their eyes were opened when He broke the bread with them."
        }
      },
      "items": [
        {
          "id": "broken-bread-emmaus",
          "name": "Warm Broken Loaf on the Table",
          "aliases": [
            "bread",
            "loaf",
            "broken loaf",
            "table"
          ],
          "description": "A still-warm rustic loaf broken in two upon the Emmaus inn table—the exact moment Cleopas and his friend recognized the risen Lord!",
          "portable": false,
          "verse": "Luke 24:30–31, 35"
        },
        {
          "id": "scripture-promise-scroll",
          "name": "Emmaus Study Scroll",
          "aliases": [
            "scroll",
            "study scroll",
            "prophets",
            "moses"
          ],
          "description": "A traveler's parchment summarizing how Moses, the Psalms, and the Prophets all point to the suffering and risen Messiah.",
          "portable": true,
          "readText": "Paraphrase of Luke 24:26–27, 44–47: 'Everything written about Me in the Law of Moses, the Prophets, and the Psalms must be fulfilled: the Messiah would suffer and rise from the dead on the third day, and repentance for the forgiveness of sins will be preached in His name to all nations!'",
          "verse": "Luke 24:27, 44–47"
        }
      ],
      "characters": [
        {
          "id": "cleopas",
          "name": "Cleopas",
          "aliases": [
            "cleopas",
            "disciple",
            "traveler",
            "friend"
          ],
          "role": "Disciple with a Burning Heart",
          "description": "Lacing his sandals tight to hurry back to Jerusalem even after nightfall, Cleopas points excitedly to the broken bread on the table.",
          "greeting": "He is ALIVE! An hour ago we walked into Emmaus weighed down with grief—and it was the risen Jesus Himself walking right beside us the entire seven miles!",
          "greetingVerse": "Luke 24:15–18, 34",
          "fallback": "Cleopas beams with joy: 'Ask me why we were downcast on the road, how Jesus explained the Scriptures, or how our eyes were opened at supper!'",
          "qa": [
            {
              "topic": "sadness",
              "sampleQuestion": "Why were you so sad walking along the road from Jerusalem?",
              "keywords": [
                "sad",
                "downcast",
                "grief",
                "hoped",
                "redeem",
                "crucified",
                "road",
                "stranger"
              ],
              "answer": "We stood still, our faces downcast, because our leaders handed Jesus over to be crucified—and we had hoped He was the one going to redeem Israel! We thought the cross meant our hope had failed, not realizing the cross WAS God's plan to redeem us!",
              "verse": "Luke 24:17–21",
              "lesson": "When we misunderstand God's plan, even His greatest victory can momentarily look like defeat until He opens His Word to us."
            },
            {
              "topic": "scriptures",
              "sampleQuestion": "What did Jesus explain to you from the Bible on the road?",
              "keywords": [
                "scriptures",
                "bible",
                "moses",
                "prophets",
                "suffer",
                "glory",
                "burning",
                "heart",
                "hearts",
                "explained"
              ],
              "answer": "He asked us, 'Did not the Messiah have to suffer these things and then enter His glory?' Then, beginning with Moses and all the Prophets, He explained to us what was written in all the Scriptures concerning Himself! Looking back, were not our hearts burning within us while He talked with us on the road and opened the Scriptures to us?",
              "verse": "Luke 24:25–27, 32",
              "lesson": "Jesus is the central thread of the entire Bible; reading Scripture with Him sets cold, discouraged hearts on fire."
            },
            {
              "topic": "bread",
              "sampleQuestion": "When did you finally recognize that the Stranger was Jesus?",
              "keywords": [
                "bread",
                "broke",
                "recognize",
                "eyes",
                "opened",
                "stay",
                "table",
                "supper",
                "known"
              ],
              "answer": "As evening fell we urged Him, 'Stay with us, for it is nearly evening.' When He reclined at the table with us, He took the bread, gave thanks, broke it, and began handing it to us—just as He always did! At once our eyes were opened and we recognized Him! Now we are heading straight back to tell everyone: 'The Lord has truly risen!'",
              "verse": "Luke 24:29–35",
              "lesson": "Inviting Jesus to abide with us opens our eyes to His living presence and sends us out with joyful good news."
            }
          ]
        }
      ]
    }
  ]
};
window.SAMPLE_MINI_WORLD_DATA = {
  "worldId": "galilee-shores-mini-v1",
  "title": "Shores of Faith — Galilee Mini-World",
  "subtitle": "An Example Custom Upload World from Mark 4–5 & Luke 8",
  "introText": "Welcome to this compact 3-location custom world from Mark 4–5 and Luke 8! Sail and walk around the Sea of Galilee to hear the Parable of the Sower, meet the restored man of the Gerasenes, and witness Jairus's household restored to life.",
  "startLocation": "sower-cove",
  "locations": [
    {
      "id": "sower-cove",
      "name": "Cove of the Sower — Pebbled Beach",
      "region": "Galilee",
      "coords": {
        "x": 0,
        "y": 0
      },
      "description": "Gentle ripples lap against a curved Galilean cove that forms a natural amphitheater. Jesus sits in a wooden boat just offshore while farmers and townspeople listen from the terraced hillside. Paths lead EAST across the lake to the Gerasene cliffs and SOUTH along the shore to Jairus's home.",
      "exits": {
        "east": "gerasene-cliffs",
        "south": "jairus-courtyard"
      },
      "story": {
        "title": "The Parable of the Sower and the Four Soils",
        "books": [
          "Mark",
          "Luke"
        ],
        "verses": "Mark 4:1–20; Luke 8:4–15",
        "paraphrase": "Again Jesus began to teach beside the lake, getting into a boat while a large crowd gathered on shore. He taught them by parables: 'Listen! A farmer went out to sow his seed.' Some fell along the hard path and birds ate it; some fell on rocky places with shallow soil, springing up quickly but withering when the sun came up because it had no root; other seed fell among thorns, which grew up and choked it; still other seed fell on good soil, growing and producing a crop—thirty, sixty, or a hundred times what was sown! Privately He explained to His disciples that the seed is the word of God, and the good soil stands for those with a noble and good heart, who hear the word, retain it, and by persevering produce a harvest.",
        "keyLesson": "The seed is God's Word; our hearts are called to receive it deeply, guard against distractions, and bear lasting fruit through perseverance.",
        "reflection": {
          "question": "In Jesus' explanation of the Parable of the Sower (Luke 8:11, 15; Mark 4:14, 20), what does the seed represent?",
          "choices": [
            "Silver coins for the harvest tax",
            "The word of God",
            "Rain clouds over Mount Hermon"
          ],
          "correctIndex": 1,
          "explanation": "Luke 8:11 states plainly: 'This is the meaning of the parable: The seed is the word of God,' bearing fruit in hearts that hear, hold fast, and persevere."
        }
      },
      "items": [
        {
          "id": "seed-pouch",
          "name": "Canvas Pouch of Wheat Seed",
          "aliases": [
            "pouch",
            "seed",
            "seeds",
            "wheat"
          ],
          "description": "A farmer's woven pouch holding golden kernels of Galilean wheat ready for sowing.",
          "portable": true,
          "verse": "Luke 8:5, 11"
        }
      ],
      "characters": [
        {
          "id": "jesus-sower",
          "name": "Jesus",
          "aliases": [
            "jesus",
            "teacher",
            "rabbi",
            "lord"
          ],
          "role": "Teacher by the Sea",
          "description": "Seated at the bow of the boat so His voice carries clearly over the water, Jesus invites everyone with ears to truly listen.",
          "greeting": "Whoever has ears to hear, let them hear! Notice not only that you listen today, but how carefully your heart receives the word of God.",
          "greetingVerse": "Mark 4:9; Luke 8:18",
          "fallback": "Jesus nods toward the hillside fields: 'Ask Me about the seed, the thorny soil, or what makes a heart good soil.'",
          "qa": [
            {
              "topic": "seed",
              "sampleQuestion": "What do the seed and the four soils mean?",
              "keywords": [
                "seed",
                "soil",
                "soils",
                "sower",
                "parable",
                "meaning",
                "path",
                "rocky"
              ],
              "answer": "The farmer sows the word of God! Along the hard path, the enemy snatches the word away before people believe; on shallow rock, people receive it with joy for a while, but having no root they fall away in times of testing.",
              "verse": "Mark 4:14–17; Luke 8:11–13",
              "lesson": "Hearing God's Word casually isn't enough—faith needs deep roots to endure testing."
            },
            {
              "topic": "good soil",
              "sampleQuestion": "What chokes the thorny soil, and how do we become good soil?",
              "keywords": [
                "thorns",
                "thorny",
                "worries",
                "riches",
                "good",
                "fruit",
                "crop",
                "hundred",
                "heart"
              ],
              "answer": "Seed among thorns pictures those who hear, but life's worries, the deceitfulness of wealth, and desires for other things crowd in and choke the word so nothing matures. Good soil is a sincere and steadfast heart that hears God's word, holds onto it tightly, and produces thirty, sixty, even a hundredfold!",
              "verse": "Mark 4:18–20; Luke 8:14–15",
              "lesson": "Guarding against worry and greed lets God's Word bear a rich harvest in our lives."
            }
          ]
        }
      ]
    },
    {
      "id": "gerasene-cliffs",
      "name": "Gerasene Shore — Steep Hillside Above the Sea",
      "region": "Decapolis",
      "coords": {
        "x": 1,
        "y": 0
      },
      "description": "Across the eastern shore of the lake rise rugged limestone cliffs dotted with ancient rock-cut caves. Seated calmly near the water's edge—fully dressed and smiling in his right mind—is a man whom no iron chains could once restrain! Boats wait WEST to cross back to the Cove of the Sower.",
      "exits": {
        "west": "sower-cove"
      },
      "story": {
        "title": "Restored to Peace in the Country of the Gerasenes",
        "books": [
          "Mark",
          "Luke"
        ],
        "verses": "Mark 5:1–20; Luke 8:26–39",
        "paraphrase": "When Jesus stepped ashore in the region of the Gerasenes opposite Galilee, a man tormented by an army of impure spirits ('Legion') met Him from the tombs—a man so broken that no chains could bind him. Yet Jesus commanded the unclean spirits to leave him, freeing him completely! When townspeople came out, they found the man sitting at Jesus' feet, dressed and in his right mind. Out of fear the locals asked Jesus to leave, while the healed man begged to go with Him in the boat. Instead, Jesus commissioned him: 'Go home to your own people and tell them how much the Lord has done for you, and how He has had mercy on you.' So the man went throughout the Ten Cities (Decapolis) proclaiming how much Jesus had done for him, and all the people were amazed!",
        "keyLesson": "No brokenness is beyond Jesus' liberating power, and our own story of His mercy is meant to be shared at home.",
        "reflection": {
          "question": "When the healed man of the Gerasenes begged to get into the boat with Jesus (Mark 5:18–19; Luke 8:38–39), what did Jesus tell him to do instead?",
          "choices": [
            "Stay silent in the hills",
            "Return home to his own people and tell how much the Lord had done for him and shown him mercy",
            "Build a stone monument on the cliff"
          ],
          "correctIndex": 1,
          "explanation": "In Mark 5:19 and Luke 8:39, Jesus made him the very first missionary to the Decapolis: 'Go home to your own people and tell them how much the Lord has done for you, and how He has had mercy on you.'"
        }
      },
      "items": [
        {
          "id": "broken-chain",
          "name": "Shattered Iron Chain Link",
          "aliases": [
            "chain",
            "iron",
            "shackle",
            "link"
          ],
          "description": "A rusted iron link lying forgotten in the grass—human chains could only restrain, never heal, until Jesus spoke freedom.",
          "portable": false,
          "verse": "Mark 5:3–4; Luke 8:29"
        }
      ],
      "characters": [
        {
          "id": "restored-gerasene",
          "name": "The Restored Man of Decapolis",
          "aliases": [
            "man",
            "gerasene",
            "restored",
            "witness"
          ],
          "role": "First Witness to the Ten Cities",
          "description": "Clothed in a clean linen tunic, his eyes clear and peaceful, eager to tell every passerby what God has done.",
          "greeting": "Look at me—dressed, peaceful, and in my right mind! Yesterday everyone fled from these cliffs in terror; today Jesus has given me back my life and my family!",
          "greetingVerse": "Mark 5:15; Luke 8:35",
          "fallback": "He beams warmly: 'Ask me how Jesus freed me or why I am heading into the Ten Cities instead of sailing away.'",
          "qa": [
            {
              "topic": "freedom",
              "sampleQuestion": "How did Jesus set you free when no one else could?",
              "keywords": [
                "free",
                "freedom",
                "chains",
                "legion",
                "tombs",
                "healed",
                "peace",
                "mind"
              ],
              "answer": "Night and day I cried out among the tombs, and iron chains couldn't tame my torment. Yet the moment Jesus stepped onto this shore, one word of His authority broke every darkness over me and left me sitting peacefully at His feet!",
              "verse": "Mark 5:5–8, 15; Luke 8:27–35",
              "lesson": "Where human strength fails completely, Jesus brings total peace and restoration."
            },
            {
              "topic": "home",
              "sampleQuestion": "Why didn't you get into the boat to leave with Jesus?",
              "keywords": [
                "boat",
                "go",
                "home",
                "family",
                "decapolis",
                "tell",
                "mercy",
                "lord"
              ],
              "answer": "I begged to go with Him! But Jesus did not let me—instead He gave me a mission: 'Return home and tell how much God has done for you, and how the Lord had mercy on you.' So I am going through all the Ten Cities telling everyone what Jesus has done!",
              "verse": "Mark 5:18–20; Luke 8:38–39",
              "lesson": "Notice how Luke 8:39 connects 'how much God has done' with 'how much Jesus has done'—and sends us to share His mercy right where we live."
            }
          ]
        }
      ]
    },
    {
      "id": "jairus-courtyard",
      "name": "House of Jairus — Quiet Inner Room",
      "region": "Galilee",
      "coords": {
        "x": 0,
        "y": 1
      },
      "description": "Outside a synagogue leader's stone house, mourners who had been wailing moments ago stand speechless as happy laughter drifts from inside, where a twelve-year-old girl is eating supper with her parents! The shore path runs NORTH back to the Cove of the Sower.",
      "exits": {
        "north": "sower-cove"
      },
      "story": {
        "title": "A Daughter Raised & A Woman Healed by Faith",
        "books": [
          "Mark",
          "Luke"
        ],
        "verses": "Mark 5:21–43; Luke 8:40–56",
        "paraphrase": "Synagogue leader Jairus fell at Jesus' feet pleading for his twelve-year-old only daughter, who was dying. On the way through the pressing crowd, a woman who had suffered from bleeding for twelve years reached out in quiet faith and touched the edge of Jesus' cloak—and immediately her bleeding stopped! Knowing power had gone out from Him, Jesus paused to call her forward tenderly: 'Daughter, your faith has healed you. Go in peace!' Just then word came from Jairus's house: 'Your daughter is dead; don't bother the teacher anymore.' Ignoring that despair, Jesus told Jairus: 'Don't be afraid; just believe!' Inside the room with Peter, James, John, and the child's parents, Jesus took the girl by the hand and said, 'Talitha koum!'—'Little girl, I say to you, get up!' Immediately her spirit returned, she stood up and walked around, and Jesus thoughtfully told them to give her something to eat!",
        "keyLesson": "Jesus never rushes past quiet faith in a crowd, and even when human hope declares 'too late,' He says: 'Don't be afraid; just believe.'",
        "reflection": {
          "question": "When messengers told Jairus his daughter had died while Jesus paused for the healed woman (Mark 5:36; Luke 8:50), what did Jesus say to Jairus?",
          "choices": [
            "'We should have walked faster through the market'",
            "'Don't be afraid; just believe, and she will be healed'",
            "'Wait until next Sabbath at the synagogue'"
          ],
          "correctIndex": 1,
          "explanation": "In Mark 5:36 and Luke 8:50, right at the moment of worst news, Jesus anchored Jairus's heart with: 'Don't be afraid; just believe.'"
        }
      },
      "items": [
        {
          "id": "honeycomb-plate",
          "name": "Plate of Bread and Honeycomb",
          "aliases": [
            "plate",
            "food",
            "bread",
            "supper"
          ],
          "description": "A simple meal brought quickly at Jesus' thoughtful instruction so Jairus's newly awakened daughter could eat and regain strength.",
          "portable": false,
          "verse": "Mark 5:43; Luke 8:55"
        }
      ],
      "characters": [
        {
          "id": "jairus",
          "name": "Jairus",
          "aliases": [
            "jairus",
            "father",
            "ruler",
            "leader"
          ],
          "role": "Grateful Father & Synagogue Leader",
          "description": "Still wiping tears of relief from his eyes, Jairus watches his twelve-year-old daughter smile across the courtyard.",
          "greeting": "Don't ever think a delay means Jesus has forgotten you! When messengers told me my little girl had died on the way, Jesus looked straight at me and said, 'Don't be afraid; just believe!'",
          "greetingVerse": "Mark 5:35–36; Luke 8:49–50",
          "fallback": "Jairus smiles gratefully: 'Ask me about the woman in the crowd on the road or what Jesus said when He took my daughter's hand.'",
          "qa": [
            {
              "topic": "daughter",
              "sampleQuestion": "What happened when Jesus entered your daughter's room?",
              "keywords": [
                "daughter",
                "girl",
                "talitha",
                "hand",
                "dead",
                "sleep",
                "asleep",
                "eat",
                "get up"
              ],
              "answer": "When mourners laughed at Jesus for saying she was not gone forever but asleep, He brought only my wife, me, and three disciples inside. Taking my little girl tenderly by the hand, He said, 'Talitha koum!'—'Little girl, I say to you, get up!' Instantly she stood up and walked, and He kindly reminded us to give her something to eat!",
              "verse": "Mark 5:39–43; Luke 8:52–55",
              "lesson": "To Jesus, death is no harder to wake someone from than an afternoon nap—and He cares even about a hungry child's supper."
            },
            {
              "topic": "cloak",
              "sampleQuestion": "Why did Jesus stop on the road for the woman who touched His cloak?",
              "keywords": [
                "woman",
                "cloak",
                "hem",
                "fringe",
                "twelve",
                "bleeding",
                "daughter",
                "peace",
                "crowd"
              ],
              "answer": "For twelve years—my daughter's whole lifetime!—that poor woman had suffered and spent all she had. Everyone bumped Jesus, yet hers was the touch of faith! He stopped not to scold her, but so she wouldn't sneak away feeling ashamed—calling her 'Daughter' in front of everyone and sending her home whole and in peace!",
              "verse": "Mark 5:25–34; Luke 8:43–48",
              "lesson": "Jesus turns trembling, hidden faith into public assurance, calling an outcast sufferer 'Daughter' and giving her peace."
            }
          ]
        }
      ]
    }
  ]
};
