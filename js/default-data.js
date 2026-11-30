// Auto-synced with schema/world-schema.json and data/*.json so index.html works both over HTTP and file://
window.WORLD_SCHEMA = {
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://simlife.local/schemas/bible-zork-world.schema.json",
  "title": "Roads of Galilee & Judea - World Data Schema",
  "description": "A simple, human-readable schema for a Zork-style Biblical text adventure. Each location represents a Biblical setting from Mark and Luke with exits, objects, eyewitnesses/Jesus, and verse-paraphrased Q&A.",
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
      "description": "Short subtitle describing the Biblical books or theme."
    },
    "introText": {
      "type": "string",
      "description": "Opening text displayed when starting a new journey."
    },
    "startLocation": {
      "type": "string",
      "description": "The 'id' of the starting location."
    },
    "locations": {
      "type": "array",
      "minItems": 1,
      "description": "List of cities and settings the player can travel through.",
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
            "type": "string",
            "description": "Unique slug ID for the location (e.g., 'nazareth', 'capernaum')."
          },
          "name": {
            "type": "string",
            "description": "Display name of the city or setting."
          },
          "region": {
            "type": "string",
            "description": "Biblical region (e.g., 'Galilee', 'Jordan Valley', 'Judea')."
          },
          "coords": {
            "type": "object",
            "description": "Optional 2D grid coordinates (0-based x, y) for rendering the travel map.",
            "required": [
              "x",
              "y"
            ],
            "properties": {
              "x": {
                "type": "integer"
              },
              "y": {
                "type": "integer"
              }
            }
          },
          "description": {
            "type": "string",
            "description": "Zork-style room description when entering or typing 'look'."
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
            "description": "The Bible story from Mark and/or Luke anchored at this setting.",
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
                "type": "string",
                "description": "Scripture citation(s), e.g., 'Mark 4:35-41; Luke 8:22-25'."
              },
              "paraphrase": {
                "type": "string",
                "description": "Faithful narrative paraphrase of the Biblical passage for reading and study."
              },
              "keyLesson": {
                "type": "string",
                "description": "Core takeaway saved to the player's Scripture Journal."
              },
              "reflection": {
                "type": "object",
                "description": "Optional comprehension question to reinforce learning.",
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
            "description": "Objects in the scene that players can examine, read, or carry.",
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
                  "type": "string",
                  "description": "Optional text shown when typing 'read <item>'."
                },
                "verse": {
                  "type": "string",
                  "description": "Optional verse reference connected to this object."
                }
              }
            }
          },
          "characters": {
            "type": "array",
            "description": "People in the scene (Jesus, disciples, townspeople) who respond to questions with Scripture paraphrases.",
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
                  "type": "string",
                  "description": "Initial dialogue when greeted ('talk to <character>')."
                },
                "greetingVerse": {
                  "type": "string"
                },
                "fallback": {
                  "type": "string",
                  "description": "Response when asked an unrecognized topic, guiding the player to available topics."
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
                        "type": "string",
                        "description": "Spoken answer based on a faithful paraphrase of verses in the story."
                      },
                      "verse": {
                        "type": "string",
                        "description": "Bible verse reference for the paraphrased answer."
                      },
                      "lesson": {
                        "type": "string",
                        "description": "Optional note recorded in the player's Scripture Journal."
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
