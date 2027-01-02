// Curated sermon records. Dates are service dates, not replay upload dates.
// Only add a record after confirming the sermon metadata and outline from the recording.
export interface SermonPoint {
  heading: string;
  scripture: string;
  explanation: string;
  startSeconds: number;
}
export interface ArchivedSermon {
  slug: string;
  videoId: string;
  title: string;
  speaker: string;
  speakerRole: string;
  scripture: string;
  scriptureBook: string;
  scriptureQuote?: string;
  date: string;
  videoPublishedDate?: string;
  duration?: string;
  sermonStart: number;
  description: string;
  points: SermonPoint[];
  topics: string[];
}

export const sermonArchive: ArchivedSermon[] = [
  {
    slug: "how-to-have-a-happy-new-year-december-27-2026",
    videoId: "qXoFWFHZmYA",
    title: "How to Have a Happy New Year",
    speaker: "Dr. Gary Jackson",
    speakerRole: "Pastor Emeritus",
    scripture: "Psalm 118:24",
    scriptureBook: "Psalms",
    scriptureQuote: "This is the day which the LORD hath made; we will rejoice and be glad in it.",
    date: "2026-12-27",
    videoPublishedDate: "2026-12-28",
    duration: "PT1H20M59S",
    sermonStart: 1889,
    description: "What does the Bible teach about having a happy new year? Preaching from Psalm 118:24, Pastor Emeritus Dr. Gary Jackson explains why a joyful year begins today, depends on trusting the Lord, and grows through choosing to rejoice and be glad. He closes with an invitation to trust Christ as Savior and make a daily commitment to the Lord.",
    points: [
      {
        heading: "A happy new year is dependent upon a day.",
        scripture: "Psalm 118:24; Proverbs 27:1",
        explanation: "Begin today instead of waiting for January 1 or tomorrow. Since another day is not promised, make the most of the day God has given you.",
        startSeconds: 2153,
      },
      {
        heading: "A happy new year is dependent upon the Lord.",
        scripture: "Psalm 118:24; Ephesians 5:17",
        explanation: "God is in control and knows what lies ahead. Find His will for your life, trust Him, and do not quit when circumstances are difficult.",
        startSeconds: 3185,
      },
      {
        heading: "A happy new year is dependent upon rejoicing and gladness.",
        scripture: "Psalm 118:24; Proverbs 23:7",
        explanation: "Choose to thank God for each day and rejoice in it rather than beginning the morning worried about what may happen.",
        startSeconds: 4042,
      },
    ],
    topics: ["New Year", "Joy", "Trusting God", "God’s will", "Christian living"],
  },
  {
    "slug": "merry-christmas-everybody-december-24-2026",
    "videoId": "s_r6TqFAbX4",
    "title": "Merry Christmas Everybody",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Pastor Emeritus",
    "scripture": "Luke 2:8–11",
    "scriptureBook": "Luke",
    "date": "2026-12-24",
    "videoPublishedDate": "2026-12-25",
    "duration": "PT1H2M50S",
    "sermonStart": 2001,
    "scriptureQuote": "For unto you is born this day in the city of David a Saviour, which is Christ the Lord.",
    "description": "Why is Christmas good news for everyone? In this Christmas Eve message, Dr. Gary Jackson looks at the angels’ announcement to the shepherds and explains three reasons for rejoicing: the birth of the Savior, the fulfillment of Old Testament prophecy, and the gospel offered to all people.",
    "points": [
      {
        "heading": "Because the Savior was born.",
        "scripture": "Luke 2:11",
        "explanation": "God knew our greatest need was a Savior. He gave us Jesus Christ, the greatest Christmas gift.",
        "startSeconds": 2428
      },
      {
        "heading": "Because the prophecies of the Old Testament were fulfilled.",
        "scripture": "Luke 2:11; Psalm 2:7, 12; Genesis 3:15",
        "explanation": "Jesus is the promised Christ, the Anointed One. His birth fulfills God’s promises rather than being an isolated event.",
        "startSeconds": 2749
      },
      {
        "heading": "Because the good news was for everyone.",
        "scripture": "Luke 2:10, 17; John 3:16",
        "explanation": "The shepherds shared the news of Christ’s birth. That message reaches every generation, and the gift of eternal life is offered to all who trust Christ.",
        "startSeconds": 3198
      }
    ],
    "topics": [
      "Christmas",
      "Jesus Christ",
      "Salvation",
      "Gospel",
      "Prophecy"
    ]
  },
  {
    "slug": "what-to-do-when-you-feel-unloved-december-20-2026",
    "videoId": "I5z4qJRnR3E",
    "title": "What to Do When You Feel Unloved",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "1 John 4:14",
    "scriptureBook": "1 John",
    "date": "2026-12-20",
    "videoPublishedDate": "2026-12-21",
    "duration": "PT1H25M16S",
    "sermonStart": 2436,
    "scriptureQuote": "And we have seen and do testify that the Father sent the Son to be the Saviour of the world.",
    "description": "In the Father’s Side of Christmas series, Pastor Anthony Aiken addresses the loneliness and sense of being unloved that can accompany the holidays. From 1 John 4:14, he points to God's love as Father, the sacrifice of Christ, and the opportunity to share that love with a world in need.",
    "points": [
      {
        "heading": "Remember the love of the Father.",
        "scripture": "1 John 4:14; Psalm 27:10; Matthew 7:11",
        "explanation": "Our earthly relationships may disappoint us, but the Heavenly Father is perfect in His love and care. He knows our greatest need and has provided the gift of salvation.",
        "startSeconds": 2807
      },
      {
        "heading": "Remember the sacrifice of the Son.",
        "scripture": "1 John 4:10, 14; Romans 5:6–8",
        "explanation": "Christ came to save sinners, laying down His life for those who did not deserve it. His sacrifice demonstrates the depth of God's love.",
        "startSeconds": 3653
      },
      {
        "heading": "Remember the need of the world.",
        "scripture": "1 John 4:11, 14; Luke 2:10",
        "explanation": "The Christmas message is for all people. When we remember how deeply God loves us, we can turn our attention outward and share His love with others.",
        "startSeconds": 4095
      }
    ],
    "topics": [
      "Christmas",
      "Father’s Side of Christmas",
      "Loneliness",
      "God’s love",
      "Salvation",
      "Serving others"
    ]
  },
  {
    "slug": "o-little-town-of-bethlehem-december-16-2026",
    "videoId": "nOzpZfn1Mqg",
    "title": "O Little Town of Bethlehem",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "Luke 2:11–17",
    "scriptureBook": "Luke",
    "date": "2026-12-16",
    "videoPublishedDate": "2026-12-17",
    "duration": "PT1H9M23S",
    "sermonStart": 1824,
    "scriptureQuote": "For unto you is born this day in the city of David a Saviour, which is Christ the Lord.",
    "description": "Why did God choose Bethlehem as the birthplace of Jesus? Pastor Anthony Aiken explores the biblical history of this little town, tracing how its smallness, sorrow, and story of redemption communicate the hope of Christmas.",
    "points": [
      {
        "heading": "Bethlehem was a place of smallness.",
        "scripture": "Micah 5:2; 1 Corinthians 1:27",
        "explanation": "God chose an unexpected, little town to bring forth the Ruler of Israel. Its smallness reminds us that God delights in accomplishing great things through the humble.",
        "startSeconds": 2010
      },
      {
        "heading": "Bethlehem was a place of sorrow.",
        "scripture": "Luke 2:10–11; Genesis 35:16–20; Jeremiah 31:15–17",
        "explanation": "Bethlehem’s biblical history includes grief and loss. Yet God chose that place to announce the good news of Christ's birth, showing that joy can come on the other side of sorrow.",
        "startSeconds": 2540
      },
      {
        "heading": "Bethlehem was a place of salvation.",
        "scripture": "Ruth 1:19–20; 1 John 2:2; Romans 1:16",
        "explanation": "Ruth’s return to Bethlehem and redemption through Boaz illustrate how Christ redeems sinners and brings them into His family. Jesus paid the price of our salvation.",
        "startSeconds": 3283
      }
    ],
    "topics": [
      "Christmas",
      "Bethlehem",
      "Humility",
      "Sorrow",
      "Redemption",
      "Salvation"
    ]
  },
  {
    "slug": "what-to-do-when-youre-worried-december-13-2026",
    "videoId": "s9JtL_7KcqM",
    "title": "What to Do When You’re Worried",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "Matthew 1:18–25",
    "scriptureBook": "Matthew",
    "date": "2026-12-13",
    "duration": "PT1H21M31S",
    "sermonStart": 2118,
    "description": "In the Father’s Side of Christmas series, Pastor Anthony Aiken draws three practical lessons from Joseph’s response to an unexpected situation. Rather than letting assumptions and fear take control, bring your concerns to God, face what is true, and obey what God has revealed.",
    "points": [
      {
        "heading": "Ask God.",
        "scripture": "Matthew 1:20–23; Philippians 4:6–7; James 1:5",
        "explanation": "When uncertainty weighs on your mind, turn to the Lord in prayer. Ask for His wisdom, seek His will, and trust Him to give peace instead of relying entirely on your own understanding.",
        "startSeconds": 2480
      },
      {
        "heading": "Accept reality.",
        "scripture": "Matthew 1:19–20; Romans 8:28",
        "explanation": "Joseph was deliberating over assumptions until God revealed the truth. Distinguish what you actually know from what you fear might happen, and trust God even when the facts are difficult.",
        "startSeconds": 3161
      },
      {
        "heading": "Act on truth.",
        "scripture": "Matthew 1:24–25; Matthew 2:13–15",
        "explanation": "Joseph obeyed the instruction God gave him, taking the next step rather than remaining paralyzed by worry. Respond faithfully to the truth you have received.",
        "startSeconds": 3596
      }
    ],
    "topics": [
      "Christmas",
      "Father’s Side of Christmas",
      "Joseph",
      "Worry",
      "Prayer",
      "Trusting God",
      "Obedience"
    ]
  },
  {
    "slug": "look-up-its-christmas-december-9-2026",
    "videoId": "WNbP6i_kApA",
    "title": "Look Up! It’s Christmas",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "Matthew 2:1–12; Luke 2:8–14; Matthew 27:45–46; Acts 1:9–11",
    "scriptureBook": "Matthew",
    "date": "2026-12-09",
    "duration": "PT1H7M14S",
    "sermonStart": 1341,
    "description": "The skies were not silent at Christmas. Pastor Anthony Aiken traces four biblical messages connected with the sky: the star, the angels, the darkness at Christ’s crucifixion, and His ascension. The message calls believers to keep attentive, humble hearts and to watch for the Lord’s return.",
    "points": [
      {
        "heading": "The message from a star.",
        "scripture": "Matthew 2:1–12; Psalm 19:1–3",
        "explanation": "The wise men noticed the sign and sought the King, while others who knew the Scriptures failed to respond. Keep your heart open and receptive to God’s truth.",
        "startSeconds": 1500
      },
      {
        "heading": "The message of the angels.",
        "scripture": "Luke 2:8–14",
        "explanation": "God announced the birth of the Savior to humble shepherds. The good news was for all people, and we should receive it with humility and joy.",
        "startSeconds": 2472
      },
      {
        "heading": "The message of darkness.",
        "scripture": "Matthew 27:45–46; John 1:4–5",
        "explanation": "The darkness at the crucifixion points to Christ’s suffering and the world’s rejection of Him. Yet darkness cannot overcome the light; the cross is not the end of the story.",
        "startSeconds": 2920
      },
      {
        "heading": "The message of the ascension.",
        "scripture": "Acts 1:9–11",
        "explanation": "Jesus ascended, and the angels promised He would return. Live attentively, faithfully working and watching for His coming.",
        "startSeconds": 3326
      }
    ],
    "topics": [
      "Christmas",
      "Wise men",
      "Angels",
      "Crucifixion",
      "Ascension",
      "Second coming",
      "Faithfulness"
    ]
  },
  {
    "slug": "how-to-have-the-best-of-times-in-the-worst-of-times-december-6-2026",
    "videoId": "vgLs4mWllgw",
    "title": "How to Have the Best of Times in the Worst of Times",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "Luke 1:5–25",
    "scriptureBook": "Luke",
    "date": "2026-12-06",
    "duration": "PT1H14M27S",
    "sermonStart": 2074,
    "description": "Beginning the Father’s Side of Christmas series, Pastor Anthony Aiken examines Zacharias and Elisabeth in Luke 1. Their circumstances did not prevent God from working. The sermon encourages believers to remain faithful in service, keep trusting God’s promises, and rejoice in His goodness even when life is difficult.",
    "points": [
      {
        "heading": "Keep serving.",
        "scripture": "Luke 1:5–9",
        "explanation": "Zacharias continued faithfully in his priestly duties despite personal disappointment. Difficult circumstances are not a reason to stop serving or shining for the Lord.",
        "startSeconds": 2377
      },
      {
        "heading": "Keep believing.",
        "scripture": "Luke 1:8–20",
        "explanation": "God heard Zacharias’s prayer even after years of waiting. Keep trusting the Lord and His ability to answer, even when you cannot see how the situation will change.",
        "startSeconds": 3126
      },
      {
        "heading": "Keep rejoicing.",
        "scripture": "Luke 1:22–25, 57–64",
        "explanation": "God’s mercy brought joy to Elisabeth, Zacharias and those around them. Remember the Lord’s goodness and rejoice in His promises even when the season is difficult.",
        "startSeconds": 3707
      }
    ],
    "topics": [
      "Christmas",
      "Father’s Side of Christmas",
      "Zacharias",
      "Faithfulness",
      "Prayer",
      "Hope",
      "Joy"
    ]
  },
  {
    "slug": "its-the-thought-that-counts-december-2-2026",
    "videoId": "2ajOgqamgGY",
    "title": "It’s the Thought That Counts",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "Matthew 1:19–20; Matthew 2:3–4; Luke 1:29; 2:19",
    "scriptureBook": "Matthew",
    "date": "2026-12-02",
    "duration": "PT1H7S",
    "sermonStart": 1349,
    "description": "What occupies your thoughts at Christmas? Pastor Anthony Aiken compares Joseph, Herod and Mary in the Christmas account. He encourages believers to surrender their plans to God, acknowledge Christ as King and take time to meditate on the familiar truths of Scripture.",
    "points": [
      {
        "heading": "The preoccupied mind of Joseph.",
        "scripture": "Matthew 1:19–20",
        "explanation": "Joseph had plans for the situation before him, but God had a greater plan. In the busyness of Christmas, surrender your own plans to the Lord rather than letting them consume your thoughts.",
        "startSeconds": 1535
      },
      {
        "heading": "The perturbed mind of Herod.",
        "scripture": "Matthew 2:3–4",
        "explanation": "Herod was troubled by the news of a new King because he feared losing his own authority. Instead of resisting Christ’s rule, acknowledge Him as Lord and King of every part of life.",
        "startSeconds": 2182
      },
      {
        "heading": "The pondering mind of Mary.",
        "scripture": "Luke 1:29; Luke 2:19",
        "explanation": "Mary kept and considered what God was doing. Make room to reflect on God's Word during Christmas, allowing familiar truths to become new in your heart through meditation and application.",
        "startSeconds": 2699
      }
    ],
    "topics": [
      "Christmas",
      "Joseph",
      "Herod",
      "Mary",
      "Surrender",
      "Biblical meditation",
      "Christian living"
    ]
  },
  {
    "slug": "growth-patterns-of-the-believer-november-29-2026",
    "videoId": "V49Zy-nb_zI",
    "title": "Growth Patterns of the Believer",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "1 John 2:12–14",
    "scriptureBook": "1 John",
    "date": "2026-11-29",
    "duration": "PT1H38M33S",
    "sermonStart": 2405,
    "description": "Continuing his study through 1 John, Pastor Anthony Aiken explains how growth in the Christian life provides assurance. From 1 John 2:12–14, he identifies new believers, young believers, and mature believers, with a warning about remaining spiritually immature.",
    "points": [
      {
        "heading": "New believers.",
        "scripture": "1 John 2:12; John 3:3–7",
        "explanation": "Growth begins with the new birth. A person must place faith in Christ for salvation before spiritual growth can begin.",
        "startSeconds": 2801
      },
      {
        "heading": "Young believers.",
        "scripture": "1 John 2:13–14",
        "explanation": "As believers grow, the Word of God abides in them, giving strength and victory over sin.",
        "startSeconds": 3363
      },
      {
        "heading": "A warning about immature believers.",
        "scripture": "1 John 2:13; 1 Corinthians 3:1–3",
        "explanation": "Remaining childlike in spiritual maturity is not the same as being a new believer. A believer can hinder growth by living according to the flesh.",
        "startSeconds": 4437
      },
      {
        "heading": "Mature believers.",
        "scripture": "1 John 2:13–14; 1 Corinthians 2:15–16",
        "explanation": "The mature Christian grows in spiritual discernment and comes to know the Lord through a continuing relationship with Him, not merely knowledge about Him.",
        "startSeconds": 4742
      }
    ],
    "topics": [
      "Spiritual growth",
      "Assurance of salvation",
      "New birth",
      "Bible study",
      "Christian maturity",
      "Discipleship"
    ]
  },
  {
    "slug": "why-study-your-bible-illumination-november-29-2026",
    "videoId": "ZG4JWHlx6BY",
    "title": "Why Study Your Bible? The Bible Is Special Because of Its Illumination",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "1 Corinthians 2:11–16; 3:1–4",
    "scriptureBook": "1 Corinthians",
    "date": "2026-11-29",
    "duration": "PT47M9S",
    "sermonStart": 214,
    "description": "In this Sunday school lesson on why Christians should study their Bibles, Pastor Anthony Aiken explains illumination: the Holy Spirit helps believers understand Scripture. He contrasts the natural man, the spiritual man, and the carnal man, encouraging Christians to grow in discernment.",
    "points": [
      {
        "heading": "The natural man.",
        "scripture": "1 Corinthians 2:11, 14",
        "explanation": "Human senses and reasoning perceive the natural world, but the things of God are spiritually discerned. Spiritual understanding depends on the Holy Spirit.",
        "startSeconds": 735
      },
      {
        "heading": "The spiritual man.",
        "scripture": "1 Corinthians 2:12–16",
        "explanation": "The believer has the Holy Spirit and can grow in understanding God's Word. Spirituality is progress rather than perfection.",
        "startSeconds": 1176
      },
      {
        "heading": "The carnal man.",
        "scripture": "1 Corinthians 3:1–4",
        "explanation": "A believer can remain fleshly and spiritually immature. Envy, strife, and division reveal the need for growth in biblical discernment and obedience.",
        "startSeconds": 1975
      }
    ],
    "topics": [
      "Bible study",
      "Illumination",
      "Holy Spirit",
      "Spiritual discernment",
      "Christian maturity",
      "Sunday school"
    ]
  },
  {
    "slug": "three-cheers-for-thanksgiving-november-22-2026",
    "videoId": "NVHmiwMKIQ0",
    "title": "Three Cheers for Thanksgiving",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Pastor Emeritus",
    "scripture": "Acts 27:18–44",
    "scriptureBook": "Acts",
    "date": "2026-11-22",
    "duration": "PT1H28M36S",
    "sermonStart": 1979,
    "description": "Dr. Gary Jackson looks at Paul’s voyage to Rome in Acts 27, when a storm threatened everyone on board. Paul encouraged those around him three times. This Thanksgiving message shows how gratitude for life, truth, and God's provision can help believers overcome discouragement.",
    "points": [
      {
        "heading": "Thankfulness for life will keep you from being discouraged.",
        "scripture": "Acts 27:18–24",
        "explanation": "Paul encouraged the passengers with God's promise that their lives would be spared. Remember that life itself is a gift from God.",
        "startSeconds": 2862
      },
      {
        "heading": "Thankfulness for truth will keep you from being discouraged.",
        "scripture": "Acts 27:25",
        "explanation": "Paul trusted God's promise even before he saw its fulfillment. Be thankful for the truth God has given us in His Word.",
        "startSeconds": 3247
      },
      {
        "heading": "Thankfulness for provision will keep you from being discouraged.",
        "scripture": "Acts 27:33–36",
        "explanation": "Paul thanked God for food and encouraged the passengers to eat. Gratitude for what God provides encourages contentment even in difficult circumstances.",
        "startSeconds": 3632
      }
    ],
    "topics": [
      "Thanksgiving",
      "Gratitude",
      "Discouragement",
      "Trusting God",
      "God’s provision",
      "Bible study"
    ]
  },
  {
    "slug": "thanks-for-nothing-november-18-2026",
    "videoId": "cHhu8tGq0sc",
    "title": "Thanks for Nothing",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "Psalm 106:15; Psalm 103:10; 1 Kings 8:56; 1 Thessalonians 5:9; 2 Timothy 1:7",
    "scriptureBook": "Psalms",
    "date": "2026-11-18",
    "duration": "PT59M49S",
    "sermonStart": 1181,
    "description": "Not every blessing is something we can see. In this topical Thanksgiving message, Pastor Anthony Aiken calls attention to five things God has not done, inviting believers to be thankful for His wisdom, mercy, faithfulness, deliverance, and peace.",
    "points": [
      {
        "heading": "God has not answered every prayer.",
        "scripture": "Psalm 106:15; 2 Corinthians 12:7–10",
        "explanation": "God's wisdom sometimes leads Him to say no to a request. His grace may be a greater blessing than the removal of a difficulty.",
        "startSeconds": 1269
      },
      {
        "heading": "God has not dealt with us according to our sins.",
        "scripture": "Psalm 103:10",
        "explanation": "God has shown grace, mercy, patience, and forgiveness rather than giving us everything our sins deserve.",
        "startSeconds": 1909
      },
      {
        "heading": "God has not failed to keep His promises.",
        "scripture": "1 Kings 8:56",
        "explanation": "God remains faithful to every promise. Learn His promises in Scripture and trust them.",
        "startSeconds": 2385
      },
      {
        "heading": "God has not appointed us to wrath.",
        "scripture": "1 Thessalonians 5:9; 4:16–17",
        "explanation": "Believers can look with hope toward the deliverance promised through Jesus Christ rather than being overwhelmed by the condition of the world.",
        "startSeconds": 2643
      },
      {
        "heading": "God has not given us the spirit of fear.",
        "scripture": "2 Timothy 1:7",
        "explanation": "The Lord has given believers power, love, and a sound mind. When fear threatens, turn to Him rather than letting fear rule your life.",
        "startSeconds": 2912
      }
    ],
    "topics": [
      "Thanksgiving",
      "Gratitude",
      "Prayer",
      "Mercy",
      "God’s promises",
      "Hope",
      "Fear"
    ]
  },
  {
    "slug": "give-me-that-old-time-religion-november-15-2026",
    "videoId": "YCGeoi_1yzw",
    "title": "Give Me That Old Time Religion",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Pastor Emeritus",
    "scripture": "Colossians 2:11–12",
    "scriptureBook": "Colossians",
    "date": "2026-11-15",
    "duration": "PT1H7M34S",
    "sermonStart": 1875,
    "description": "Preaching from Colossians 2:11–12, Pastor Emeritus Dr. Gary Jackson explains that true religion centers on Christ alone, rather than human rituals or works. He presents the spiritual change Christ brings, the believer's identification with His death and resurrection, and God's power to save.",
    "points": [
      {
        "heading": "True religion is undergoing the circumcision of Christ.",
        "scripture": "Colossians 2:11; Romans 2:29",
        "explanation": "The change Christ brings is inward and spiritual, not a physical ritual. Through faith in Him, believers receive cleansing from sin.",
        "startSeconds": 2337
      },
      {
        "heading": "True religion is being baptized and raised with Christ.",
        "scripture": "Colossians 2:12; Romans 6:3–5",
        "explanation": "Through faith in Christ, believers identify with His death, burial, and resurrection and receive new life. The emphasis is on Christ rather than outward works.",
        "startSeconds": 2643
      },
      {
        "heading": "True religion is an operation of God alone.",
        "scripture": "Colossians 2:12; Romans 3:23–24",
        "explanation": "Only God can save and give new life through Jesus Christ. Salvation is by faith, not by our efforts to earn it.",
        "startSeconds": 3002
      }
    ],
    "topics": [
      "Salvation",
      "Faith",
      "Jesus Christ",
      "New life",
      "Grace",
      "Baptism"
    ]
  },
  {
    "slug": "reaching-out-when-things-fall-out-november-4-2026",
    "videoId": "8vzh21y61JE",
    "title": "Reaching Out When Things Fall Out",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "Philippians 1:12–18",
    "scriptureBook": "Philippians",
    "date": "2026-11-04",
    "duration": "PT1H10M54S",
    "sermonStart": 1453,
    "description": "In the Joyful Church series, Pastor Anthony Aiken examines the apostle Paul's response to imprisonment in Philippians 1. What appears to be an obstacle can become an opportunity for the gospel. Paul found joy by considering those who were chained to him, challenged by him, and those who challenged him.",
    "points": [
      {
        "heading": "Those who are chained to you.",
        "scripture": "Philippians 1:12–13",
        "explanation": "Paul's imprisonment brought him into contact with people he would not otherwise have met. Look for those the Lord has placed around you and opportunities to share Christ even when your circumstances are difficult.",
        "startSeconds": 2218
      },
      {
        "heading": "Those who are challenged by you.",
        "scripture": "Philippians 1:14–17",
        "explanation": "Paul's courage inspired fellow believers to speak the Word with greater confidence. Your faithfulness can encourage others to stand for Jesus Christ.",
        "startSeconds": 2922
      },
      {
        "heading": "Those who challenge you.",
        "scripture": "Philippians 1:15–18",
        "explanation": "Even when others acted from envy or contention, Paul rejoiced that Christ was being preached. Focus on the gospel and its fruit rather than on personal conflict.",
        "startSeconds": 3364
      }
    ],
    "topics": [
      "Joyful Church",
      "Joy",
      "Evangelism",
      "Trials",
      "Faithfulness",
      "Gospel",
      "Christian living"
    ]
  },
  {
    "slug": "of-god-november-1-2026",
    "videoId": "4gAxjy1RdQE",
    "title": "Of God",
    "speaker": "Missionary Robbie Mullinax",
    "speakerRole": "Missionary",
    "scripture": "Romans 1–16",
    "scriptureBook": "Romans",
    "date": "2026-11-01",
    "duration": "PT1H18M36S",
    "sermonStart": 2739,
    "description": "Missionary Robbie Mullinax takes listeners through the book of Romans, following fifty descriptions and phrases about God. The message surveys God's gospel, righteousness, love, grace, calling, mercy, and peace and concludes with an appeal to believe the gospel. The sections below group the verse-by-verse message in its preached order.",
    "points": [
      {
        "heading": "Romans 1: The gospel, power, righteousness, and judgment of God.",
        "scripture": "Romans 1:1, 4, 7, 10, 16–19, 25, 30, 32",
        "explanation": "Paul introduces the good news of Jesus Christ and God's power to save, alongside the reality of His righteousness, truth, wrath, and judgment.",
        "startSeconds": 2978
      },
      {
        "heading": "Romans 2–5: The goodness, promises, love, and grace of God.",
        "scripture": "Romans 2:4, 17, 24; 3:2–3, 18, 23, 25; 4:20; 5:5, 15",
        "explanation": "These passages reveal God's goodness, faithfulness, glory, forbearance, promises, love for sinners, and abundant grace.",
        "startSeconds": 3244
      },
      {
        "heading": "Romans 6–8: The gift and Spirit of God.",
        "scripture": "Romans 6:23; 7:22; 8:9, 14, 16–17, 34",
        "explanation": "Eternal life is God's gift through Christ. The Holy Spirit lives within believers, who are children and heirs of God, and Christ makes intercession for them.",
        "startSeconds": 3392
      },
      {
        "heading": "Romans 9–11: The Word, calling, wisdom, and knowledge of God.",
        "scripture": "Romans 9:4, 6, 11; 10:2–3; 11:4, 22, 29, 33",
        "explanation": "Paul points to God's service, Word, purpose, answers, calling, wisdom, and knowledge. His ways are greater than our own.",
        "startSeconds": 3507
      },
      {
        "heading": "Romans 12–14: The mercies, kingdom, and work of God.",
        "scripture": "Romans 12:1; 13:1–2, 4; 14:17, 20",
        "explanation": "Consider God's mercy and the work to which He calls believers. We are saved by grace, not by works, but there is work for every Christian to do.",
        "startSeconds": 3592
      },
      {
        "heading": "Romans 15–16: The God of patience, hope, peace, and the everlasting commandment.",
        "scripture": "Romans 15:5, 13, 33; 16:25–26",
        "explanation": "God is patient, offers hope and peace, and makes the gospel known. The message closes by asking whether listeners have believed that gospel.",
        "startSeconds": 3802
      }
    ],
    "topics": [
      "Romans",
      "Attributes of God",
      "Gospel",
      "Salvation",
      "Grace",
      "Holy Spirit",
      "Hope",
      "Peace",
      "Missions"
    ]
  },
  {
    "slug": "the-products-of-passion-october-28-2026",
    "videoId": "IB3TgkbQw8k",
    "title": "The Products of Passion",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "Philippians 1:9–11",
    "scriptureBook": "Philippians",
    "date": "2026-10-28",
    "duration": "PT1H7M2S",
    "sermonStart": 1369,
    "description": "In the Joyful Church series, Pastor Anthony Aiken explains the results of Paul's prayer that the Philippians' love would abound. A growing love for Jesus transforms a believer's choices, character and conduct, producing fruit that glorifies God.",
    "points": [
      {
        "heading": "Passion for the Lord will change your choices.",
        "scripture": "Philippians 1:10",
        "explanation": "Love for Christ gives believers discernment to approve excellent things, rather than settling for what is merely good enough.",
        "startSeconds": 2203
      },
      {
        "heading": "Passion for the Lord will change your character.",
        "scripture": "Philippians 1:10",
        "explanation": "Sincerity and integrity grow as love for the Lord leads a Christian to reject what is offensive.",
        "startSeconds": 2761
      },
      {
        "heading": "Passion for the Lord will change your conduct.",
        "scripture": "Philippians 1:11; Galatians 5:22–23",
        "explanation": "The fruit of righteousness is not manufactured through human effort; it is produced by Jesus Christ through the Holy Spirit.",
        "startSeconds": 3294
      }
    ],
    "topics": [
      "Christian growth",
      "Joy",
      "Love for God",
      "Discernment",
      "Character",
      "Fruit of the Spirit"
    ]
  },
  {
    "slug": "who-turned-out-the-lights-october-25-2026",
    "videoId": "f6N50GMgYww",
    "title": "Who Turned Out the Lights?",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "1 John 1:5–2:2",
    "scriptureBook": "1 John",
    "date": "2026-10-25",
    "duration": "PT1H20M56S",
    "sermonStart": 1938,
    "description": "From his study of 1 John, Pastor Anthony Aiken addresses the guilt and loss of joy that can accompany broken fellowship with God. He explains God's unchanging light, the conflict between light and darkness, confession of sin, and cleansing through Jesus Christ.",
    "points": [
      {
        "heading": "The constancy of light.",
        "scripture": "1 John 1:5",
        "explanation": "God is light without darkness; His character remains constant even when our fellowship with Him changes.",
        "startSeconds": 2208
      },
      {
        "heading": "The conflict of darkness.",
        "scripture": "1 John 1:6–7; 2 Corinthians 6:14",
        "explanation": "Walking in darkness contradicts fellowship with God; walking in His light restores harmony with Him and with other believers.",
        "startSeconds": 3334
      },
      {
        "heading": "The confession of sin.",
        "scripture": "1 John 1:8–10",
        "explanation": "Rather than deny sin, admit it and trust God's faithfulness to forgive and cleanse.",
        "startSeconds": 3916
      },
      {
        "heading": "The cleansing of Jesus.",
        "scripture": "1 John 2:1–2",
        "explanation": "Christ is the righteous Advocate and propitiation for sin. His work offers hope and calls believers away from continued sin.",
        "startSeconds": 4171
      }
    ],
    "topics": [
      "Fellowship",
      "Confession",
      "Forgiveness",
      "Assurance",
      "Joy",
      "Jesus Christ"
    ]
  },
  {
    "slug": "whats-so-special-about-the-bible-revelation-october-25-2026",
    "videoId": "otaoC72EnGw",
    "title": "What’s So Special About the Bible? Revelation",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "Hebrews 1:1–3",
    "scriptureBook": "Hebrews",
    "date": "2026-10-25",
    "sermonStart": 149,
    "description": "In the opening Sunday school lesson on studying the Bible, Pastor Anthony Aiken explains the doctrine of revelation and why Scripture is uniquely significant. The lesson distinguishes God's general revelation through the world from His specific revelation through Christ and His Word, which teaches the way of salvation.",
    "points": [
      {
        "heading": "The significance of Scripture.",
        "scripture": "Hebrews 1:1–3",
        "explanation": "God has made Himself known; the study of Scripture should inspire respect for its authority and a desire to understand it.",
        "startSeconds": 549
      },
      {
        "heading": "General revelation.",
        "scripture": "Psalm 19:1–3; Romans 1:19–20; Romans 2:14–15",
        "explanation": "History, creation and conscience point to God's existence and character but do not themselves reveal the full message of salvation.",
        "startSeconds": 1166
      },
      {
        "heading": "Specific revelation.",
        "scripture": "2 Timothy 3:15; Romans 10:14–15; 2 Peter 1:19–21",
        "explanation": "Through His Word God makes people wise unto salvation through faith in Jesus Christ; Scripture supplies what general revelation cannot.",
        "startSeconds": 2246
      }
    ],
    "topics": [
      "Bible study",
      "Revelation",
      "Scripture",
      "Salvation",
      "Sunday school"
    ]
  },
  {
    "slug": "the-gospel-october-21-2026",
    "videoId": "1nab5munNWU",
    "title": "The Gospel",
    "speaker": "Ethan Green",
    "speakerRole": "Evangelist",
    "scripture": "1 Corinthians 15:1–11",
    "scriptureBook": "1 Corinthians",
    "date": "2026-10-21",
    "duration": "PT1H4M43S",
    "sermonStart": 1510,
    "description": "Evangelist Ethan Green preaches from 1 Corinthians 15 about the heart of the gospel: the death, burial and resurrection of Jesus Christ. He explains its proclamation, precise message, eyewitness proof, personal application and transforming power.",
    "points": [
      {
        "heading": "The gospel’s proclamation.",
        "scripture": "1 Corinthians 15:1–2",
        "explanation": "The good news of Christ is to be declared and received by faith, not kept to ourselves.",
        "startSeconds": 1794
      },
      {
        "heading": "The gospel’s precision.",
        "scripture": "1 Corinthians 15:3–4",
        "explanation": "Christ died for our sins, was buried, and rose again on the third day according to Scripture.",
        "startSeconds": 2088
      },
      {
        "heading": "The gospel’s proof.",
        "scripture": "1 Corinthians 15:5–7",
        "explanation": "Paul points to eyewitnesses of the risen Christ as testimony to the resurrection.",
        "startSeconds": 2384
      },
      {
        "heading": "The gospel personalized.",
        "scripture": "1 Corinthians 15:8–9",
        "explanation": "Paul's own encounter with Christ demonstrates that the gospel calls individuals personally to faith.",
        "startSeconds": 2670
      },
      {
        "heading": "The gospel’s power.",
        "scripture": "1 Corinthians 15:10–11",
        "explanation": "God's grace transforms believers and empowers them to labor in His service.",
        "startSeconds": 2788
      }
    ],
    "topics": [
      "Gospel",
      "Salvation",
      "Resurrection",
      "Grace",
      "Evangelism",
      "Jesus Christ"
    ]
  },
  {
    "slug": "can-you-believe-it-october-18-2026",
    "videoId": "uQ5PMIFJceY",
    "title": "Can You Believe It?",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "1 John 1:1–4",
    "scriptureBook": "1 John",
    "date": "2026-10-18",
    "duration": "PT1H20M36S",
    "sermonStart": 1815,
    "description": "Beginning a study of 1 John, Pastor Anthony Aiken addresses the confidence Christians can have in God's truth and assurance of salvation. He considers the certainty of the past, of the person of Jesus Christ, and of His promise of eternal life.",
    "points": [
      {
        "heading": "The certainty of the past.",
        "scripture": "1 John 1:1; Genesis 1:1; John 1:1",
        "explanation": "John begins with the reality of God's existence and work from the beginning, inviting believers to trust the foundation of His Word.",
        "startSeconds": 2116
      },
      {
        "heading": "The certainty of a person.",
        "scripture": "1 John 1:1–2",
        "explanation": "John's testimony is grounded in his personal experience of Jesus Christ, the Word of life who was manifested to the apostles.",
        "startSeconds": 2577
      },
      {
        "heading": "The certainty of a promise.",
        "scripture": "1 John 1:2; John 20:30–31; 1 John 5:13",
        "explanation": "Christ promises eternal life; God's Word provides a basis for believing in Him and knowing that we have life through faith.",
        "startSeconds": 3089
      }
    ],
    "topics": [
      "Assurance",
      "Faith",
      "Salvation",
      "Eternal life",
      "Jesus Christ",
      "Scripture"
    ]
  },
  {
    "slug": "what-is-biblical-worship-the-sacrifice-of-praise-october-18-2026",
    "videoId": "xGAuRaFISfI",
    "title": "What Is Biblical Worship? The Sacrifice of Praise",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "Hebrews 13:15",
    "scriptureBook": "Hebrews",
    "date": "2026-10-18",
    "sermonStart": 75,
    "description": "In the final Sunday school lesson on biblical worship and the believer's spiritual sacrifices, Pastor Anthony Aiken explains why praise is far broader than music. Reviewing prayer, personal service and possessions, he describes thanksgiving and active, heartfelt expressions of praise as worship to God.",
    "points": [
      {
        "heading": "The four spiritual sacrifices of the believer.",
        "scripture": "Genesis 22:5; Romans 12:1; Philippians 4:17–19; Hebrews 13:15",
        "explanation": "Worship encompasses prayer, offering ourselves in spiritual service, giving possessions for God's work, and offering praise.",
        "startSeconds": 103
      },
      {
        "heading": "Praise is the fruit of grateful lips.",
        "scripture": "Hebrews 13:15; James 1:17",
        "explanation": "A believer's gratitude begins with recognizing God as the source of every good gift, then expressing thanksgiving to Him.",
        "startSeconds": 1566
      },
      {
        "heading": "Praise is active and expressive.",
        "scripture": "Psalm 47:1; Psalm 95:6; 1 Chronicles 16:9; Psalm 145:4",
        "explanation": "The lesson surveys biblical expressions of praise, including spoken thanksgiving, singing, kneeling and joyful acknowledgment of God's works.",
        "startSeconds": 1806
      },
      {
        "heading": "Worship God with heart and mind.",
        "scripture": "Hebrews 13:15; Romans 12:1",
        "explanation": "Participate intentionally in worship rather than reciting familiar words without reflection or gratitude.",
        "startSeconds": 2465
      }
    ],
    "topics": [
      "Worship",
      "Praise",
      "Thanksgiving",
      "Prayer",
      "Service",
      "Giving",
      "Sunday school"
    ]
  },
  {
    "slug": "praying-for-a-larger-love-october-14-2026",
    "videoId": "h1Yt3qw9PfQ",
    "title": "Praying for a Larger Love",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "Philippians 1:9",
    "scriptureBook": "Philippians",
    "date": "2026-10-14",
    "duration": "PT1H12M19S",
    "sermonStart": 1748,
    "description": "In the Joyful Church series, Pastor Anthony Aiken examines Paul's prayer in Philippians 1:9. He encourages believers to ask God for a love that is abundant and continually growing, deepening their personal knowledge of Christ and discernment.",
    "points": [
      {
        "heading": "The priority of love.",
        "scripture": "Philippians 1:9; Mark 12:29–31",
        "explanation": "Paul puts love first in his prayer; loving God is central to faithful Christian living and our relationships with others.",
        "startSeconds": 2239
      },
      {
        "heading": "A love that abounds more and more.",
        "scripture": "Philippians 1:9; Colossians 3:12–14",
        "explanation": "Christian love should overflow rather than merely meet minimum requirements, growing deeper with each passing year.",
        "startSeconds": 2844
      },
      {
        "heading": "A love that abounds in knowledge.",
        "scripture": "Philippians 1:9",
        "explanation": "As love for Jesus grows, believers should desire to know Him personally and more intimately instead of being content with superficial knowledge.",
        "startSeconds": 3112
      },
      {
        "heading": "A love that abounds in discernment.",
        "scripture": "Philippians 1:9; 1 John 4:6; 1 Corinthians 2:14–3:3",
        "explanation": "A growing love for Christ should produce spiritual wisdom and the ability to distinguish truth and error.",
        "startSeconds": 3674
      }
    ],
    "topics": [
      "Love for God",
      "Prayer",
      "Joy",
      "Discernment",
      "Christian growth",
      "Spiritual maturity"
    ]
  },
  {
    "slug": "what-does-the-bible-say-december-13-2026",
    "videoId": "09ZwPgkvl5I",
    "title": "What Does the Bible Say?",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "2 Peter 1:20–21; Psalm 119:18; 2 Timothy 3:16",
    "scriptureBook": "2 Peter",
    "date": "2026-12-13",
    "sermonStart": 393,
    "description": "In the Sunday school series on studying the Bible, Pastor Anthony Aiken introduces observation as the first practice of Bible study. Before interpreting or applying a passage, learn what it actually says by approaching Scripture with prayer, reading it in context, and establishing a consistent reading plan.",
    "points": [
      {
        "heading": "Begin with prayer.",
        "scripture": "Psalm 119:18",
        "explanation": "Ask the Lord to open your understanding, remembering that the divine Author of Scripture can guide believers as they read.",
        "startSeconds": 654
      },
      {
        "heading": "Continue with reading.",
        "scripture": "2 Timothy 3:16",
        "explanation": "Read passages as a whole and repeatedly absorb the big picture before concentrating on individual words.",
        "startSeconds": 822
      },
      {
        "heading": "Have a Bible reading plan.",
        "scripture": "2 Timothy 3:16",
        "explanation": "Read all Scripture rather than only familiar passages; choose a sustainable plan that helps you understand the Bible's connected history and message.",
        "startSeconds": 1386
      }
    ],
    "topics": [
      "Bible study",
      "Observation",
      "Reading Scripture",
      "Prayer",
      "Sunday school"
    ]
  },
  {
    "slug": "the-bible-is-special-because-of-its-transformation-december-6-2026",
    "videoId": "68Z-KnAqoSo",
    "title": "The Bible Is Special Because of Its Transformation",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "Psalm 19:7–11; Hebrews 4:12",
    "scriptureBook": "Psalms",
    "date": "2026-12-06",
    "sermonStart": 400,
    "description": "From Psalm 19, Pastor Anthony Aiken concludes the Sunday school study of what makes the Bible special, showing how the living and effective Word of God transforms salvation, thought, emotion, understanding, devotion, conviction and satisfaction.",
    "points": [
      {
        "heading": "The transformation of salvation.",
        "scripture": "Psalm 19:7; Romans 10:17",
        "explanation": "God uses His perfect Word to bring sinners to faith in Christ and transform their lives.",
        "startSeconds": 703
      },
      {
        "heading": "The transformation of cognition.",
        "scripture": "Psalm 19:7",
        "explanation": "The sure testimony of the Lord makes the simple wise, transforming the way believers think.",
        "startSeconds": 1122
      },
      {
        "heading": "The transformation of emotion.",
        "scripture": "Psalm 19:8",
        "explanation": "God’s righteous statutes inform our feelings and bring joy to the heart.",
        "startSeconds": 1658
      },
      {
        "heading": "The transformation of illumination.",
        "scripture": "Psalm 19:8",
        "explanation": "The pure commandments of God bring light to our understanding and guide our decisions.",
        "startSeconds": 1937
      },
      {
        "heading": "The transformation of devotion.",
        "scripture": "Psalm 19:9",
        "explanation": "God's enduring Word produces reverence, holiness and a deeper devotion to Him.",
        "startSeconds": 2223
      },
      {
        "heading": "The transformation of conviction.",
        "scripture": "Psalm 19:9",
        "explanation": "God's true and righteous judgments shape our convictions, even when the world is unjust.",
        "startSeconds": 2690
      },
      {
        "heading": "The transformation of satisfaction.",
        "scripture": "Psalm 19:10–11",
        "explanation": "The Word is more valuable than gold and sweeter than honey; believers find warning and reward in keeping it.",
        "startSeconds": 2895
      }
    ],
    "topics": [
      "Bible study",
      "Scripture",
      "Salvation",
      "Christian growth",
      "Wisdom",
      "Sunday school"
    ]
  },
  {
    "slug": "baptism-november-15-2026",
    "videoId": "eq_3pOAWmfU",
    "title": "Baptism",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Pastor Emeritus",
    "scripture": "Matthew 28:19–20; Acts 2:41; Romans 6:3–4",
    "scriptureBook": "Matthew",
    "date": "2026-11-15",
    "sermonStart": 374,
    "description": "Pastor Emeritus Dr. Gary Jackson teaches a Sunday school doctrinal lesson on believer’s baptism. He explains its plan, motivation, purpose, recipients, pattern, timing and important distinctions: baptism is an act of obedience after salvation, not a means of obtaining salvation.",
    "points": [
      {
        "heading": "The plan of baptism.",
        "scripture": "Matthew 28:19–20; Acts 2:41",
        "explanation": "Baptism follows faith in Christ and is one of the ordinances given to the local church.",
        "startSeconds": 460
      },
      {
        "heading": "The motivation for baptism.",
        "scripture": "John 14:15",
        "explanation": "Obedience to God and love for Christ motivate a believer to follow His command.",
        "startSeconds": 703
      },
      {
        "heading": "The purpose of baptism.",
        "scripture": "Romans 6:3–4",
        "explanation": "Baptism pictures Christ's death, burial and resurrection and identifies a believer with Him and the local church.",
        "startSeconds": 831
      },
      {
        "heading": "The people of baptism.",
        "scripture": "Acts 2:41",
        "explanation": "The New Testament pattern is to baptize those who have received Jesus Christ as Savior.",
        "startSeconds": 902
      },
      {
        "heading": "The pattern of baptism.",
        "scripture": "John 3:23",
        "explanation": "The biblical pattern is immersion, picturing burial and resurrection.",
        "startSeconds": 1027
      },
      {
        "heading": "The time of baptism.",
        "scripture": "Acts 2:41",
        "explanation": "A believer should follow the Lord in baptism at the first suitable opportunity following salvation.",
        "startSeconds": 1482
      },
      {
        "heading": "The precautions of baptism.",
        "scripture": "Luke 23:39–43",
        "explanation": "Baptism is an ordinance, not a sacrament that secures salvation; trust Christ rather than the act of baptism.",
        "startSeconds": 1608
      }
    ],
    "topics": [
      "Baptism",
      "Salvation",
      "Baptist doctrine",
      "Obedience",
      "Sunday school"
    ]
  },
  {
    "slug": "the-joy-stealers-november-11-2026",
    "videoId": "WBnkvVppFtQ",
    "title": "The Joy Stealers",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Pastor Emeritus",
    "scripture": "Nehemiah 8:10; Philippians 1:4",
    "scriptureBook": "Philippians",
    "date": "2026-11-11",
    "duration": "PT1H8M52S",
    "sermonStart": 1252,
    "description": "Pastor Emeritus Dr. Gary Jackson examines four things that can rob Christians of joy: circumstances, people, things and worry. He concludes by showing how the mind of Christ, described in Philippians, helps the believer overcome these joy stealers.",
    "points": [
      {
        "heading": "Circumstances.",
        "scripture": "Philippians 4:11–12",
        "explanation": "Learn to be content in Christ regardless of changing circumstances.",
        "startSeconds": 1696
      },
      {
        "heading": "People.",
        "scripture": "Philippians 1:28; 3:17–18",
        "explanation": "Do not let the conduct or opposition of others determine your joy.",
        "startSeconds": 2102
      },
      {
        "heading": "Things.",
        "scripture": "Philippians 4:11–12",
        "explanation": "Material possessions and desires cannot provide abiding joy; keep Christ first.",
        "startSeconds": 2374
      },
      {
        "heading": "Worry.",
        "scripture": "Philippians 1:12–14",
        "explanation": "Trust that God can use circumstances for the furtherance of the gospel rather than being ruled by anxiety.",
        "startSeconds": 2743
      },
      {
        "heading": "Overcome joy stealers with the mind of Christ.",
        "scripture": "Philippians 2:5; 4:7",
        "explanation": "Cultivate a single mind focused on Christ, a submissive mind serving others, a spiritual mind viewing life from God's perspective, and a secure mind resting in His peace.",
        "startSeconds": 3296
      }
    ],
    "topics": [
      "Joy",
      "Christian living",
      "Contentment",
      "Worry",
      "Peace"
    ]
  },
  {
    "slug": "family-resemblances-november-8-2026",
    "videoId": "o5jOOakIBWw",
    "title": "Family Resemblances",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "1 John 2:3–11",
    "scriptureBook": "1 John",
    "date": "2026-11-08",
    "duration": "PT1H25M43S",
    "sermonStart": 2617,
    "description": "On Veterans Sunday, Pastor Anthony Aiken continues the study of 1 John and explains the evidences of belonging to God's family. The sermon describes the likeness of Christ that appears in a believer's attitude, actions and affection—not works that earn salvation, but marks of knowing Him.",
    "points": [
      {
        "heading": "His attitude.",
        "scripture": "1 John 2:3–5",
        "explanation": "Those who know Christ desire to obey God's commandments; obedience is an evidence of spiritual life, not its purchase.",
        "startSeconds": 3192
      },
      {
        "heading": "His actions.",
        "scripture": "1 John 2:6",
        "explanation": "A person who abides in Christ desires to walk as Jesus walked, demonstrating the resemblance of God's family in daily conduct.",
        "startSeconds": 3766
      },
      {
        "heading": "His affection.",
        "scripture": "1 John 2:8–11",
        "explanation": "Love for fellow believers is evidence of walking in the light, in contrast with hatred and darkness.",
        "startSeconds": 4332
      }
    ],
    "topics": [
      "Assurance",
      "Christian growth",
      "Obedience",
      "Love",
      "Fellowship"
    ]
  },
  {
    "slug": "the-bible-is-special-because-of-its-preparation-november-8-2026",
    "videoId": "Ezg0IHS8698",
    "title": "The Bible Is Special Because of Its Preparation",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "2 Peter 1:21; John 16:13–14",
    "scriptureBook": "2 Peter",
    "date": "2026-11-08",
    "sermonStart": 672,
    "description": "In the Sunday school study of Scripture, Pastor Anthony Aiken explains the preparation of the Bible’s human writers. God is the divine Author who set apart and providentially prepared the human penmen, using their individual circumstances and voices while communicating His Word.",
    "points": [
      {
        "heading": "The dual authorship of the Bible.",
        "scripture": "2 Peter 1:21",
        "explanation": "The Holy Spirit moved human writers to record the Word of God; Scripture is divine in origin while written through human penmen.",
        "startSeconds": 899
      },
      {
        "heading": "God prepared and called the human penmen.",
        "scripture": "Acts 9:15; Isaiah 49:1; Galatians 1:15–16",
        "explanation": "God's providential preparation and calling of His servants equipped them for the particular messages they were to give.",
        "startSeconds": 1084
      },
      {
        "heading": "The Holy Spirit prepared and guided the authors.",
        "scripture": "John 16:13–14; 1 Peter 1:10–12",
        "explanation": "Jesus promised the Spirit would guide His disciples into truth. God used each writer’s background and voice to communicate His message.",
        "startSeconds": 1721
      }
    ],
    "topics": [
      "Bible study",
      "Scripture",
      "Inspiration",
      "Holy Spirit",
      "Sunday school"
    ]
  },
  {
    "slug": "the-greatest-of-ministries-missions-october-11-2026",
    "videoId": "HRHi5BmUAuk",
    "title": "The Greatest of Ministries: Missions",
    "speaker": "James Dare",
    "speakerRole": "Missionary",
    "scripture": "Luke 10:25–37",
    "scriptureBook": "Luke",
    "date": "2026-10-11",
    "duration": "PT1H20M41S",
    "sermonStart": 2363,
    "description": "During Liberty’s missions emphasis service, missionary James Dare preaches from the account of the Good Samaritan about the greatest ministry—missions. He challenges listeners to act with compassion, share the gospel, give sacrificially and recognize the urgency of reaching lost souls.",
    "points": [
      {
        "heading": "A ministry of effectiveness.",
        "scripture": "Luke 10:33–34",
        "explanation": "The Samaritan acted rather than merely observing a need. When Christians serve and share the gospel, people can receive real help.",
        "startSeconds": 2934
      },
      {
        "heading": "A ministry of enjoyment.",
        "scripture": "Luke 10:33–34",
        "explanation": "The missionary describes the joy of serving others, praying with them, and seeing lives helped through gospel ministry.",
        "startSeconds": 3199
      },
      {
        "heading": "A ministry of expression.",
        "scripture": "Luke 10:31–34",
        "explanation": "Genuine concern for lost souls should be expressed in action rather than passing by their needs.",
        "startSeconds": 3252
      },
      {
        "heading": "A ministry of expense.",
        "scripture": "Luke 10:34–35",
        "explanation": "The Samaritan willingly spent resources to care for a stranger; missions involves sacrificial living and giving.",
        "startSeconds": 3400
      },
      {
        "heading": "A ministry of expediency.",
        "scripture": "Luke 10:30; Matthew 9:38",
        "explanation": "The man's urgent condition illustrates the need to reach people who are spiritually lost without delay.",
        "startSeconds": 3552
      }
    ],
    "topics": [
      "Missions",
      "Evangelism",
      "Compassion",
      "Giving",
      "Service",
      "Gospel"
    ]
  },
  {
    "slug": "grace-giving-faith-promise-giving-october-11-2026",
    "videoId": "pik-lGX_-JY",
    "title": "Grace Giving: Faith Promise Giving",
    "speaker": "James Dare",
    "speakerRole": "Missionary",
    "scripture": "2 Corinthians 8:1–5",
    "scriptureBook": "2 Corinthians",
    "date": "2026-10-11",
    "duration": "PT40M42S",
    "sermonStart": 316,
    "description": "Missionary James Dare, director of a military ministry in Pensacola, teaches during Sunday school on the meaning of grace giving and faith promise missions. He distinguishes voluntary giving from compulsion or a transaction with God and urges believers to offer themselves first and work together to reach souls.",
    "points": [
      {
        "heading": "What faith promise giving is not.",
        "scripture": "2 Corinthians 8:1–5",
        "explanation": "It is neither a replacement for the tithe nor a forced collection or bargain with God.",
        "startSeconds": 653
      },
      {
        "heading": "What faith promise giving is.",
        "scripture": "2 Corinthians 8:5",
        "explanation": "First give yourself to the Lord, then depend on Him as you willingly and sacrificially support missions.",
        "startSeconds": 1004
      },
      {
        "heading": "Giving keeps missions before us.",
        "scripture": "2 Corinthians 8:3–5; Luke 19:10",
        "explanation": "The missionary explains how regular giving stirs concern for lost people and helps churches support gospel ministry.",
        "startSeconds": 1383
      },
      {
        "heading": "Grace giving teaches faithfulness.",
        "scripture": "2 Corinthians 8:1–5",
        "explanation": "Faith promise encourages a faithful example at home and cooperation in the church's worldwide work.",
        "startSeconds": 1861
      }
    ],
    "topics": [
      "Missions",
      "Giving",
      "Faith",
      "Sunday school",
      "Evangelism"
    ]
  },
  {
    "slug": "why-must-people-be-saved-today-october-7-2026",
    "videoId": "DjzX0hnFEV4",
    "title": "Why Must People Be Saved Today?",
    "speaker": "John Gardner",
    "speakerRole": "Missionary",
    "scripture": "Mark 16:15; Romans 3:23",
    "scriptureBook": "Mark",
    "date": "2026-10-07",
    "duration": "PT1H21M59S",
    "sermonStart": 2085,
    "description": "Missionary John Gardner of Amazing Grace Baptist Missions challenges Liberty to take the Great Commission personally. His five reasons for the urgency of salvation lead to a practical appeal for witnessing, distributing the gospel and supporting missions.",
    "points": [
      {
        "heading": "Christ commanded us to preach the gospel.",
        "scripture": "Mark 16:15",
        "explanation": "The Great Commission is the believer's responsibility, both personally and through missions.",
        "startSeconds": 2692
      },
      {
        "heading": "Everyone is lost without Christ.",
        "scripture": "Romans 3:23; 5:12; 6:23",
        "explanation": "Sin separates every person from God; redemption is found in Jesus Christ.",
        "startSeconds": 2829
      },
      {
        "heading": "God desires fellowship with people.",
        "scripture": "John 3:3; Hebrews 2:6–17",
        "explanation": "The new birth restores a relationship with God through Jesus Christ.",
        "startSeconds": 2917
      },
      {
        "heading": "Hell is real.",
        "scripture": "Luke 16:19–31",
        "explanation": "Gardner urges believers to share the gospel out of concern for those facing eternity without Christ.",
        "startSeconds": 3115
      },
      {
        "heading": "Jesus is coming again.",
        "scripture": "John 14:1–3; Matthew 24:42–44",
        "explanation": "Be ready for the Lord's return by faithfully carrying out the task He has given.",
        "startSeconds": 3376
      }
    ],
    "topics": [
      "Missions",
      "Salvation",
      "Evangelism",
      "Great Commission",
      "Gospel"
    ]
  },
  {
    "slug": "the-proportion-of-faith-september-30-2026",
    "videoId": "9LiIZBayiOc",
    "title": "The Proportion of Faith",
    "speaker": "Mark Riechard",
    "speakerRole": "Missionary",
    "scripture": "Romans 12:3–8",
    "scriptureBook": "Romans",
    "date": "2026-09-30",
    "duration": "PT1H5M42S",
    "sermonStart": 2637,
    "description": "Missionary Mark Riechard preaches from Romans 12 about the measure and proportion of faith in Christian life. He explains that believers have different ways to serve and should grow in faithful ministry, generosity and gospel witness while measuring themselves by Christ rather than one another.",
    "points": [
      {
        "heading": "Grow in proportion to your faith.",
        "scripture": "Romans 12:3–6",
        "explanation": "God distributes differing gifts; faith should grow together with a believer's service.",
        "startSeconds": 2747
      },
      {
        "heading": "Serve and share the gospel with the gifts God has given.",
        "scripture": "Romans 12:6–8",
        "explanation": "Ministry is service rather than status. Each believer can be involved in showing Christ to others.",
        "startSeconds": 2806
      },
      {
        "heading": "Measure your growth by Jesus Christ.",
        "scripture": "Romans 12:6–8; Hebrews 12:2",
        "explanation": "The standard is Christ, not comparison with another believer; serve and give cheerfully.",
        "startSeconds": 3427
      }
    ],
    "topics": [
      "Faith",
      "Service",
      "Missions",
      "Giving",
      "Spiritual growth"
    ]
  },
  {
    "slug": "new-testament-giving-september-27-2026",
    "videoId": "bchxYq-nQfI",
    "title": "New Testament Giving",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "1 Corinthians 16:1–3",
    "scriptureBook": "1 Corinthians",
    "date": "2026-09-27",
    "duration": "PT1H35M30S",
    "sermonStart": 2720,
    "description": "Pastor Anthony Aiken explains five principles of New Testament giving from Paul's instructions to the Corinthians. He encourages believers to put God first, give willingly and personally, and support the practical needs of gospel ministry.",
    "points": [
      {
        "heading": "Priority giving.",
        "scripture": "1 Corinthians 16:2",
        "explanation": "Set the gift apart first rather than giving God merely what remains.",
        "startSeconds": 2962
      },
      {
        "heading": "Personal giving.",
        "scripture": "1 Corinthians 16:2",
        "explanation": "Paul's instruction is to every believer; each person can participate.",
        "startSeconds": 3679
      },
      {
        "heading": "Placement giving.",
        "scripture": "1 Corinthians 16:2",
        "explanation": "Set aside what is to be given intentionally for the Lord's work.",
        "startSeconds": 4000
      },
      {
        "heading": "Proportional giving.",
        "scripture": "1 Corinthians 16:2; 2 Corinthians 8:3–5",
        "explanation": "Give in proportion to God's provision rather than measuring everyone's offering by the same amount.",
        "startSeconds": 4362
      },
      {
        "heading": "Practical giving.",
        "scripture": "1 Corinthians 16:3",
        "explanation": "Giving supports actual needs of the church and its ministry to others.",
        "startSeconds": 5302
      }
    ],
    "topics": [
      "Giving",
      "Stewardship",
      "Missions",
      "Church",
      "Faith"
    ]
  },
  {
    "slug": "faith-promise-giving-september-27-2026",
    "videoId": "Zw4AqyUhfoo",
    "title": "Faith Promise Giving",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "2 Corinthians 8:1–11",
    "scriptureBook": "2 Corinthians",
    "date": "2026-09-27",
    "duration": "PT51M7S",
    "sermonStart": 132,
    "description": "In this Sunday school lesson, Pastor Anthony Aiken traces the biblical example of the Macedonian churches and their giving. He teaches that grace empowers believers to give, express love for Christ and keep a voluntary commitment to the work of world evangelism.",
    "points": [
      {
        "heading": "Faith promise giving goes beyond our ability.",
        "scripture": "2 Corinthians 8:1–4",
        "explanation": "The Macedonians willingly gave in the midst of poverty through God's grace.",
        "startSeconds": 1528
      },
      {
        "heading": "Faith promise giving proves our love.",
        "scripture": "2 Corinthians 8:5–8",
        "explanation": "The most important offering is ourselves; from that surrender grows generosity toward others.",
        "startSeconds": 2315
      },
      {
        "heading": "Faith giving involves a promise.",
        "scripture": "2 Corinthians 8:10–11",
        "explanation": "Paul urges believers to follow through on their willing commitment to give.",
        "startSeconds": 2694
      }
    ],
    "topics": [
      "Missions",
      "Giving",
      "Faith",
      "Grace",
      "Sunday school"
    ]
  },
  {
    "slug": "the-joy-of-thinking-of-others-september-23-2026",
    "videoId": "0BD8QcurGXc",
    "title": "The Joy of Thinking of Others",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "Philippians 1:3–8",
    "scriptureBook": "Philippians",
    "date": "2026-09-23",
    "duration": "PT1H12M50S",
    "sermonStart": 1990,
    "description": "In the Joyful Church series, Pastor Anthony Aiken shows how Paul experienced joy while imprisoned by focusing on the Philippian believers. Their fellowship in the gospel, God's continuing work in them and Paul's compassion demonstrate the joy of an others-centered Christian life.",
    "points": [
      {
        "heading": "The joy of cooperation.",
        "scripture": "Philippians 1:3–5",
        "explanation": "True fellowship is partnership in the gospel and its work.",
        "startSeconds": 2418
      },
      {
        "heading": "The joy of completion.",
        "scripture": "Philippians 1:6",
        "explanation": "Trust God to continue and finish the good work He began in believers.",
        "startSeconds": 3295
      },
      {
        "heading": "The joy of compassion.",
        "scripture": "Philippians 1:7–8",
        "explanation": "Carry others in your heart with the love and compassion of Christ.",
        "startSeconds": 3903
      }
    ],
    "topics": [
      "Joy",
      "Fellowship",
      "Christian love",
      "Philippians",
      "Service"
    ]
  },
  {
    "slug": "making-a-difference-september-20-2026",
    "videoId": "Cn5fe1OS8sw",
    "title": "Making a Difference",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "Jude 22–23",
    "scriptureBook": "Jude",
    "date": "2026-09-20",
    "duration": "PT1H33M8S",
    "sermonStart": 2861,
    "description": "Pastor Anthony Aiken challenges believers to respond to the needs of their community with a compassionate heart and active gospel witness. From Jude he explains how love for people and biblical holiness work together in making an eternal difference.",
    "points": [
      {
        "heading": "A change in attitude.",
        "scripture": "Jude 22–23",
        "explanation": "Have compassion for lost people while maintaining holiness and truth.",
        "startSeconds": 3087
      },
      {
        "heading": "A change in activity.",
        "scripture": "Jude 23",
        "explanation": "Compassion must move the believer beyond complacency into practical efforts to share the gospel.",
        "startSeconds": 4055
      },
      {
        "heading": "A change in the aftermath.",
        "scripture": "Jude 22–23",
        "explanation": "Changed hearts and actions can have eternal consequences in the lives of others.",
        "startSeconds": 4730
      }
    ],
    "topics": [
      "Compassion",
      "Evangelism",
      "Holiness",
      "Christian living",
      "Missions"
    ]
  },
  {
    "slug": "what-is-biblical-worship-part-two-september-20-2026",
    "videoId": "DZbT5eoe8k0",
    "title": "What Is Biblical Worship? The Sacrifice of Our Possessions",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "Philippians 4:17–19",
    "scriptureBook": "Philippians",
    "date": "2026-09-20",
    "duration": "PT48M44S",
    "sermonStart": 182,
    "description": "In part two of the Sunday school study of biblical worship, Pastor Anthony Aiken reviews prayer and personal service as spiritual sacrifices, then explains how willingly giving our possessions to God is an act of worship.",
    "points": [
      {
        "heading": "Review: the sacrifice of prayer and our person.",
        "scripture": "Revelation 8:3–4; Romans 12:1",
        "explanation": "Believers offer spiritual sacrifices through prayer and surrendered lives.",
        "startSeconds": 688
      },
      {
        "heading": "The sacrifice of our possessions.",
        "scripture": "Philippians 4:17–19",
        "explanation": "Paul describes the Philippians' support as a sacrifice acceptable to God.",
        "startSeconds": 1110
      },
      {
        "heading": "Sacrificial giving expresses honor and gratitude.",
        "scripture": "Mark 12:41–44; John 12:3–7",
        "explanation": "The widow and Mary's costly offering illustrate worship that values Christ above possessions.",
        "startSeconds": 1476
      },
      {
        "heading": "Give willingly and cheerfully.",
        "scripture": "2 Corinthians 9:7; Exodus 25:1–2",
        "explanation": "The Lord values a willing heart; giving to His work expresses worship.",
        "startSeconds": 2614
      }
    ],
    "topics": [
      "Worship",
      "Giving",
      "Stewardship",
      "Sunday school",
      "Missions"
    ]
  },
  {
    "slug": "the-structure-of-a-joyful-church-september-16-2026",
    "videoId": "EoK29IkRy0o",
    "title": "The Structure of a Joyful Church",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "Philippians 1:1",
    "scriptureBook": "Philippians",
    "date": "2026-09-16",
    "duration": "PT1H8M49S",
    "sermonStart": 1571,
    "description": "Opening the Joyful Church series, Pastor Anthony Aiken examines Paul's greeting to the Philippians. A church marked by joy consists of servants of Christ and saints in Christ, with leaders charged to care for and serve the congregation.",
    "points": [
      {
        "heading": "The character of the church.",
        "scripture": "Philippians 1:1; Matthew 25:21",
        "explanation": "A joyful church consists of servants who recognize Jesus Christ as their Lord.",
        "startSeconds": 1952
      },
      {
        "heading": "The composition of the church.",
        "scripture": "Philippians 1:1; Romans 8:29",
        "explanation": "The church consists of saints, set apart in Christ and being conformed to Him.",
        "startSeconds": 2782
      },
      {
        "heading": "The charge of the church.",
        "scripture": "Philippians 1:1; 1 Timothy 3; Acts 6:1–6",
        "explanation": "Pastors and deacons have responsibilities of leadership and service that help the congregation minister faithfully.",
        "startSeconds": 3451
      }
    ],
    "topics": [
      "Church",
      "Joy",
      "Service",
      "Philippians",
      "Leadership"
    ]
  },
  {
    "slug": "redeeming-the-time-september-13-2026",
    "videoId": "If5fzkqq-fk",
    "title": "Redeeming the Time",
    "speaker": "Jeremy Rowland",
    "speakerRole": "Guest preacher",
    "scripture": "Ephesians 5:15–17",
    "scriptureBook": "Ephesians",
    "date": "2026-09-13",
    "duration": "PT2H34M39S",
    "sermonStart": 5366,
    "description": "At Liberty's 48th anniversary and retirement celebration for Dr. Gary Jackson, guest preacher Jeremy Rowland exhorts believers to redeem the time God has given. The message encourages wise, purposeful and faithful use of each season of life.",
    "points": [
      {
        "heading": "Make wise use of your time.",
        "scripture": "Ephesians 5:15–16; Colossians 4:5",
        "explanation": "Walk wisely, using each day diligently in light of the Lord's will.",
        "startSeconds": 6245
      },
      {
        "heading": "Make full use of your time.",
        "scripture": "Ecclesiastes 9:10; Ephesians 5:16",
        "explanation": "Serve the Lord wholeheartedly with commitment and excellence.",
        "startSeconds": 6690
      },
      {
        "heading": "Make complete use of your time.",
        "scripture": "Ephesians 5:17; Ecclesiastes 3:1",
        "explanation": "Finish the work God has given and embrace the opportunities of the next season of service.",
        "startSeconds": 7133
      }
    ],
    "topics": [
      "Faithfulness",
      "Time",
      "Christian service",
      "Anniversary",
      "Christian living"
    ]
  },
  {
    "slug": "a-voice-for-jesus-and-faithfulness-in-ministry-september-13-2026",
    "videoId": "Xsf3qlqgWBA",
    "title": "A Voice for Jesus and Faithfulness in Ministry",
    "speaker": "Pastor Anthony Aiken and Dr. Don Strange",
    "speakerRole": "Pastor and guest preacher",
    "scripture": "Matthew 3:1–3; 1 Corinthians 3:21–23",
    "scriptureBook": "Matthew",
    "date": "2026-09-13",
    "duration": "PT44M49S",
    "sermonStart": 1018,
    "description": "This anniversary Sunday school recording contains a brief Bible message by Pastor Anthony Aiken on being a voice for Jesus, followed by Dr. Don Strange's exhortation on faithfulness through seasons of church leadership. The distinct messages are grouped here with chapter timestamps rather than duplicated as a recording.",
    "points": [
      {
        "heading": "Pastor Aiken: a voice of solitude.",
        "scripture": "Matthew 3:1–3",
        "explanation": "Spend time with the Lord so that His message can shape your witness.",
        "startSeconds": 1273
      },
      {
        "heading": "Pastor Aiken: a strong voice.",
        "scripture": "Matthew 3:7–12",
        "explanation": "Proclaim God's Word faithfully rather than merely repeating what people want to hear.",
        "startSeconds": 1324
      },
      {
        "heading": "Pastor Aiken: a soul-saving voice.",
        "scripture": "Matthew 3:1–3",
        "explanation": "Point people to Jesus Christ.",
        "startSeconds": 1399
      },
      {
        "heading": "Dr. Don Strange: faithfulness through changing seasons.",
        "scripture": "1 Corinthians 3:21–23",
        "explanation": "Church leaders may change, but God remains constant. Value His servants and remain faithful to His Word.",
        "startSeconds": 1577
      }
    ],
    "topics": [
      "Faithfulness",
      "Evangelism",
      "Church",
      "Leadership",
      "Sunday school",
      "Anniversary"
    ]
  },
  {
    "slug": "founding-of-the-church-at-philippi-september-9-2026",
    "videoId": "Vcgss196fZ4",
    "title": "Founding of the Church at Philippi",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "Acts 16:9–34",
    "scriptureBook": "Acts",
    "date": "2026-09-09",
    "duration": "PT1H17M6S",
    "sermonStart": 1726,
    "description": "Pastor Anthony Aiken introduces the study of Philippians by examining the church's beginnings in Acts 16. Lydia, the enslaved girl and the jailer illustrate the gospel's power to reach people from very different backgrounds without partiality.",
    "points": [
      {
        "heading": "The Lord directs the missionary journey.",
        "scripture": "Acts 16:9–13",
        "explanation": "Paul follows God's leading to Macedonia and shares God's Word wherever people will hear.",
        "startSeconds": 2065
      },
      {
        "heading": "Lydia: an open heart.",
        "scripture": "Acts 16:14–15",
        "explanation": "The Lord opens a woman's heart to the gospel, and her household receives Paul's ministry.",
        "startSeconds": 2522
      },
      {
        "heading": "The young woman: freedom from bondage.",
        "scripture": "Acts 16:16–18",
        "explanation": "God's power delivers a woman in bondage; the preacher notes the gospel is for people regardless of social standing.",
        "startSeconds": 2698
      },
      {
        "heading": "The Philippian jailer: salvation through faith.",
        "scripture": "Acts 16:25–34",
        "explanation": "Paul shares the gospel after the earthquake, and the jailer and household respond with faith.",
        "startSeconds": 3161
      }
    ],
    "topics": [
      "Missions",
      "Church",
      "Acts",
      "Philippians",
      "Salvation",
      "Evangelism"
    ]
  },
  {
    "slug": "finishing-by-faith-september-6-2026",
    "videoId": "kwemORKgEDE",
    "title": "Finishing by Faith",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "Hebrews 11:7",
    "scriptureBook": "Hebrews",
    "date": "2026-09-06",
    "duration": "PT1H31M34S",
    "sermonStart": 2146,
    "description": "Pastor Anthony Aiken preaches about a faith that finishes, drawing from Noah's example in Hebrews 11. Faith accepts God's revealed Word, continues in obedient action and seeks His approval even when outward results are not what we might expect.",
    "points": [
      {
        "heading": "Commence with acceptance.",
        "scripture": "Hebrews 11:7; Romans 10:17",
        "explanation": "Noah received God's warning by faith; biblical faith begins with accepting God's Word.",
        "startSeconds": 2744
      },
      {
        "heading": "Continue with action.",
        "scripture": "Hebrews 11:7; James 2:14–19",
        "explanation": "Living faith responds through obedient action; continue faithfully with the work God gives.",
        "startSeconds": 3195
      },
      {
        "heading": "Complete with approval.",
        "scripture": "Hebrews 11:7",
        "explanation": "Noah's faithfulness is measured by God's approval rather than the world's response.",
        "startSeconds": 3662
      }
    ],
    "topics": [
      "Faith",
      "Faithfulness",
      "Obedience",
      "Hebrews",
      "Perseverance"
    ]
  },
  {
    "slug": "what-is-biblical-worship-part-one-september-6-2026",
    "videoId": "wJjGwU4pZGU",
    "title": "What Is Biblical Worship? Prayer and Our Person",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "Genesis 22:5; Revelation 1:5–6",
    "scriptureBook": "Genesis",
    "date": "2026-09-06",
    "duration": "PT48M21S",
    "sermonStart": 249,
    "description": "Pastor Anthony Aiken begins a Sunday school study on biblical worship. He explains that worship goes beyond music: believers are priestly servants who recognize God's worth through spiritual sacrifices, particularly their prayers and surrendered lives.",
    "points": [
      {
        "heading": "The meaning of worship.",
        "scripture": "Genesis 22:5",
        "explanation": "Abraham's act of worship illustrates honoring God through willing obedience and sacrifice.",
        "startSeconds": 608
      },
      {
        "heading": "Believers as priests.",
        "scripture": "Revelation 1:5–6; 1 Peter 2:9",
        "explanation": "Christ has made believers a royal priesthood who can offer spiritual sacrifices.",
        "startSeconds": 1158
      },
      {
        "heading": "The sacrifice of our prayers.",
        "scripture": "Revelation 8:3–4",
        "explanation": "Prayer is worship because it expresses dependence upon and the value of God.",
        "startSeconds": 1503
      },
      {
        "heading": "The sacrifice of our person.",
        "scripture": "Romans 12:1; Philippians 2:17",
        "explanation": "Offer your body and service to God as a living sacrifice.",
        "startSeconds": 2138
      }
    ],
    "topics": [
      "Worship",
      "Prayer",
      "Service",
      "Sunday school",
      "Christian living"
    ]
  },
  {
    "slug": "positive-power-of-the-tongue-september-2-2026",
    "videoId": "8lbOtVoZY2U",
    "title": "Positive Power of the Tongue",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "James 3:9–12",
    "scriptureBook": "James",
    "date": "2026-09-02",
    "duration": "PT44M48S",
    "sermonStart": 959,
    "description": "Concluding the study of James 3, Pastor Anthony Aiken explains the positive power of speech. Believers can honor God, refresh others and give spiritually nourishing words; the condition of the heart is revealed by the words we speak.",
    "points": [
      {
        "heading": "Speech which is reverential.",
        "scripture": "James 3:9–10",
        "explanation": "Bless God and speak consistently with reverence rather than cursing others made in His image.",
        "startSeconds": 1216
      },
      {
        "heading": "Speech which is rejuvenating.",
        "scripture": "James 3:11–12; Proverbs 18:4",
        "explanation": "Like fresh water, words can refresh the weary and restore courage.",
        "startSeconds": 1575
      },
      {
        "heading": "Speech which is enriching.",
        "scripture": "James 3:12; Proverbs 12:18; Colossians 4:6",
        "explanation": "Like nourishing fruit, words can strengthen, teach and edify others.",
        "startSeconds": 2114
      }
    ],
    "topics": [
      "Speech",
      "James",
      "Encouragement",
      "Christian living",
      "Wisdom"
    ]
  },
  {
    "slug": "heaven-a-prepared-place-for-a-prepared-people-october-3-2026",
    "videoId": "yltvCLJKVu8",
    "title": "Heaven: A Prepared Place for a Prepared People",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Pastor Emeritus",
    "scripture": "John 14:1–6",
    "scriptureBook": "John",
    "date": "2026-10-03",
    "duration": "PT1H53S",
    "sermonStart": 2355,
    "description": "During a public homegoing service, Pastor Emeritus Dr. Gary Jackson preached a distinct gospel message about heaven from John 14. This archive entry indexes only the biblical sermon, beginning at the Scripture reading, rather than the personal memorial tributes.",
    "points": [
      {
        "heading": "Heaven is a real place.",
        "scripture": "John 14:2–3; 2 Corinthians 5:1, 8",
        "explanation": "Jesus promises an eternal dwelling place prepared for believers.",
        "startSeconds": 2593
      },
      {
        "heading": "Heaven is where God dwells.",
        "scripture": "John 14:2; 1 Kings 8:30",
        "explanation": "God's presence is central to the promise of heaven.",
        "startSeconds": 2857
      },
      {
        "heading": "Heaven is where you can live eternally.",
        "scripture": "John 14:6; John 3:16",
        "explanation": "Eternal life with God is offered through personal faith in Jesus Christ.",
        "startSeconds": 3124
      }
    ],
    "topics": [
      "Heaven",
      "Salvation",
      "Eternal life",
      "Hope",
      "Gospel"
    ]
  },
  {
    "slug": "the-destructive-power-of-the-tongue-august-26-2026",
    "videoId": "h9jrNLgE8bo",
    "title": "The Destructive Power of the Tongue",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "James 3:5–8",
    "scriptureBook": "James",
    "date": "2026-08-26",
    "sermonStart": 1631,
    "description": "Pastor Anthony Aiken explains how words can destroy far more quickly than they build. James compares the tongue to fire, untamed animals and deadly poison, showing why believers need God's help to govern their speech.",
    "points": [
      {
        "heading": "The power of fire.",
        "scripture": "James 3:5–6",
        "explanation": "A careless word can spread harm far beyond its original setting; use speech with the respect and caution fire demands.",
        "startSeconds": 1876
      },
      {
        "heading": "The passion of brute beasts.",
        "scripture": "James 3:7–8",
        "explanation": "Human beings can train powerful animals but cannot master the tongue by human effort alone.",
        "startSeconds": 2304
      },
      {
        "heading": "The poison of the tongue.",
        "scripture": "James 3:8",
        "explanation": "Words may cause lasting spiritual and relational damage; consider what you say and why.",
        "startSeconds": 3054
      }
    ],
    "topics": [
      "Speech",
      "Wisdom",
      "Christian living"
    ]
  },
  {
    "slug": "how-to-live-debt-free-august-23-2026",
    "videoId": "NW5HeIKnpDQ",
    "title": "How to Live Debt Free",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "Matthew 6:12, 14–15",
    "scriptureBook": "Matthew",
    "date": "2026-08-23",
    "sermonStart": 2217,
    "description": "Using the Lord's Prayer, Pastor Anthony Aiken distinguishes financial debt from the spiritual and relational debts that burden people. He urges believers to see their own need of forgiveness and extend the grace they receive to others.",
    "points": [
      {
        "heading": "Evaluate your great problem.",
        "scripture": "Matthew 6:12; Romans 3:23",
        "explanation": "Before focusing on the wrongs others have committed, recognize your own sin and indebtedness to God.",
        "startSeconds": 2685
      },
      {
        "heading": "Seek God's pardon.",
        "scripture": "Matthew 6:12",
        "explanation": "Christ provides forgiveness for sin; turn to Him rather than trying to pay the debt yourself.",
        "startSeconds": 3165
      },
      {
        "heading": "Extend grace to people.",
        "scripture": "Matthew 6:12, 14–15",
        "explanation": "Forgive those who have wronged you rather than remaining in bondage to resentment.",
        "startSeconds": 3910
      }
    ],
    "topics": [
      "Forgiveness",
      "Prayer",
      "Grace",
      "Relationships"
    ]
  },
  {
    "slug": "using-what-youve-got-august-23-2026",
    "videoId": "klhgCbBeCK4",
    "title": "Using What You've Got",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "Judges 3:7–31",
    "scriptureBook": "Judges",
    "date": "2026-08-23",
    "sermonStart": 241,
    "description": "In this Bible study, Pastor Anthony Aiken examines Othniel, Ehud and Shamgar to challenge Christians to serve with the resources and abilities God has given them instead of offering excuses.",
    "points": [
      {
        "heading": "A man with the ultimate might.",
        "scripture": "Judges 3:7–11",
        "explanation": "Othniel illustrates that the decisive resource for God's work is the Lord's enabling power.",
        "startSeconds": 542
      },
      {
        "heading": "A man with a unique method.",
        "scripture": "Judges 3:12–30",
        "explanation": "Ehud's distinctive abilities remind believers that God can use the particular gifts each person brings.",
        "startSeconds": 1393
      },
      {
        "heading": "A man with an unusual material.",
        "scripture": "Judges 3:31",
        "explanation": "Shamgar used what was available to him, demonstrating that ordinary resources can be useful in God's service.",
        "startSeconds": 2092
      }
    ],
    "topics": [
      "Service",
      "Spiritual gifts",
      "Judges",
      "Sunday school"
    ]
  },
  {
    "slug": "a-warning-label-for-the-tongue-august-19-2026",
    "videoId": "vELj4RwRo-w",
    "title": "A Warning Label for the Tongue",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "James 3:1–4",
    "scriptureBook": "James",
    "date": "2026-08-19",
    "sermonStart": 2138,
    "description": "Continuing the study of James, Pastor Anthony Aiken considers the responsibilities attached to teaching and speaking. From the examples of a bit and a ship's rudder, he shows how small words can exert great influence.",
    "points": [
      {
        "heading": "A warning about position.",
        "scripture": "James 3:1",
        "explanation": "Those who teach or influence others must take the responsibility of their words seriously.",
        "startSeconds": 2323
      },
      {
        "heading": "A warning about passion.",
        "scripture": "James 3:2–3",
        "explanation": "Control emotional reactions rather than letting the tongue direct the rest of one's conduct.",
        "startSeconds": 2992
      },
      {
        "heading": "A warning about pressure.",
        "scripture": "James 3:4",
        "explanation": "Even in difficult circumstances, words can steer people toward or away from godly responses.",
        "startSeconds": 3620
      }
    ],
    "topics": [
      "Speech",
      "Wisdom",
      "Leadership",
      "James"
    ]
  },
  {
    "slug": "first-samuel-saul-and-the-early-life-of-david-august-16-2026",
    "videoId": "e0rhtVJtaMs",
    "title": "First Samuel: Saul and the Early Life of David",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Pastor Emeritus",
    "scripture": "1 Samuel 8–31",
    "scriptureBook": "1 Samuel",
    "date": "2026-08-16",
    "sermonStart": 301,
    "description": "In the second installment of his First Samuel survey, Dr. Gary Jackson traces Israel's first king, Saul, and the rise of David, contrasting disobedience and jealousy with a willingness to be used by God.",
    "points": [
      {
        "heading": "Saul is chosen as Israel's first king.",
        "scripture": "1 Samuel 8–10",
        "explanation": "Israel demands a king and Saul is selected and anointed.",
        "startSeconds": 447
      },
      {
        "heading": "Saul's disobedience and downfall.",
        "scripture": "1 Samuel 13; 15; 18–19",
        "explanation": "Saul's early promise gives way to disobedience, rejection and jealousy of David.",
        "startSeconds": 1053
      },
      {
        "heading": "The early life of David.",
        "scripture": "1 Samuel 16–31",
        "explanation": "God raises David up amid opposition; his early years show the importance of a heart yielded to God.",
        "startSeconds": 1631
      }
    ],
    "topics": [
      "Sunday school",
      "Bible survey",
      "David",
      "Obedience"
    ]
  },
  {
    "slug": "christians-can-overcome-bitterness-august-12-2026",
    "videoId": "_kMpgw3oc_Y",
    "title": "Christians Can Overcome Bitterness",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Pastor Emeritus",
    "scripture": "Hebrews 12:15–17",
    "scriptureBook": "Hebrews",
    "date": "2026-08-12",
    "sermonStart": 1896,
    "description": "Dr. Gary Jackson teaches that bitterness can take root unnoticed and harm both the individual and others. Hebrews 12 provides a warning and a biblical remedy through repentance and forgiveness.",
    "points": [
      {
        "heading": "The root of bitterness.",
        "scripture": "Hebrews 12:15",
        "explanation": "Recognize and address bitterness before it grows and affects the people around you.",
        "startSeconds": 2222
      },
      {
        "heading": "The result of bitterness.",
        "scripture": "Hebrews 12:15–16",
        "explanation": "Bitterness defiles others and can cause choices that sacrifice spiritual blessings.",
        "startSeconds": 2769
      },
      {
        "heading": "The remedy for bitterness.",
        "scripture": "Hebrews 12:17; Matthew 6:15",
        "explanation": "Repent and forgive rather than allowing resentment to harden into a destructive pattern.",
        "startSeconds": 3090
      }
    ],
    "topics": [
      "Forgiveness",
      "Bitterness",
      "Christian living",
      "Relationships"
    ]
  },
  {
    "slug": "first-samuel-the-life-and-ministry-of-samuel-august-9-2026",
    "videoId": "G8s_bI9d_do",
    "title": "First Samuel: The Life and Ministry of Samuel",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Pastor Emeritus",
    "scripture": "1 Samuel 1–7",
    "scriptureBook": "1 Samuel",
    "date": "2026-08-09",
    "sermonStart": 433,
    "description": "Beginning a survey of First Samuel, Dr. Gary Jackson examines Samuel's early life, service in the tabernacle and ministry of leading Israel to return to the Lord.",
    "points": [
      {
        "heading": "Samuel was prayed for by his mother.",
        "scripture": "1 Samuel 1",
        "explanation": "Hannah's faith and prayer are foundational to Samuel's dedication to God.",
        "startSeconds": 806
      },
      {
        "heading": "Samuel was raised up in the tabernacle.",
        "scripture": "1 Samuel 2–4",
        "explanation": "Samuel learns to serve and hear God's voice even as Israel faces spiritual failure.",
        "startSeconds": 1067
      },
      {
        "heading": "Samuel brings revival to Israel.",
        "scripture": "1 Samuel 7:3–13",
        "explanation": "Samuel calls Israel to put away idols and return to wholehearted worship of the Lord.",
        "startSeconds": 1714
      }
    ],
    "topics": [
      "Bible survey",
      "Sunday school",
      "Prayer",
      "Revival"
    ]
  },
  {
    "slug": "no-spare-parts-august-5-2026",
    "videoId": "dobLfpyNCF0",
    "title": "No Spare Parts",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "1 Corinthians 12:4–27",
    "scriptureBook": "1 Corinthians",
    "date": "2026-08-05",
    "sermonStart": 2134,
    "description": "Pastor Anthony Aiken explains that every believer has a meaningful place in the church. Through Paul's illustration of the body of Christ, he challenges members to submit to the Lord, cooperate and appreciate one another.",
    "points": [
      {
        "heading": "A body of unity.",
        "scripture": "1 Corinthians 12:4–13; Colossians 1:18",
        "explanation": "Different members belong to one body under Christ and must submit to His leadership.",
        "startSeconds": 2464
      },
      {
        "heading": "A body of diversity.",
        "scripture": "1 Corinthians 12:4–12",
        "explanation": "Different gifts and abilities are intended to work together rather than compete.",
        "startSeconds": 3345
      },
      {
        "heading": "A body of necessity.",
        "scripture": "1 Corinthians 12:14–27",
        "explanation": "Every member matters and needs the other members; appreciate those who serve differently.",
        "startSeconds": 3988
      }
    ],
    "topics": [
      "Church",
      "Spiritual gifts",
      "Unity",
      "Service"
    ]
  },
  {
    "slug": "having-your-strength-renewed-august-2-2026",
    "videoId": "u7c1V-16Un4",
    "title": "Having Your Strength Renewed",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "Isaiah 40:28–31",
    "scriptureBook": "Isaiah",
    "date": "2026-08-02",
    "sermonStart": 2390,
    "description": "Pastor Anthony Aiken offers biblical help for feeling overwhelmed by stress, circumstances and responsibilities. Isaiah 40 points believers to God's inexhaustible strength and teaches them to depend on His provision while waiting on Him.",
    "points": [
      {
        "heading": "Remember His strength.",
        "scripture": "Isaiah 40:28",
        "explanation": "Recall God's limitless power and wisdom when your own circumstances feel overwhelming.",
        "startSeconds": 2618
      },
      {
        "heading": "Receive His supply.",
        "scripture": "Isaiah 40:29–30; 2 Corinthians 12:9",
        "explanation": "God gives strength to the weak; surrender self-reliance and trust Him to supply what is needed.",
        "startSeconds": 3617
      },
      {
        "heading": "Wait upon the Lord.",
        "scripture": "Isaiah 40:31",
        "explanation": "Waiting is active dependence on God, attentively following His leadership and serving as He directs.",
        "startSeconds": 4433
      }
    ],
    "topics": [
      "Faith",
      "Strength",
      "Encouragement",
      "Stress"
    ]
  },
  {
    "slug": "the-book-of-ruth-the-family-return-and-promises-august-2-2026",
    "videoId": "DOLjfi_nlFs",
    "title": "The Book of Ruth: The Family, Return and Promises",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Pastor Emeritus",
    "scripture": "Ruth 1–4",
    "scriptureBook": "Ruth",
    "date": "2026-08-02",
    "sermonStart": 210,
    "description": "Dr. Gary Jackson surveys Ruth, showing how God worked through Naomi's family, Ruth's return to Bethlehem and her marriage to Boaz to fulfill His promises in the line of the Messiah.",
    "points": [
      {
        "heading": "The family.",
        "scripture": "Ruth 1:1–18",
        "explanation": "Naomi suffers loss, yet Ruth remains committed to her and to the God of Israel.",
        "startSeconds": 443
      },
      {
        "heading": "The return.",
        "scripture": "Ruth 1:19–4:13",
        "explanation": "Ruth and Naomi return to Bethlehem, where God provides through Boaz, the kinsman-redeemer.",
        "startSeconds": 1044
      },
      {
        "heading": "The promises.",
        "scripture": "Ruth 4:14–22; Genesis 3:15; Matthew 1:5–6",
        "explanation": "The genealogy illustrates God's faithfulness to His promise of a Redeemer.",
        "startSeconds": 1599
      }
    ],
    "topics": [
      "Bible survey",
      "Sunday school",
      "Ruth",
      "Redemption"
    ]
  },
  {
    "slug": "christians-can-overcome-discouragement-july-29-2026",
    "videoId": "RWanwWeLyVA",
    "title": "Christians Can Overcome Discouragement",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Pastor Emeritus",
    "scripture": "1 Kings 19:1–18",
    "scriptureBook": "1 Kings",
    "date": "2026-07-29",
    "sermonStart": 1528,
    "description": "Dr. Gary Jackson considers Elijah's discouragement after a great victory, identifying when discouragement tends to occur, the things that deepen it, and God's provision of peace, perspective and purpose.",
    "points": [
      {
        "heading": "The timing of discouragement.",
        "scripture": "1 Kings 17:1; 18:1; 19:1–4",
        "explanation": "Discouragement may follow prolonged struggles or even substantial victories; recognize vulnerability when it comes.",
        "startSeconds": 1940
      },
      {
        "heading": "The tools of discouragement.",
        "scripture": "1 Kings 19:2–10",
        "explanation": "Elijah faced attacks, isolation and anguish; these can distort our understanding of our circumstances.",
        "startSeconds": 2734
      },
      {
        "heading": "The treatment for discouragement.",
        "scripture": "1 Kings 19:5–18",
        "explanation": "Receive God's care and peace, regain a godly perspective and pursue the purpose He provides.",
        "startSeconds": 3224
      }
    ],
    "topics": [
      "Encouragement",
      "Discouragement",
      "Faith",
      "Christian living"
    ]
  },
  {
    "slug": "help-im-stuck-july-26-2026",
    "videoId": "-z1kszvlcIg",
    "title": "Help! I'm Stuck",
    "speaker": "Evangelist Rob Watkins",
    "speakerRole": "Evangelist",
    "scripture": "Philippians 3:6–14",
    "scriptureBook": "Philippians",
    "date": "2026-07-26",
    "sermonStart": 3130,
    "description": "Evangelist Rob Watkins explains how Christ changes the way believers relate to their unchangeable past, uncertain future and sometimes mundane present. Knowing Christ gives the present meaning, redeems the past and secures the future.",
    "points": [
      {
        "heading": "The past is unchangeable.",
        "scripture": "Philippians 3:6–8, 13",
        "explanation": "Paul's former life was real, but it did not have to determine how he would live for Christ.",
        "startSeconds": 3585
      },
      {
        "heading": "The future is uncertain.",
        "scripture": "Philippians 3:13–14; Proverbs 27:1",
        "explanation": "We cannot control tomorrow; look forward with faithful dependence on the Lord.",
        "startSeconds": 3668
      },
      {
        "heading": "The present can be mundane.",
        "scripture": "Psalm 73; Philippians 3:10",
        "explanation": "Daily routine loses meaning when our focus leaves God.",
        "startSeconds": 3726
      },
      {
        "heading": "The hinge: Jesus changes everything.",
        "scripture": "Philippians 3:10, 13–14",
        "explanation": "Knowing, loving and serving Christ elevates the present, redeems the past and secures the future.",
        "startSeconds": 3914
      }
    ],
    "topics": [
      "Faith",
      "Purpose",
      "Hope",
      "Christian living"
    ]
  },
  {
    "slug": "jesus-our-substitute-sharing-the-gospel-with-children-july-26-2026",
    "videoId": "QYY42FlTx_I",
    "title": "Jesus Our Substitute: Sharing the Gospel with Children",
    "speaker": "Evangelist Rob Watkins",
    "speakerRole": "Evangelist",
    "scripture": "Romans 5:6–8",
    "scriptureBook": "Romans",
    "date": "2026-07-26",
    "sermonStart": 1055,
    "description": "In a Sunday school lesson for explaining the gospel to children, Evangelist Rob Watkins uses everyday illustrations and the repeated word 'for' in Romans 5 to clarify that Jesus died in our place.",
    "points": [
      {
        "heading": "Christ was available.",
        "scripture": "Romans 5:6",
        "explanation": "Christ was there to meet a need that sinners could never meet for themselves.",
        "startSeconds": 1757
      },
      {
        "heading": "Christ was willing.",
        "scripture": "Romans 5:6; Hebrews 12:2",
        "explanation": "Jesus willingly went to the cross for sinners.",
        "startSeconds": 1807
      },
      {
        "heading": "Christ was qualified.",
        "scripture": "Romans 5:8; Hebrews 4:15",
        "explanation": "Only the sinless Son of God could take the place of sinners.",
        "startSeconds": 1913
      },
      {
        "heading": "Christ came at the right place and time.",
        "scripture": "Romans 5:6, 8",
        "explanation": "At the appointed time, Christ died for the ungodly, demonstrating God's love and opening the way of salvation.",
        "startSeconds": 1966
      }
    ],
    "topics": [
      "Gospel",
      "Salvation",
      "Evangelism",
      "Children",
      "Sunday school"
    ]
  },
  {
    "slug": "christians-can-overcome-injustice-july-22-2026",
    "videoId": "X-gCaj8S_G4",
    "title": "Christians Can Overcome Injustice",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Pastor Emeritus",
    "scripture": "Genesis 37:3–4; 50:19–21",
    "scriptureBook": "Genesis",
    "date": "2026-07-22",
    "sermonStart": 2278,
    "description": "From Joseph's experiences, Dr. Gary Jackson addresses the reality and roots of injustice, then shows how believers can respond faithfully without allowing mistreatment to control their lives.",
    "points": [
      {
        "heading": "The reality of injustice.",
        "scripture": "Genesis 37:3–4",
        "explanation": "Joseph's family experienced unfairness, including favoritism and hatred. Injustice is a real part of a fallen world.",
        "startSeconds": 2838
      },
      {
        "heading": "The roots of injustice.",
        "scripture": "Genesis 37:5–11",
        "explanation": "Unfairness can grow from envy, pride and family conflict. Recognize the attitudes that contribute to it.",
        "startSeconds": 3135
      },
      {
        "heading": "The response to injustice.",
        "scripture": "Genesis 50:19–21; Romans 12:19",
        "explanation": "Take responsibility for your response, trust God's providence and leave vengeance to Him.",
        "startSeconds": 3653
      }
    ],
    "topics": [
      "Forgiveness",
      "Injustice",
      "Joseph",
      "Faith"
    ]
  },
  {
    "slug": "investing-time-for-eternity-july-19-2026",
    "videoId": "f9p7ydJje1M",
    "title": "Investing Time for Eternity",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "James 4:13–17",
    "scriptureBook": "James",
    "date": "2026-07-19",
    "sermonStart": 2416,
    "description": "Pastor Anthony Aiken explains that being busy is not the same as investing life wisely. James 4 reminds believers that life is brief, plans are uncertain and the will of God gives time eternal significance.",
    "points": [
      {
        "heading": "An unwise procedure in life.",
        "scripture": "James 4:13; Matthew 6:24",
        "explanation": "Planning for profit or success while leaving God out can make even productive activity spiritually wasteful.",
        "startSeconds": 2834
      },
      {
        "heading": "An uncertain part of life.",
        "scripture": "James 4:14; Proverbs 27:1",
        "explanation": "Life is a vapor; tomorrow is not promised and time cannot be recovered.",
        "startSeconds": 3396
      },
      {
        "heading": "The urgent priority of life.",
        "scripture": "James 4:15–17",
        "explanation": "Invest the limited time God gives in His will and purposes instead of only temporary accomplishments.",
        "startSeconds": 3890
      }
    ],
    "topics": [
      "Time",
      "Stewardship",
      "Purpose",
      "Christian living"
    ]
  },
  {
    "slug": "the-book-of-judges-apostasy-appointment-and-appendices-july-19-2026",
    "videoId": "TmmFhg04C08",
    "title": "The Book of Judges: Apostasy, Appointment and Appendices",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Pastor Emeritus",
    "scripture": "Judges 1–21",
    "scriptureBook": "Judges",
    "date": "2026-07-19",
    "sermonStart": 466,
    "description": "Dr. Gary Jackson surveys Judges, explaining Israel's recurring pattern of turning away from God, suffering consequences and receiving a deliverer. He concludes by examining the consequences of doing what seemed right in one's own eyes.",
    "points": [
      {
        "heading": "The apostasy.",
        "scripture": "Judges 1:1–2:5",
        "explanation": "Israel's incomplete obedience opened the way to compromise and idolatry.",
        "startSeconds": 610
      },
      {
        "heading": "The appointment of the judges.",
        "scripture": "Judges 2:6–16:31",
        "explanation": "The Lord repeatedly raised deliverers as the people cried out in distress.",
        "startSeconds": 1016
      },
      {
        "heading": "The appendices.",
        "scripture": "Judges 17–21",
        "explanation": "The concluding accounts demonstrate the destructive consequences of spiritual disorder and self-directed living.",
        "startSeconds": 2550
      }
    ],
    "topics": [
      "Bible survey",
      "Sunday school",
      "Judges",
      "Obedience"
    ]
  },
  {
    "slug": "reaching-your-potential-july-15-2026",
    "videoId": "ey0AVHZznDI",
    "title": "Reaching Your Potential",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Pastor",
    "scripture": "Joshua 17:7–18",
    "scriptureBook": "Joshua",
    "date": "2026-07-15",
    "sermonStart": 1640,
    "description": "Pastor Anthony Aiken challenges believers to make full use of what God has entrusted to them, drawing spiritual lessons from the tribe of Manasseh's failure to possess all that was available to it.",
    "points": [
      {
        "heading": "Execute the enemy.",
        "scripture": "Joshua 17:12–13; 1 Corinthians 6:12",
        "explanation": "Deal with the sins and distractions that keep you from serving God wholeheartedly.",
        "startSeconds": 2115
      },
      {
        "heading": "Eliminate excuses.",
        "scripture": "Joshua 17:14–16",
        "explanation": "Take responsibility for using the resources God has already given, rather than blaming circumstances.",
        "startSeconds": 2755
      },
      {
        "heading": "Elevate your expansion.",
        "scripture": "Joshua 17:17–18",
        "explanation": "Move beyond self-imposed limits and be willing to do the work God has placed before you.",
        "startSeconds": 3155
      }
    ],
    "topics": [
      "Purpose",
      "Service",
      "Spiritual growth",
      "Joshua"
    ]
  },
  {
    "slug": "the-christian-has-the-power-to-forgive-july-8-2026",
    "videoId": "kdjVjfQoznI",
    "title": "The Christian Has the Power to Forgive",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Ephesians 4:31–32",
    "scriptureBook": "Ephesians",
    "date": "2026-07-08",
    "sermonStart": 1648,
    "description": "Founding Pastor Dr. Gary Jackson explains that Christian forgiveness flows from God's forgiveness of our own sin, Christ's example and the grace He provides to believers.",
    "points": [
      {
        "heading": "The power to forgive comes from being forgiven.",
        "scripture": "Ephesians 4:32; Matthew 18:23–35",
        "explanation": "Remember the mercy God has shown you when someone else has wronged you.",
        "startSeconds": 1915
      },
      {
        "heading": "The power to forgive comes from Jesus' example.",
        "scripture": "Luke 15:2; Luke 23:34",
        "explanation": "Follow Christ's example of compassion and forgiveness, even toward those who oppose Him.",
        "startSeconds": 2490
      },
      {
        "heading": "The power to forgive comes from God's grace.",
        "scripture": "Ephesians 4:32",
        "explanation": "Depend on the grace of God to forgive others rather than relying solely on your own strength.",
        "startSeconds": 2787
      }
    ],
    "topics": [
      "Forgiveness",
      "Grace",
      "Relationships",
      "Christian living"
    ]
  },
  {
    "slug": "god-made-america-great-july-5-2026",
    "videoId": "Rlbwi2BkDjc",
    "title": "God Made America Great",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Job 12:23",
    "scriptureBook": "Job",
    "date": "2026-07-05",
    "sermonStart": 1980,
    "description": "In this Independence Day message, Founding Pastor Dr. Gary Jackson presents a biblical perspective on God's sovereignty over nations. He calls listeners to recognize God's authority, seek His blessing, take seriously His judgment and pursue gospel witness.",
    "points": [
      {
        "heading": "God is sovereign over America.",
        "scripture": "Job 12:23",
        "explanation": "Recognize that the Lord is sovereign over nations and human history.",
        "startSeconds": 2250
      },
      {
        "heading": "God instituted America's government.",
        "scripture": "Romans 13:1",
        "explanation": "Remember God's authority over civil government and the responsibilities it entails.",
        "startSeconds": 2465
      },
      {
        "heading": "God blessed America.",
        "scripture": "Deuteronomy 28:10–14",
        "explanation": "The preacher emphasizes gratitude for God's blessings and the importance of obedience.",
        "startSeconds": 2689
      },
      {
        "heading": "God will judge America.",
        "scripture": "Psalm 75:6–7",
        "explanation": "Do not take God's blessing for granted; nations remain accountable to Him.",
        "startSeconds": 3029
      },
      {
        "heading": "God has a purpose for America.",
        "scripture": "Matthew 28:19–20",
        "explanation": "Use the opportunities God gives to spread the gospel and serve Christ.",
        "startSeconds": 3241
      }
    ],
    "topics": [
      "Independence Day",
      "God's sovereignty",
      "Gospel",
      "Christian living"
    ]
  },
  {
    "slug": "the-christian-should-love-their-enemies-july-1-2026",
    "videoId": "6CjKFmMj4mY",
    "title": "The Christian Should Love Their Enemies",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Matthew 5:43–48",
    "scriptureBook": "Matthew",
    "date": "2026-07-01",
    "sermonStart": 1627,
    "description": "Founding Pastor Dr. Gary Jackson teaches from the Sermon on the Mount why Christians should love those who oppose them and how that love is expressed in blessing, doing good and prayer.",
    "points": [
      {
        "heading": "God commands it.",
        "scripture": "Matthew 5:43–44",
        "explanation": "Jesus commands His followers to love their enemies rather than respond with hatred.",
        "startSeconds": 1885
      },
      {
        "heading": "God expects it.",
        "scripture": "Matthew 5:44–45",
        "explanation": "Bless those who curse you, do good and pray for those who mistreat you.",
        "startSeconds": 2319
      },
      {
        "heading": "God rewards it.",
        "scripture": "Matthew 5:45–48",
        "explanation": "Living in the Father's love goes beyond loving only those who love us in return.",
        "startSeconds": 2993
      }
    ],
    "topics": [
      "Love",
      "Forgiveness",
      "Relationships",
      "Sermon on the Mount"
    ]
  },
  {
    "slug": "the-believer-who-stays-focused-on-his-purpose-will-be-rewarded-part-2-june-28-2026",
    "videoId": "qlBSH56SjMQ",
    "title": "The Believer Who Stays Focused on His Purpose Will Be Rewarded (Part 2)",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Hebrews 6:9–12, 18–20",
    "scriptureBook": "Hebrews",
    "date": "2026-06-28",
    "sermonStart": 2395,
    "description": "Dr. Gary Jackson continues his Hebrews series with three ways believers can remain focused on God's purpose and persevere until Christ returns: doing God's will, trusting His promises and making Christ their anchor.",
    "points": [
      {
        "heading": "Doing God's will.",
        "scripture": "Hebrews 6:12",
        "explanation": "Be diligent rather than slothful, following the example of those who inherit God's promises through faith and patience.",
        "startSeconds": 3165
      },
      {
        "heading": "Continuing in God's promises.",
        "scripture": "Hebrews 6:18",
        "explanation": "God cannot lie; His promises give believers encouragement and refuge as they continue serving Him.",
        "startSeconds": 3632
      },
      {
        "heading": "Making Christ their anchor.",
        "scripture": "Hebrews 6:19–20",
        "explanation": "Christ, our high priest, is the sure and steadfast anchor that enables us to remain faithful.",
        "startSeconds": 4160
      }
    ],
    "topics": [
      "Faithfulness",
      "Purpose",
      "Hope",
      "Hebrews"
    ]
  },
  {
    "slug": "the-book-of-joshua-crossing-conquering-and-dividing-the-land-june-28-2026",
    "videoId": "UCEdluV6Qpc",
    "title": "The Book of Joshua: Crossing, Conquering and Dividing the Land",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Joshua 1–24",
    "scriptureBook": "Joshua",
    "date": "2026-06-28",
    "sermonStart": 582,
    "description": "This Bible survey traces Joshua's leadership of Israel from crossing the Jordan through the conquest and division of Canaan, underscoring God's faithfulness and the call to obey Him.",
    "points": [
      {
        "heading": "The crossing of the Jordan River.",
        "scripture": "Joshua 1–5",
        "explanation": "God commissions Joshua, leads Israel across the Jordan and calls His people to trust and obey Him.",
        "startSeconds": 981
      },
      {
        "heading": "The conquering of the land.",
        "scripture": "Joshua 6–12",
        "explanation": "Jericho, the sin at Ai and subsequent battles demonstrate the importance of following God's instructions.",
        "startSeconds": 1969
      },
      {
        "heading": "The dividing of the land.",
        "scripture": "Joshua 13–24",
        "explanation": "Israel receives its inheritance and Joshua calls the people to serve the Lord faithfully.",
        "startSeconds": 2328
      }
    ],
    "topics": [
      "Bible survey",
      "Sunday school",
      "Joshua",
      "Obedience"
    ]
  },
  {
    "slug": "your-bad-days-can-be-good-days-june-24-2026",
    "videoId": "wvhLS0di-BM",
    "title": "Your Bad Days Can Be Good Days",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "1 Peter 3:10–12",
    "scriptureBook": "1 Peter",
    "date": "2026-06-24",
    "sermonStart": 1464,
    "description": "Dr. Gary Jackson explains four practical biblical responses that help a Christian face difficult days without surrendering to negativity, harmful speech or quarrels.",
    "points": [
      {
        "heading": "Be positive.",
        "scripture": "1 Peter 3:10",
        "explanation": "Love life and seek what is good even when circumstances are difficult.",
        "startSeconds": 1709
      },
      {
        "heading": "Be quiet.",
        "scripture": "1 Peter 3:10",
        "explanation": "Refrain from evil speech and resist the urge to complain or speak deceitfully.",
        "startSeconds": 1940
      },
      {
        "heading": "Be good.",
        "scripture": "1 Peter 3:11",
        "explanation": "Turn from evil and do good rather than imitating the wrongdoing around you.",
        "startSeconds": 2141
      },
      {
        "heading": "Be peaceful.",
        "scripture": "1 Peter 3:11–12; Matthew 5:9",
        "explanation": "Pursue peace actively, taking the initiative to reconcile where possible.",
        "startSeconds": 2479
      }
    ],
    "topics": [
      "Encouragement",
      "Speech",
      "Peace",
      "Christian living"
    ]
  },
  {
    "slug": "fathers-should-be-honored-june-21-2026",
    "videoId": "jbhavt35VZA",
    "title": "Fathers Should Be Honored",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Genesis 46:28–30",
    "scriptureBook": "Genesis",
    "date": "2026-06-21",
    "sermonStart": 2267,
    "description": "In this Father's Day sermon, Dr. Gary Jackson shows from Joseph's reunion with Jacob how to honor fathers through genuine courtesy, practical care and affection.",
    "points": [
      {
        "heading": "Courtesy.",
        "scripture": "Genesis 46:29",
        "explanation": "Joseph personally went to meet his father, showing him respect despite his high position in Egypt.",
        "startSeconds": 3150
      },
      {
        "heading": "Care.",
        "scripture": "Genesis 46:29; Proverbs 23:22",
        "explanation": "Joseph prepared a place for his father and family, illustrating practical care for parents.",
        "startSeconds": 3444
      },
      {
        "heading": "Caress.",
        "scripture": "Genesis 46:29",
        "explanation": "Joseph embraced and wept with his father; expressing affection is another way to honor those we love.",
        "startSeconds": 4096
      }
    ],
    "topics": [
      "Father's Day",
      "Family",
      "Honor",
      "Joseph"
    ]
  },
  {
    "slug": "how-to-cope-with-stress-june-17-2026",
    "videoId": "BebQ46HiE4w",
    "title": "How to Cope with Stress",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Psalm 46:1–11",
    "scriptureBook": "Psalms",
    "date": "2026-06-17",
    "sermonStart": 1327,
    "description": "Dr. Gary Jackson teaches from Psalm 46 that believers can face stress by remembering God's sovereignty, refusing to be ruled by fear and resting in His presence.",
    "points": [
      {
        "heading": "Know that God is in control.",
        "scripture": "Psalm 46:1",
        "explanation": "God is our refuge and strength and knows the circumstances we face.",
        "startSeconds": 1641
      },
      {
        "heading": "Don't fear.",
        "scripture": "Psalm 46:2–3, 7",
        "explanation": "Remember the Lord is with His people even when circumstances are unstable.",
        "startSeconds": 1847
      },
      {
        "heading": "Relax: be still and know.",
        "scripture": "Psalm 46:10",
        "explanation": "Be still before the Lord and trust Him rather than trying to control everything yourself.",
        "startSeconds": 2168
      }
    ],
    "topics": [
      "Stress",
      "Faith",
      "Peace",
      "Encouragement"
    ]
  },
  {
    "slug": "the-book-of-deuteronomy-moses-final-addresses-june-14-2026",
    "videoId": "_FbpD2-Nlb4",
    "title": "The Book of Deuteronomy: Moses' Final Addresses",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Deuteronomy 1–34",
    "scriptureBook": "Deuteronomy",
    "date": "2026-06-14",
    "sermonStart": 462,
    "description": "Dr. Gary Jackson's Bible survey explains Moses' review of Israel's past, God's commandments and covenant, and the final transition of leadership before Israel enters the promised land.",
    "points": [
      {
        "heading": "The review of the past.",
        "scripture": "Deuteronomy 1–4",
        "explanation": "Moses recalls the wilderness years and teaches the importance of retaining God's Word and learning from Israel's failures.",
        "startSeconds": 727
      },
      {
        "heading": "The commandments for the present.",
        "scripture": "Deuteronomy 5–26",
        "explanation": "Moses restates God's statutes and calls Israel to learn, keep and do them.",
        "startSeconds": 1315
      },
      {
        "heading": "The appeal to accept God's covenant.",
        "scripture": "Deuteronomy 27–30",
        "explanation": "Moses explains the blessings of obedience and consequences of disobedience and calls Israel to choose faithfulness.",
        "startSeconds": 1884
      },
      {
        "heading": "The death of Moses.",
        "scripture": "Deuteronomy 31–34",
        "explanation": "Moses gives his final instructions, prepares Joshua to lead and remains faithful to the end of his service.",
        "startSeconds": 2272
      }
    ],
    "topics": [
      "Bible survey",
      "Sunday school",
      "Deuteronomy",
      "Obedience"
    ]
  },
  {
    "slug": "the-crossroads-of-doubt-june-10-2026",
    "videoId": "dgaExryyXrY",
    "title": "The Crossroads of Doubt",
    "speaker": "Titus Moore",
    "speakerRole": "Ministry Intern",
    "scripture": "Luke 7:18–35",
    "scriptureBook": "Luke",
    "date": "2026-06-10",
    "sermonStart": 1591,
    "description": "Ministry intern Titus Moore contrasts John the Baptist's honest questions with the Pharisees' rejection of the truth, encouraging believers to bring their doubts to Jesus rather than allowing unbelief to harden their hearts.",
    "points": [
      {
        "heading": "John's request.",
        "scripture": "Luke 7:18–20",
        "explanation": "John brings his questions to Christ instead of letting uncertainty develop into unbelief.",
        "startSeconds": 2018
      },
      {
        "heading": "Jesus' response.",
        "scripture": "Luke 7:21–28",
        "explanation": "Jesus points John to His works and words, and affirms John's calling rather than condemning his honest request.",
        "startSeconds": 2364
      },
      {
        "heading": "The Pharisees' rejection.",
        "scripture": "Luke 7:29–35",
        "explanation": "The Pharisees refuse God's counsel; the contrast shows the importance of how we respond when confronted by truth.",
        "startSeconds": 2989
      }
    ],
    "topics": [
      "Doubt",
      "Faith",
      "John the Baptist",
      "Jesus"
    ]
  },
  {
    "slug": "faith-in-action-june-3-2026",
    "videoId": "DNjwJQCky4U",
    "title": "Faith in Action",
    "speaker": "Titus Moore",
    "speakerRole": "Ministry Intern",
    "scripture": "1 Samuel 17:25–51",
    "scriptureBook": "1 Samuel",
    "date": "2026-06-03",
    "sermonStart": 1612,
    "description": "Ministry intern Titus Moore examines how David's faith produced action in the face of opposition and uncertainty, emphasizing God's reputation, perseverance and wholehearted pursuit of His will.",
    "points": [
      {
        "heading": "Protects God's reputation.",
        "scripture": "1 Samuel 17:25–27, 36",
        "explanation": "David's concern for God's honor motivates him to respond to the challenge.",
        "startSeconds": 2043
      },
      {
        "heading": "Perseveres in spite of opposition.",
        "scripture": "1 Samuel 17:28–37",
        "explanation": "David keeps trusting the Lord despite criticism and remembers how God has helped him before.",
        "startSeconds": 2417
      },
      {
        "heading": "Passionately pursues God's will.",
        "scripture": "1 Samuel 17:38–51",
        "explanation": "David trusts God's ability, accepts what God has provided and acts on his faith even without knowing every outcome.",
        "startSeconds": 3009
      }
    ],
    "topics": [
      "Faith",
      "David",
      "Courage",
      "Obedience"
    ]
  },
  {
    "slug": "the-book-of-leviticus-offerings-priesthood-and-atonement-may-31-2026",
    "videoId": "JE7sY0NRrKY",
    "title": "The Book of Leviticus: Offerings, Priesthood and Atonement",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Leviticus 1–27",
    "scriptureBook": "Leviticus",
    "date": "2026-05-31",
    "sermonStart": 299,
    "description": "Dr. Gary Jackson surveys the offerings, priesthood, clean and unclean distinctions and atonement in Leviticus, explaining how these Old Testament instructions point forward to Christ and His sacrifice.",
    "points": [
      {
        "heading": "The offerings.",
        "scripture": "Leviticus 1–7",
        "explanation": "The different sacrifices illustrate worship, gratitude, reconciliation and the need for forgiveness.",
        "startSeconds": 742
      },
      {
        "heading": "The priesthood.",
        "scripture": "Leviticus 8–10",
        "explanation": "The consecration and service of the priests illustrate the holiness required in serving God.",
        "startSeconds": 1634
      },
      {
        "heading": "The clean and the unclean.",
        "scripture": "Leviticus 11–15",
        "explanation": "The purification laws teach separation and the need to approach God with a clean heart.",
        "startSeconds": 1958
      },
      {
        "heading": "The atonement.",
        "scripture": "Leviticus 16:1–34",
        "explanation": "The Day of Atonement and scapegoat illustrate the removal of sin, pointing forward to Christ's completed sacrifice.",
        "startSeconds": 2193
      }
    ],
    "topics": [
      "Bible survey",
      "Sunday school",
      "Leviticus",
      "Atonement"
    ]
  },
  {
    "slug": "you-can-win-over-worry-may-27-2026",
    "videoId": "kMx5Q6pvk2E",
    "title": "You Can Win Over Worry",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Isaiah 26:3",
    "scriptureBook": "Isaiah",
    "date": "2026-05-27",
    "sermonStart": 1230,
    "description": "Dr. Gary Jackson shares four biblical principles for responding to worry, encouraging Christians to trust God's care, pray about burdens and focus their thoughts on what is true and praiseworthy.",
    "points": [
      {
        "heading": "Recognize worry as sin.",
        "scripture": "Psalm 37:1, 7–8",
        "explanation": "Recognize the temptation to fret and turn to God for help rather than allowing worry to dominate your thoughts.",
        "startSeconds": 1483
      },
      {
        "heading": "Remember that God really cares.",
        "scripture": "Matthew 6:25–34",
        "explanation": "Remember the Father's gracious care and seek His kingdom rather than becoming consumed by tomorrow.",
        "startSeconds": 1836
      },
      {
        "heading": "Refuse to carry burdens God has offered to bear.",
        "scripture": "Philippians 4:6–7; 1 Peter 5:7",
        "explanation": "Bring concerns to the Lord in prayer, trusting Him rather than trying to bear every burden alone.",
        "startSeconds": 2256
      },
      {
        "heading": "Replace worry with positive thoughts and praise.",
        "scripture": "Philippians 4:8",
        "explanation": "Direct your thoughts toward truth, virtue and gratitude to God.",
        "startSeconds": 2755
      }
    ],
    "topics": [
      "Worry",
      "Peace",
      "Prayer",
      "Faith"
    ]
  },
  {
    "slug": "memorial-day-is-a-day-of-remembering-may-24-2026",
    "videoId": "gPIv1FeBiYc",
    "title": "Memorial Day Is a Day of Remembering",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Exodus 12:14",
    "scriptureBook": "Exodus",
    "date": "2026-05-24",
    "sermonStart": 2432,
    "description": "In this Memorial Day sermon, Dr. Gary Jackson reflects on the significance of remembering sacrifice, supporting those left behind and appreciating the freedoms for which others gave their lives. He also points to the Lord Jesus Christ and the gift of eternal life.",
    "points": [
      {
        "heading": "Remember the soldiers who died fighting for our country.",
        "scripture": "2 Samuel 1:19",
        "explanation": "Remember those who gave their lives and reflect on the cost of freedom.",
        "startSeconds": 3054
      },
      {
        "heading": "Remember the families of the soldiers.",
        "scripture": "John 19:25–27",
        "explanation": "Remember and care for families who bear the loss of their loved ones.",
        "startSeconds": 3603
      },
      {
        "heading": "Remember what the soldiers died fighting for.",
        "scripture": "Psalm 33:12; 2 Chronicles 7:14",
        "explanation": "Give thanks for freedom and seek to live responsibly and faithfully before God.",
        "startSeconds": 4087
      }
    ],
    "topics": [
      "Memorial Day",
      "Gratitude",
      "Sacrifice",
      "Freedom"
    ]
  },
  {
    "slug": "the-teenager-who-obeyed-god-may-22-2026",
    "videoId": "WUN1qVGq780",
    "title": "The Teenager Who Obeyed God",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 1:8",
    "scriptureBook": "Daniel",
    "date": "2026-05-22",
    "sermonStart": 3115,
    "description": "In a distinct chapel message following a school graduation program, Dr. Gary Jackson encourages young people and adults to follow Daniel's example of obedience: keeping their lives pure, sharing God's truth and remaining faithful in prayer.",
    "points": [
      {
        "heading": "Daniel's obedience kept him pure.",
        "scripture": "Daniel 1:8",
        "explanation": "Daniel determined in his heart not to defile himself, even when pressured to conform.",
        "startSeconds": 3417
      },
      {
        "heading": "Daniel's obedience kept him preaching.",
        "scripture": "Daniel 2:19–23",
        "explanation": "God entrusted Daniel with truth to share; faithfulness prepares people to serve and speak for Him.",
        "startSeconds": 3856
      },
      {
        "heading": "Daniel's obedience kept him praying.",
        "scripture": "Daniel 6:10",
        "explanation": "Daniel continued praying faithfully even under pressure, demonstrating his devotion to God.",
        "startSeconds": 3979
      }
    ],
    "topics": [
      "Obedience",
      "Daniel",
      "Prayer",
      "Christian living"
    ]
  },
  {
    "slug": "the-god-of-the-valleys-may-20-2026",
    "videoId": "OAdgsG9zZ6s",
    "title": "The God of the Valleys",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "1 Samuel 17:2–3; Ezekiel 3:22–23",
    "scriptureBook": "1 Samuel",
    "date": "2026-05-20",
    "sermonStart": 1408,
    "description": "Dr. Gary Jackson encourages believers that God remains present in life's low points, using biblical valleys to show how He can reveal His will, refresh His people and revive them.",
    "points": [
      {
        "heading": "God can reveal His will.",
        "scripture": "Ezekiel 3:22–24; Acts 9:1–9",
        "explanation": "Ask God not only for deliverance from difficulty but also for what He wants you to learn and do.",
        "startSeconds": 1821
      },
      {
        "heading": "God can refresh us.",
        "scripture": "Genesis 26:19; 2 Corinthians 1:3–4",
        "explanation": "Like Isaac finding water in the valley, believers can receive God's comfort and renewed strength.",
        "startSeconds": 2443
      },
      {
        "heading": "God can revive us.",
        "scripture": "Ezekiel 37:1–14",
        "explanation": "The vision of dry bones illustrates God's power to bring renewal even where hope seems lost.",
        "startSeconds": 3093
      }
    ],
    "topics": [
      "Encouragement",
      "Revival",
      "Trials",
      "Faith"
    ]
  },
  {
    "slug": "the-final-prophecies-of-daniel-may-13-2026",
    "videoId": "RcItGytt1c0",
    "title": "The Final Prophecies of Daniel",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 12:10–13",
    "scriptureBook": "Daniel",
    "date": "2026-05-13",
    "sermonStart": 1535,
    "description": "The concluding lesson in Daniel considers three final prophecies and the assurance that God will fulfill His promises.",
    "points": [
      {
        "heading": "The final prophecy of purification",
        "scripture": "Daniel 12:10",
        "explanation": "The passage contrasts purification and understanding with wickedness and spiritual blindness.",
        "startSeconds": 2020
      },
      {
        "heading": "The final prophecy of a period of time",
        "scripture": "Daniel 12:11–12",
        "explanation": "The speaker examines the two periods of days in Daniel's closing vision.",
        "startSeconds": 2586
      },
      {
        "heading": "The final prophecy of a promise",
        "scripture": "Daniel 12:13",
        "explanation": "Daniel is assured of rest and a future inheritance; believers can trust God's promises.",
        "startSeconds": 3198
      }
    ],
    "topics": [
      "Prophecy",
      "Daniel",
      "End Times",
      "Faith"
    ]
  },
  {
    "slug": "daniels-final-thoughts-about-the-end-times-may-6-2026",
    "videoId": "H-E_u1Elpng",
    "title": "Daniel’s Final Thoughts About the End Times",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 12:4–9",
    "scriptureBook": "Daniel",
    "date": "2026-05-06",
    "sermonStart": 1643,
    "description": "This penultimate lesson in the Daniel series examines the closing vision, its timing and the importance of being ready for Christ’s return.",
    "points": [
      {
        "heading": "The command concerning the vision",
        "scripture": "Daniel 12:4",
        "explanation": "Daniel is instructed to preserve the prophecy for the appointed time.",
        "startSeconds": 2098
      },
      {
        "heading": "The clarification concerning the vision",
        "scripture": "Daniel 12:4",
        "explanation": "The lesson explores increasing knowledge and the need to understand prophecy.",
        "startSeconds": 2407
      },
      {
        "heading": "The concluding question concerning the vision",
        "scripture": "Daniel 12:5–7",
        "explanation": "The question of how long the events will last is answered in the vision.",
        "startSeconds": 2974
      },
      {
        "heading": "The confusion concerning the vision",
        "scripture": "Daniel 12:8–9",
        "explanation": "Daniel does not understand everything, yet is told to go his way and trust what God has revealed.",
        "startSeconds": 3502
      }
    ],
    "topics": [
      "Prophecy",
      "Daniel",
      "End Times"
    ]
  },
  {
    "slug": "becoming-spiritually-mature-may-3-2026",
    "videoId": "omZ4yf-4iyU",
    "title": "Becoming Spiritually Mature",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Hebrews 5:11–14",
    "scriptureBook": "Hebrews",
    "date": "2026-05-03",
    "sermonStart": 2374,
    "description": "In this passage, spiritual maturity is presented as a practical way to remain faithful until Christ returns.",
    "points": [
      {
        "heading": "Explore the characteristics of spiritual immaturity",
        "scripture": "Hebrews 5:11–12",
        "explanation": "Dull hearing and a continued need for basic teaching reveal a lack of growth.",
        "startSeconds": 3100
      },
      {
        "heading": "Examine the causes of spiritual immaturity",
        "scripture": "Hebrews 5:12–13",
        "explanation": "An unskilled relationship to Scripture leaves believers dependent on spiritual milk.",
        "startSeconds": 3581
      },
      {
        "heading": "Employ the cure for spiritual immaturity",
        "scripture": "Hebrews 5:14",
        "explanation": "Maturity develops as believers exercise the truth of God's Word and learn discernment.",
        "startSeconds": 4253
      }
    ],
    "topics": [
      "Spiritual Growth",
      "Bible Study",
      "Faithfulness"
    ]
  },
  {
    "slug": "little-is-much-when-god-is-in-it-april-29-2026",
    "videoId": "zAXIyTesxnE",
    "title": "Little Is Much When God Is in It",
    "speaker": "Pastor Jeremy Coppock",
    "speakerRole": "Guest Pastor",
    "scripture": "John 12:1–9",
    "scriptureBook": "John",
    "date": "2026-04-29",
    "sermonStart": 1638,
    "description": "From Mary's act of devotion to Christ, Pastor Coppock teaches that God can use seemingly small people for meaningful ministry.",
    "points": [
      {
        "heading": "Give expensively",
        "scripture": "John 12:3–5",
        "explanation": "Mary's costly gift illustrates devotion willing to sacrifice.",
        "startSeconds": 1946
      },
      {
        "heading": "Give individually",
        "scripture": "John 12:3",
        "explanation": "Serve as the person God made you to be rather than trying to imitate someone else.",
        "startSeconds": 2453
      },
      {
        "heading": "Give comprehensively",
        "scripture": "John 12:3",
        "explanation": "Mary's gift filled the house with fragrance, illustrating service that affects others.",
        "startSeconds": 2774
      }
    ],
    "topics": [
      "Serving God",
      "Sacrifice",
      "Christian Living"
    ]
  },
  {
    "slug": "it-is-time-to-sound-the-alarm-april-26-2026",
    "videoId": "MwBMeEW2dY4",
    "title": "It Is Time to Sound the Alarm",
    "speaker": "Lou Rossi",
    "speakerRole": "Guest Evangelist",
    "scripture": "Joel 2:1–2",
    "scriptureBook": "Joel",
    "date": "2026-04-26",
    "sermonStart": 3494,
    "description": "An appeal to Christians to respond to the urgency of the gospel with faithful witness rather than retreat.",
    "points": [
      {
        "heading": "Sound the fire alarm",
        "scripture": "Joel 2:1–2; Revelation 20:15",
        "explanation": "Warn people of judgment and point them toward salvation in Christ.",
        "startSeconds": 4353
      },
      {
        "heading": "Sound the flesh alarm",
        "scripture": "2 Timothy 3:1–5",
        "explanation": "Recognize self-centeredness and the need for faithful testimony.",
        "startSeconds": 4442
      },
      {
        "heading": "Sound the family alarm",
        "scripture": "Joel 2:1",
        "explanation": "The message urges believers to take the spiritual responsibilities of family life seriously.",
        "startSeconds": 4664
      },
      {
        "heading": "Sound the faith alarm",
        "scripture": "1 Timothy 4:1; Luke 18:8",
        "explanation": "A brief warning against departing from the faith and a call to remain faithful.",
        "startSeconds": 4937
      },
      {
        "heading": "Sound the future alarm",
        "scripture": "Joel 2",
        "explanation": "Joel's prophetic message points ahead to the day of the Lord and the hope of salvation.",
        "startSeconds": 4989
      }
    ],
    "topics": [
      "Evangelism",
      "Faithfulness",
      "Prophecy",
      "Christian Living"
    ]
  },
  {
    "slug": "bring-them-to-jesus-april-22-2026",
    "videoId": "6zy5_KKKTwU",
    "title": "Bring Them to Jesus",
    "speaker": "George Zarris",
    "speakerRole": "Missionary",
    "scripture": "John 1:35–42; 6:1–9; 12:20–22",
    "scriptureBook": "John",
    "date": "2026-04-22",
    "sermonStart": 1912,
    "description": "Using Andrew's example in the Gospel of John, missionary George Zarris encourages Christians to share Christ with those around them.",
    "points": [
      {
        "heading": "Bring your family to Jesus",
        "scripture": "John 1:40–42",
        "explanation": "Andrew's first response to meeting Christ was to tell his brother Simon Peter.",
        "startSeconds": 2524
      },
      {
        "heading": "Bring your friends to Jesus",
        "scripture": "John 6:1–9",
        "explanation": "Andrew brings the boy with the loaves and fish, illustrating the value of bringing others to Christ.",
        "startSeconds": 2780
      },
      {
        "heading": "Bring those who want to see Jesus",
        "scripture": "John 12:20–22",
        "explanation": "Philip and Andrew help those who are seeking the Lord; believers can do the same.",
        "startSeconds": 3512
      }
    ],
    "topics": [
      "Evangelism",
      "Soulwinning",
      "Missions"
    ]
  },
  {
    "slug": "the-calling-of-the-apostles-april-15-2026",
    "videoId": "zrZ0mOvNMZE",
    "title": "The Calling of the Apostles",
    "speaker": "George Zarris",
    "speakerRole": "Missionary",
    "scripture": "John 1:35–51",
    "scriptureBook": "John",
    "date": "2026-04-15",
    "sermonStart": 1817,
    "description": "This study follows the early disciples' encounters with Jesus and encourages believers to respond to His call and introduce others to Him.",
    "points": [
      {
        "heading": "Follow the Lamb of God",
        "scripture": "John 1:35–40",
        "explanation": "John directs his disciples toward Christ, and they follow Him.",
        "startSeconds": 2066
      },
      {
        "heading": "Bring others to Jesus",
        "scripture": "John 1:40–42",
        "explanation": "Andrew tells Simon Peter about the Messiah and brings him to Christ.",
        "startSeconds": 2469
      },
      {
        "heading": "Respond to Christ’s call",
        "scripture": "John 1:43–51",
        "explanation": "Philip follows Jesus and invites Nathanael to come and see.",
        "startSeconds": 2781
      }
    ],
    "topics": [
      "Discipleship",
      "Evangelism",
      "Jesus Christ"
    ]
  },
  {
    "slug": "oh-how-love-i-thy-law-april-12-2026",
    "videoId": "mlC5za75N1Y",
    "title": "Oh, How Love I Thy Law",
    "speaker": "Dr. Don Strange",
    "speakerRole": "Guest Evangelist",
    "scripture": "Psalm 119:97–104",
    "scriptureBook": "Psalms",
    "date": "2026-04-12",
    "sermonStart": 2460,
    "description": "Dr. Strange urges listeners to rediscover their love and awe for Scripture, exploring how biblical truth shapes wisdom, conduct and delight in the Lord.",
    "points": [
      {
        "heading": "Love and meditate on God's Word",
        "scripture": "Psalm 119:97",
        "explanation": "The message encourages daily meditation and prayerful understanding of Scripture.",
        "startSeconds": 3478
      },
      {
        "heading": "Receive wisdom from the Word",
        "scripture": "Psalm 119:98–100",
        "explanation": "Scripture gives wisdom and understanding beyond human knowledge alone.",
        "startSeconds": 4111
      },
      {
        "heading": "Let Scripture shape your walk",
        "scripture": "Psalm 119:101–104",
        "explanation": "God's Word directs conduct, cultivates delight in truth and helps believers reject false ways.",
        "startSeconds": 4545
      }
    ],
    "topics": [
      "Word of God",
      "Bible Study",
      "Spiritual Growth"
    ]
  },
  {
    "slug": "daniel-faithful-in-a-foreign-land-april-8-2026",
    "videoId": "7RJjF4wsY5Y",
    "title": "Daniel: Faithful in a Foreign Land",
    "speaker": "George Zarris",
    "speakerRole": "Missionary",
    "scripture": "Daniel 1:1–21",
    "scriptureBook": "Daniel",
    "date": "2026-04-08",
    "sermonStart": 1474,
    "description": "A verse-by-verse study of Daniel's early life in Babylon shows how he maintained conviction, treated authorities graciously and served God faithfully.",
    "points": [
      {
        "heading": "Daniel faces a new culture",
        "scripture": "Daniel 1:1–7",
        "explanation": "Captivity brought new training, names and customs, but Daniel retained his identity before God.",
        "startSeconds": 1638
      },
      {
        "heading": "Daniel purposes in his heart",
        "scripture": "Daniel 1:8–9",
        "explanation": "Daniel resolves not to defile himself and makes a respectful request.",
        "startSeconds": 2092
      },
      {
        "heading": "Daniel responds graciously to authority",
        "scripture": "Daniel 1:10–16",
        "explanation": "His conduct shows how conviction and graciousness can coexist.",
        "startSeconds": 2396
      },
      {
        "heading": "God gives wisdom and understanding",
        "scripture": "Daniel 1:17–21",
        "explanation": "God equips the four young men for service and Daniel continues faithfully.",
        "startSeconds": 2968
      }
    ],
    "topics": [
      "Daniel",
      "Faithfulness",
      "Character"
    ]
  },
  {
    "slug": "we-are-on-the-winning-side-april-1-2026",
    "videoId": "XYMcL5gp7gc",
    "title": "We Are on the Winning Side",
    "speaker": "George Zarris",
    "speakerRole": "Missionary",
    "scripture": "Psalm 2:1–12",
    "scriptureBook": "Psalms",
    "date": "2026-04-01",
    "sermonStart": 1531,
    "description": "Psalm 2 offers encouragement amid troubling world news by declaring Christ's sovereign rule and the blessing of trusting Him.",
    "points": [
      {
        "heading": "The nations rebel",
        "scripture": "Psalm 2:1–3",
        "explanation": "Human powers oppose God, but their rebellion cannot overturn His rule.",
        "startSeconds": 1924
      },
      {
        "heading": "The Lord reigns",
        "scripture": "Psalm 2:4–9",
        "explanation": "God establishes His King, whose authority is greater than any earthly power.",
        "startSeconds": 2346
      },
      {
        "heading": "Serve and trust the Lord",
        "scripture": "Psalm 2:10–12",
        "explanation": "The psalm calls rulers and individuals to wisdom, reverence and faith in the Son.",
        "startSeconds": 2577
      }
    ],
    "topics": [
      "Hope",
      "Jesus Christ",
      "Faith"
    ]
  },
  {
    "slug": "three-palms-at-gethsemane-march-29-2026",
    "videoId": "urqhpc8uWJQ",
    "title": "Three Palms at Gethsemane",
    "speaker": "Dave Smith",
    "speakerRole": "Guest Evangelist",
    "scripture": "Matthew 21:7–11; 26:36–50",
    "scriptureBook": "Matthew",
    "date": "2026-03-29",
    "sermonStart": 2393,
    "description": "This Palm Sunday message uses three symbolic palms to contrast the Savior's victory through sacrifice, the disciples' response and Judas's betrayal.",
    "points": [
      {
        "heading": "The palm of the Savior",
        "scripture": "Matthew 26:36–46",
        "explanation": "Christ's sorrow in Gethsemane and sacrifice at Calvary lead to victory through His resurrection.",
        "startSeconds": 3231
      },
      {
        "heading": "The palm of the servants",
        "scripture": "Matthew 26:36–46",
        "explanation": "The disciples who sat and slept illustrate the danger of spiritual inattention.",
        "startSeconds": 4398
      },
      {
        "heading": "The palm of Judas",
        "scripture": "Matthew 26:47–50",
        "explanation": "Judas's outward association with Jesus contrasts with genuine faith and devotion.",
        "startSeconds": 4897
      }
    ],
    "topics": [
      "Palm Sunday",
      "Gethsemane",
      "Easter",
      "Jesus Christ"
    ]
  },
  {
    "slug": "soul-winners-will-shine-like-the-stars-march-18-2026",
    "videoId": "hUORbVODj6c",
    "title": "Soul Winners Will Shine Like the Stars",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 12:3",
    "scriptureBook": "Daniel",
    "date": "2026-03-18",
    "sermonStart": 1661,
    "description": "Drawing from the closing chapter of Daniel, Dr. Jackson encourages believers to share the gospel and explains the eternal significance of leading others to Christ.",
    "points": [
      {
        "heading": "Soul winners will be rewarded because they act wisely",
        "scripture": "Daniel 12:3; Proverbs 11:30",
        "explanation": "Spiritual wisdom involves trusting and obeying God's Word and sharing the gospel with others.",
        "startSeconds": 2139
      },
      {
        "heading": "Soul winners will be rewarded by shining brightly",
        "scripture": "Daniel 12:3",
        "explanation": "Daniel's imagery points to the lasting significance of helping others come to righteousness.",
        "startSeconds": 2558
      },
      {
        "heading": "Soul winners will be rewarded eternally",
        "scripture": "Daniel 12:3",
        "explanation": "The reward described in the passage is eternal, not merely an earthly honor.",
        "startSeconds": 3259
      }
    ],
    "topics": [
      "Soulwinning",
      "Evangelism",
      "Daniel"
    ]
  },
  {
    "slug": "jesus-is-our-great-high-priest-march-15-2026",
    "videoId": "gOIG1lXpVyM",
    "title": "Jesus Is Our Great High Priest",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Hebrews 4:14–16",
    "scriptureBook": "Hebrews",
    "date": "2026-03-15",
    "sermonStart": 2321,
    "description": "The message explains how Jesus, the believer's great High Priest, offers advocacy, sympathy and help in time of need.",
    "points": [
      {
        "heading": "Jesus is our advocate",
        "scripture": "Hebrews 4:14–15",
        "explanation": "Christ represents believers before the Father and intercedes on their behalf.",
        "startSeconds": 2647
      },
      {
        "heading": "Jesus is our sympathizer",
        "scripture": "Hebrews 4:15",
        "explanation": "Christ understands human weakness and temptation, yet remained without sin.",
        "startSeconds": 3090
      },
      {
        "heading": "Jesus is our provider",
        "scripture": "Hebrews 4:16",
        "explanation": "Believers are encouraged to approach the throne of grace continually for mercy and help.",
        "startSeconds": 3482
      }
    ],
    "topics": [
      "Jesus Christ",
      "Prayer",
      "Encouragement",
      "Hebrews"
    ]
  },
  {
    "slug": "the-antichrist-will-come-to-his-end-february-25-2026",
    "videoId": "WQ4_dgieFu0",
    "title": "The Antichrist Will Come to His End",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 11:40–45",
    "scriptureBook": "Daniel",
    "date": "2026-02-25",
    "sermonStart": 1357,
    "description": "This lesson in Daniel examines the closing prophecy concerning the Antichrist and emphasizes the limits of earthly power in light of Christ's return.",
    "points": [
      {
        "heading": "The Antichrist's rule until his end",
        "scripture": "Daniel 11:40–44",
        "explanation": "The passage describes temporary power and its eventual conclusion.",
        "startSeconds": 1720
      },
      {
        "heading": "The location of his rule in the prophecy",
        "scripture": "Daniel 11:45",
        "explanation": "Dr. Jackson discusses the geographical imagery of Daniel's final verse and how he understands it.",
        "startSeconds": 2608
      },
      {
        "heading": "His power cannot save him in the end",
        "scripture": "Daniel 11:45",
        "explanation": "The prophecy concludes with a ruler whose power ultimately fails.",
        "startSeconds": 2752
      }
    ],
    "topics": [
      "Daniel",
      "Prophecy",
      "End Times"
    ]
  },
  {
    "slug": "the-place-of-prayer-february-22-2026",
    "videoId": "aKsJJ9tZlRM",
    "title": "The Place of Prayer",
    "speaker": "Scott Pauley",
    "speakerRole": "Guest Evangelist",
    "scripture": "1 Kings 17:1–24",
    "scriptureBook": "1 Kings",
    "date": "2026-02-22",
    "sermonStart": 1523,
    "description": "In the first evening of the revival meeting, Scott Pauley studies Elijah's prayer life and shows how God draws His people into prayer in private, difficult and everyday circumstances.",
    "points": [
      {
        "heading": "The hiding place",
        "scripture": "1 Kings 17:1–7",
        "explanation": "Elijah's time by the brook illustrates the value of a private life with God before public service.",
        "startSeconds": 2001
      },
      {
        "heading": "The hard place",
        "scripture": "1 Kings 17:8–14",
        "explanation": "At Zarephath, adversity becomes an opportunity to depend on God in prayer.",
        "startSeconds": 2461
      },
      {
        "heading": "The home place",
        "scripture": "1 Kings 17:14–24",
        "explanation": "The widow's home illustrates the importance of bringing family needs to God.",
        "startSeconds": 2810
      }
    ],
    "topics": [
      "Prayer",
      "Revival",
      "Elijah",
      "Faith"
    ]
  },
  {
    "slug": "elijah-the-man-of-prayer-february-22-2026",
    "videoId": "KlaM9whJCZc",
    "title": "Elijah: The Man of Prayer",
    "speaker": "Scott Pauley",
    "speakerRole": "Guest Evangelist",
    "scripture": "James 5:13–18",
    "scriptureBook": "James",
    "date": "2026-02-22",
    "sermonStart": 2668,
    "description": "Beginning the revival meeting with James's account of Elijah, Scott Pauley explains how ordinary believers can cultivate a genuine, persistent prayer life.",
    "points": [
      {
        "heading": "The foundation of prayer",
        "scripture": "James 5:13–14",
        "explanation": "Bring the whole of life before God, in both joy and adversity.",
        "startSeconds": 3742
      },
      {
        "heading": "The faith of our prayers",
        "scripture": "James 5:15",
        "explanation": "Prayer is not a substitute for faith; it depends upon trust in God.",
        "startSeconds": 3882
      },
      {
        "heading": "The forthrightness of our prayers",
        "scripture": "James 5:15–16",
        "explanation": "Honest confession and prayer for one another matter in a genuine relationship with God.",
        "startSeconds": 4000
      },
      {
        "heading": "The fervency of prayer",
        "scripture": "James 5:16–17",
        "explanation": "Elijah's earnestness illustrates the importance of praying sincerely rather than mechanically.",
        "startSeconds": 4108
      },
      {
        "heading": "The faithfulness of prayer",
        "scripture": "James 5:18",
        "explanation": "Elijah prayed again, illustrating the need for persistent daily communion with God.",
        "startSeconds": 4250
      }
    ],
    "topics": [
      "Prayer",
      "Revival",
      "Faith",
      "Elijah"
    ]
  },
  {
    "slug": "the-antichrist-will-rise-as-a-peacemaker-and-rule-as-a-dictator-part-3-february-18-2026",
    "videoId": "TrC-8zaXt44",
    "title": "The Antichrist Will Rise as a Peacemaker and Rule as a Dictator (Part 3)",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 11:38–39",
    "scriptureBook": "Daniel",
    "date": "2026-02-18",
    "sermonStart": 1785,
    "description": "The concluding two character traits in Dr. Jackson's lesson on Daniel 11 consider how the prophetic passage portrays the pursuit of power and rule, and call believers to stay faithful to God.",
    "points": [
      {
        "heading": "The pursuit of military power",
        "scripture": "Daniel 11:38",
        "explanation": "The lesson interprets the verse's reference to the god of forces as devotion to earthly power.",
        "startSeconds": 2318
      },
      {
        "heading": "The expansion of earthly rule",
        "scripture": "Daniel 11:39",
        "explanation": "The second verse describes wealth, authority and influence; the lesson contrasts such ambition with allegiance to Christ.",
        "startSeconds": 3169
      }
    ],
    "topics": [
      "Daniel",
      "Prophecy",
      "End Times"
    ]
  },
  {
    "slug": "preventing-spiritual-heart-disease-february-15-2026",
    "videoId": "xvN4TVmVeYc",
    "title": "Preventing Spiritual Heart Disease",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Hebrews 3:7–4:11",
    "scriptureBook": "Hebrews",
    "date": "2026-02-15",
    "sermonStart": 2691,
    "description": "From the warning against hardness of heart in Hebrews, Dr. Jackson explains how unbelief can keep people from experiencing God's rest and calls listeners to faith and obedience.",
    "points": [
      {
        "heading": "The cause of a hardened heart",
        "scripture": "Hebrews 3:7–15",
        "explanation": "Unbelief and the deceitfulness of sin can make people resistant to God's voice.",
        "startSeconds": 3475
      },
      {
        "heading": "The consequences of a hardened heart",
        "scripture": "Hebrews 3:16–19",
        "explanation": "Israel's wilderness experience illustrates the loss of rest through unbelief.",
        "startSeconds": 4382
      },
      {
        "heading": "The cure for a hardened heart",
        "scripture": "Hebrews 4:1–11",
        "explanation": "The message points to faith in Christ and obedience to God's will as the way to find spiritual rest.",
        "startSeconds": 4889
      }
    ],
    "topics": [
      "Hebrews",
      "Faith",
      "Spiritual Growth",
      "Rest"
    ]
  },
  {
    "slug": "the-antichrist-will-rise-as-a-peacemaker-and-rule-as-a-dictator-part-2-february-11-2026",
    "videoId": "MwHYUqtKTa4",
    "title": "The Antichrist Will Rise as a Peacemaker and Rule as a Dictator (Part 2)",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 11:37",
    "scriptureBook": "Daniel",
    "date": "2026-02-11",
    "sermonStart": 1553,
    "description": "The second lesson in a study of the Antichrist's character traits examines Daniel 11:37 as a prophetic description of rejection of worship and self-exaltation.",
    "points": [
      {
        "heading": "Rejection of inherited religion",
        "scripture": "Daniel 11:37",
        "explanation": "The speaker discusses the phrase concerning the God of his fathers and its place in the prophecy.",
        "startSeconds": 1917
      },
      {
        "heading": "The phrase concerning desire",
        "scripture": "Daniel 11:37",
        "explanation": "The lesson examines the meaning of the second phrase in Daniel's verse.",
        "startSeconds": 2296
      },
      {
        "heading": "Self-exaltation above worship",
        "scripture": "Daniel 11:37",
        "explanation": "The verse's description of magnifying oneself above all is contrasted with worship of God.",
        "startSeconds": 2578
      }
    ],
    "topics": [
      "Daniel",
      "Prophecy",
      "End Times"
    ]
  },
  {
    "slug": "making-jesus-your-hero-february-8-2026",
    "videoId": "v-TCpU0c-Nk",
    "title": "Making Jesus Your Hero",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Hebrews 3:1–6",
    "scriptureBook": "Hebrews",
    "date": "2026-02-08",
    "sermonStart": 2715,
    "description": "Dr. Jackson studies the comparison between Moses and Christ in Hebrews and shows how keeping Jesus central helps believers remain faithful.",
    "points": [
      {
        "heading": "Focus on Jesus",
        "scripture": "Hebrews 3:1",
        "explanation": "The letter encourages Christians to consider Jesus as the Apostle and High Priest of their confession.",
        "startSeconds": 3426
      },
      {
        "heading": "Trust in Jesus",
        "scripture": "Hebrews 3:2–5",
        "explanation": "Jesus' faithfulness and greater glory invite believers to put their trust in Him.",
        "startSeconds": 4071
      },
      {
        "heading": "Hold on to Jesus",
        "scripture": "Hebrews 3:6",
        "explanation": "The passage encourages believers to hold fast their confidence and hope in Christ.",
        "startSeconds": 4532
      }
    ],
    "topics": [
      "Jesus Christ",
      "Faithfulness",
      "Hebrews",
      "Spiritual Growth"
    ]
  },
  {
    "slug": "discerning-gods-will-february-1-2026",
    "videoId": "4bKJtsFcdDc",
    "title": "Discerning God's Will",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Guest preacher (then pastor of Bible Baptist Church, Fort Pierce)",
    "scripture": "Psalm 37:23–24",
    "scriptureBook": "Psalms",
    "date": "2026-02-01",
    "sermonStart": 615,
    "description": "Pastor Aiken teaches from one of his life verses how believers can faithfully discern the Lord's will when the future feels uncertain. Rather than demanding to know the final destination, Christians can cultivate godly character, obey the next step and trust their heavenly Father's guidance.",
    "points": [
      {
        "heading": "A starting attribute",
        "scripture": "Psalm 37:23",
        "explanation": "God is more concerned with who we are than merely where we are going; pursue character that pleases Him.",
        "startSeconds": 960
      },
      {
        "heading": "A steady action",
        "scripture": "Psalm 37:23",
        "explanation": "God directs believers step by step. Obey the light He has given today rather than waiting to see the whole journey.",
        "startSeconds": 1277
      },
      {
        "heading": "A sovereign arrangement",
        "scripture": "Psalm 37:23; Proverbs 3:5–6",
        "explanation": "God orders the steps of those who trust and acknowledge Him; the believer can rely upon His promise to direct the path.",
        "startSeconds": 1561
      },
      {
        "heading": "A spiritual attitude",
        "scripture": "Psalm 37:23; Philippians 4:4",
        "explanation": "Delighting in the Lord's way is a choice of joyful obedience even in difficult circumstances.",
        "startSeconds": 1941
      },
      {
        "heading": "A strong assurance",
        "scripture": "Psalm 37:24",
        "explanation": "Even when the believer falls, the Lord upholds him; God's strength is not dependent on knowing every detail of the future.",
        "startSeconds": 2338
      }
    ],
    "topics": [
      "God's Will",
      "Faith",
      "Trust",
      "Spiritual Growth",
      "Psalms"
    ]
  },
  {
    "slug": "prophecy-of-antiochus-epiphanes-part-2-january-21-2026",
    "videoId": "qhGzmwY1u3s",
    "title": "The Prophecy of Antiochus Epiphanes Reveals Truth About the Antichrist (Part 2)",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 11:29–35",
    "scriptureBook": "Daniel",
    "date": "2026-01-21",
    "sermonStart": 1726,
    "description": "Dr. Jackson continues the Daniel series, interpreting the historical ruler Antiochus Epiphanes as a foreshadowing of the Antichrist. His exposition urges believers to recognize deception, stand on God's Word and remain faithful.",
    "points": [
      {
        "heading": "He broke the peace treaty",
        "scripture": "Daniel 11:23–29",
        "explanation": "The sermon examines the ruler's deceit and uses it to warn believers against placing their ultimate trust in human promises.",
        "startSeconds": 2413
      },
      {
        "heading": "He committed the abomination of desolation",
        "scripture": "Daniel 11:29–31; 9:27",
        "explanation": "Dr. Jackson explains the desecration in Daniel's prophecy and its relationship to his interpretation of future prophecy.",
        "startSeconds": 2982
      },
      {
        "heading": "He was resisted by a remnant",
        "scripture": "Daniel 11:32–35",
        "explanation": "Faithful people who know God demonstrate steadfastness in a time of opposition. The application is to stand firmly upon the truth of God's Word.",
        "startSeconds": 3673
      }
    ],
    "topics": [
      "Daniel",
      "Bible Prophecy",
      "Discernment",
      "Faithfulness"
    ]
  },
  {
    "slug": "avoid-spiritual-drifting-january-18-2026",
    "videoId": "6nb3bzcMhQ8",
    "title": "Avoid Spiritual Drifting",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Hebrews 2:1–4",
    "scriptureBook": "Hebrews",
    "date": "2026-01-18",
    "sermonStart": 2048,
    "description": "Continuing the Hebrews series on remaining faithful until Jesus returns, Dr. Jackson describes why believers drift, the serious consequences of neglect and how the truth of the gospel helps restore their focus.",
    "points": [
      {
        "heading": "The reason for drifting",
        "scripture": "Hebrews 2:1; Hebrews 10:25; Luke 18:1",
        "explanation": "Careless church attendance, careless schedules and neglect of prayer can gradually cause Christians to drift from the Lord.",
        "startSeconds": 2610
      },
      {
        "heading": "The recompense for drifting",
        "scripture": "Hebrews 2:2–3",
        "explanation": "The warning of Scripture reminds believers that neglect and disobedience have consequences.",
        "startSeconds": 3541
      },
      {
        "heading": "The remedy for drifting",
        "scripture": "Hebrews 2:3–4",
        "explanation": "Keep the gospel central: it was declared by Jesus, confirmed by His apostles and attested by the Holy Spirit.",
        "startSeconds": 4285
      }
    ],
    "topics": [
      "Hebrews",
      "Faithfulness",
      "Prayer",
      "Christian Living",
      "Spiritual Growth"
    ]
  },
  {
    "slug": "jesus-is-superior-to-angels-january-11-2026",
    "videoId": "FyQNj8_jYuI",
    "title": "Jesus Is Superior to Angels",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Hebrews 1:4–14",
    "scriptureBook": "Hebrews",
    "date": "2026-01-11",
    "sermonStart": 2537,
    "description": "Dr. Jackson studies Christ's superiority to angels and encourages Christians to depend on Jesus for strength to remain faithful until His return. The message distinguishes the ministry of angels from the authority and glory of the Son.",
    "points": [
      {
        "heading": "Jesus' name is superior",
        "scripture": "Hebrews 1:4–6",
        "explanation": "The Son has a name above the angels and is worthy of their worship.",
        "startSeconds": 3249
      },
      {
        "heading": "Jesus' position is superior",
        "scripture": "Hebrews 1:7–9",
        "explanation": "Angels are God's servants; the Son reigns on an eternal throne of righteousness.",
        "startSeconds": 3686
      },
      {
        "heading": "Jesus' power is superior",
        "scripture": "Hebrews 1:10–12",
        "explanation": "The created world changes, but its Creator remains the same.",
        "startSeconds": 4199
      },
      {
        "heading": "Jesus' place is superior",
        "scripture": "Hebrews 1:13–14",
        "explanation": "Christ is at the Father's right hand. The angels minister according to God's will, while believers depend upon the Lord Jesus.",
        "startSeconds": 4591
      }
    ],
    "topics": [
      "Hebrews",
      "Jesus Christ",
      "Faithfulness",
      "Doctrine"
    ]
  },
  {
    "slug": "prophecy-of-antiochus-epiphanes-part-1-january-7-2026",
    "videoId": "YBDSfj4UJ14",
    "title": "The Prophecy of Antiochus Epiphanes Reveals Truth About the Antichrist (Part 1)",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 11:21–35",
    "scriptureBook": "Daniel",
    "date": "2026-01-07",
    "sermonStart": 1230,
    "description": "From Daniel 11, Dr. Jackson examines the character and rise of Antiochus Epiphanes as a historical illustration of his understanding of the Antichrist. He calls believers to compare teachings with Scripture and be ready for the Lord's return.",
    "points": [
      {
        "heading": "He was vile",
        "scripture": "Daniel 11:21; 2 Thessalonians 2:3",
        "explanation": "The description of the ruler's character illustrates the danger of sin and rebellion against God.",
        "startSeconds": 1896
      },
      {
        "heading": "He came into office peaceably",
        "scripture": "Daniel 11:21–22",
        "explanation": "The ruler's deceptive rise demonstrates why believers should exercise discernment rather than trust appearances.",
        "startSeconds": 2142
      },
      {
        "heading": "He took control of the priesthood",
        "scripture": "Daniel 11:22",
        "explanation": "The sermon examines the biblical account of the ruler's interference in religious life and encourages faithfulness to God's truth.",
        "startSeconds": 2750
      }
    ],
    "topics": [
      "Daniel",
      "Bible Prophecy",
      "Discernment",
      "Faithfulness"
    ]
  },
  {
    "slug": "god-can-use-you-december-28-2025",
    "videoId": "qgti_qVIVw4",
    "title": "God Can Use You",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Acts 9:1–22; Proverbs 29:18",
    "scriptureBook": "Acts",
    "date": "2025-12-28",
    "sermonStart": 1942,
    "description": "As the year draws to a close, Dr. Jackson considers the example of Ananias, whose obedience helped Saul begin his ministry. God has a purpose for every believer, and ordinary Christians can serve Him faithfully.",
    "points": [
      {
        "heading": "God uses the obscure",
        "scripture": "Acts 9:10–12; 1 Corinthians 4:1–5",
        "explanation": "Ananias was not famous, but his faithfulness mattered. God can work through people who serve quietly.",
        "startSeconds": 3234
      },
      {
        "heading": "God uses the obedient",
        "scripture": "Acts 9:13–17; Romans 12:1–2",
        "explanation": "Ananias obeyed the Lord even when the assignment seemed difficult. Surrender precedes service.",
        "startSeconds": 3495
      },
      {
        "heading": "God uses the ordinary",
        "scripture": "Acts 9:10–19",
        "explanation": "God's work is not dependent on public prominence or exceptional natural ability; offer yourself willingly to Him.",
        "startSeconds": 3798
      },
      {
        "heading": "God can use just one person",
        "scripture": "Acts 9:17–22",
        "explanation": "One faithful believer helped another who would be greatly used by God; do not underestimate personal obedience.",
        "startSeconds": 4202
      }
    ],
    "topics": [
      "Service",
      "God's Will",
      "Faithfulness",
      "Acts",
      "Vision"
    ]
  },
  {
    "slug": "god-will-fulfill-his-word-december-17-2025",
    "videoId": "Hrbm8OFDjmM",
    "title": "God Will Fulfill His Word",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 11:13–20",
    "scriptureBook": "Daniel",
    "date": "2025-12-17",
    "sermonStart": 1290,
    "description": "Dr. Jackson continues Daniel 11, reviewing the historical events understood in the sermon as fulfillment of prophecy concerning northern dominance over southern rulers. The central lesson is confidence in the reliability of God's Word.",
    "points": [
      {
        "heading": "The northern ruler takes fortified cities",
        "scripture": "Daniel 11:15",
        "explanation": "The sermon traces Antiochus the Great's advance and reads it in light of the prophecy.",
        "startSeconds": 2390
      },
      {
        "heading": "The southern forces cannot withstand him",
        "scripture": "Daniel 11:15–16",
        "explanation": "The preacher explains the changing balance of political power in the passage.",
        "startSeconds": 2438
      },
      {
        "heading": "He stands in the glorious land",
        "scripture": "Daniel 11:16",
        "explanation": "The sermon examines the reference to the land of Israel.",
        "startSeconds": 2489
      },
      {
        "heading": "He makes a treaty",
        "scripture": "Daniel 11:17",
        "explanation": "Dr. Jackson discusses the proposed agreement and dynastic marriage.",
        "startSeconds": 2519
      },
      {
        "heading": "His plan is foiled",
        "scripture": "Daniel 11:17",
        "explanation": "The second half of the verse illustrates the limits of human schemes.",
        "startSeconds": 2638
      },
      {
        "heading": "He turns toward the coastlands",
        "scripture": "Daniel 11:18",
        "explanation": "The sermon traces the ruler's subsequent reversal.",
        "startSeconds": 2715
      },
      {
        "heading": "He stumbles and falls",
        "scripture": "Daniel 11:19–20",
        "explanation": "The ruler falls and a successor rises, reminding listeners that God's Word and purposes endure beyond transient rulers.",
        "startSeconds": 2800
      }
    ],
    "topics": [
      "Daniel",
      "Bible Prophecy",
      "God's Sovereignty",
      "Scripture"
    ]
  },
  {
    "slug": "how-to-think-like-a-christian-december-14-2025",
    "videoId": "b4PP8RZnaR0",
    "title": "How to Think Like a Christian",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Guest preacher (then pastor of Bible Baptist Church, Fort Pierce)",
    "scripture": "Philippians 4:8",
    "scriptureBook": "Philippians",
    "date": "2025-12-14",
    "sermonStart": 476,
    "description": "In this small-group Bible study, Pastor Aiken explains eight practical filters for the Christian mind from Philippians 4:8. He encourages believers to examine their thoughts against God's Word, seek His peace in prayer and let right thinking shape their words and actions.",
    "points": [
      {
        "heading": "The reality test",
        "scripture": "Philippians 4:8",
        "explanation": "Ask whether a thought is actually true rather than giving weight to imagined anxieties.",
        "startSeconds": 1177
      },
      {
        "heading": "The respectability test",
        "scripture": "Philippians 4:8",
        "explanation": "Consider whether a thought is honest and honorable.",
        "startSeconds": 1483
      },
      {
        "heading": "The reasonability test",
        "scripture": "Philippians 4:8; James 1:8",
        "explanation": "Ask whether thinking is just and straight; turn to God in prayer for wisdom and stability.",
        "startSeconds": 1623
      },
      {
        "heading": "The reverence test",
        "scripture": "Philippians 4:8",
        "explanation": "Examine whether a thought is pure and pleasing to the Lord.",
        "startSeconds": 1971
      },
      {
        "heading": "The relationship test",
        "scripture": "Philippians 4:8; 1 Corinthians 13",
        "explanation": "Choose thoughts that foster love toward other people.",
        "startSeconds": 2192
      },
      {
        "heading": "The refinement test",
        "scripture": "Philippians 4:8",
        "explanation": "Focus on what is of good report instead of consuming or spreading negativity and gossip.",
        "startSeconds": 2440
      },
      {
        "heading": "The righteousness and recommendation tests",
        "scripture": "Philippians 4:8",
        "explanation": "Think on virtue and things worthy of praise, and let such thoughts be expressed in honorable actions and words.",
        "startSeconds": 2668
      }
    ],
    "topics": [
      "Philippians",
      "Christian Living",
      "Thought Life",
      "Prayer",
      "Relationships"
    ]
  },
  {
    "slug": "the-powers-that-be-are-ordained-of-god-december-10-2025",
    "videoId": "hJ4SxlFUnhs",
    "title": "The Powers That Be Are Ordained of God",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 11:5–12; Romans 13:1",
    "scriptureBook": "Daniel",
    "date": "2025-12-10",
    "sermonStart": 1434,
    "description": "In his Daniel series, Dr. Jackson examines the shifting rulers and alliances of the north and south recorded prophetically in Daniel 11. He emphasizes God's sovereignty over earthly powers and the peace believers find in trusting the Lord.",
    "points": [
      {
        "heading": "The third prophecy: the kings of the north and south",
        "scripture": "Daniel 11:5",
        "explanation": "The preacher explains the emerging northern and southern powers through the lens of Daniel's prophecy.",
        "startSeconds": 2289
      },
      {
        "heading": "The fourth prophecy: dominance of the southern kingdom",
        "scripture": "Daniel 11:6–12",
        "explanation": "The sermon traces five historical developments in the passage, including an attempted alliance, its failure, the rise of successors and shifting dominance.",
        "startSeconds": 2756
      },
      {
        "heading": "God's sovereignty over earthly power",
        "scripture": "Daniel 11:11–12; Romans 13:1",
        "explanation": "Earthly powers rise and fall; believers can find confidence in God's sovereign rule rather than human pride.",
        "startSeconds": 3227
      }
    ],
    "topics": [
      "Daniel",
      "Bible Prophecy",
      "God's Sovereignty",
      "Peace",
      "Trust"
    ]
  },
  {
    "slug": "why-was-jesus-born-december-7-2025",
    "videoId": "guwvLrFapPI",
    "title": "Why Was Jesus Born?",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "John 18:37",
    "scriptureBook": "John",
    "date": "2025-12-07",
    "sermonStart": 2472,
    "description": "Preaching on Jesus' own explanation of His birth, Dr. Gary Jackson considers four purposes of the incarnation: declaring truth, destroying the devil's works, dying for sinners and drawing the lost to Himself. He encourages believers to remember the meaning of Christmas and share the gospel.",
    "points": [
      {
        "heading": "To declare the truth",
        "scripture": "John 18:37",
        "explanation": "Christ came into the world to bear witness to the truth and fulfill Scripture, revealing God to humanity.",
        "startSeconds": 2733
      },
      {
        "heading": "To destroy the devil",
        "scripture": "1 John 3:8; Genesis 3:15",
        "explanation": "The Son of God came to undo the works of the devil; believers are urged to put on the armor of God.",
        "startSeconds": 3230
      },
      {
        "heading": "To die for sinners",
        "scripture": "John 12:27; Matthew 1:21; Mark 10:45; Hebrews 2:9",
        "explanation": "Jesus' name, life and sacrificial death point to His purpose of saving sinners.",
        "startSeconds": 3868
      },
      {
        "heading": "To draw the lost to Himself",
        "scripture": "Luke 19:10",
        "explanation": "The Savior came to seek and save the lost; Christians should share that good news with others.",
        "startSeconds": 4494
      }
    ],
    "topics": [
      "Christmas",
      "Jesus Christ",
      "Incarnation",
      "Salvation",
      "Gospel"
    ]
  },
  {
    "slug": "the-church-is-made-up-of-different-kinds-of-people-part-3-november-16-2025",
    "videoId": "dTnzZwOPy0Y",
    "title": "The Church Is Made Up of Different Kinds of People (Part 3)",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Romans 16:10–18",
    "scriptureBook": "Romans",
    "date": "2025-11-16",
    "sermonStart": 1902,
    "description": "Continuing his exposition of Romans 16, Dr. Jackson describes three kinds of people within the church: those approved in Christ, those outstanding in service and those who cause division. He calls believers to faithfulness and unity in Jesus Christ.",
    "points": [
      {
        "heading": "The approved",
        "scripture": "Romans 16:10; James 1:12",
        "explanation": "Apelles is commended as approved in Christ, illustrating faithfulness under testing.",
        "startSeconds": 2444
      },
      {
        "heading": "The outstanding",
        "scripture": "Romans 16:10–15",
        "explanation": "Paul names believers who labor in the Lord; their relationship with Christ makes their service distinct.",
        "startSeconds": 3190
      },
      {
        "heading": "The divisive",
        "scripture": "Romans 16:17–18",
        "explanation": "Paul warns the church to recognize divisive activity, selfish motives and deceptive words, while pursuing unity and serving Christ.",
        "startSeconds": 3669
      }
    ],
    "topics": [
      "Romans",
      "Church Membership",
      "Unity",
      "Faithfulness",
      "Discernment"
    ]
  },
  {
    "slug": "god-sent-an-angel-to-answer-daniels-prayer-november-12-2025",
    "videoId": "iuWepGQkl9E",
    "title": "God Sent an Angel to Answer Daniel's Prayer",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 10:10–13",
    "scriptureBook": "Daniel",
    "date": "2025-11-12",
    "sermonStart": 1295,
    "description": "In his study of Daniel, Dr. Jackson explains the heavenly messenger's response to Daniel's prayer. The passage encourages believers to remain faithful in prayer even when the answer seems delayed, recognizing the reality of spiritual warfare.",
    "points": [
      {
        "heading": "The angel touched Daniel",
        "scripture": "Daniel 10:10–11",
        "explanation": "Daniel was strengthened by the messenger after his time of prayer and fasting.",
        "startSeconds": 1586
      },
      {
        "heading": "The angel told Daniel his prayer had been heard",
        "scripture": "Daniel 10:12",
        "explanation": "God heard Daniel from the first day he humbled himself and prayed.",
        "startSeconds": 1938
      },
      {
        "heading": "The angel took twenty-one days to reach Daniel",
        "scripture": "Daniel 10:13; Ephesians 6:12",
        "explanation": "The delayed answer illustrates unseen spiritual opposition and the need for perseverance in prayer.",
        "startSeconds": 2299
      }
    ],
    "topics": [
      "Daniel",
      "Prayer",
      "Spiritual Warfare",
      "Perseverance"
    ]
  },
  {
    "slug": "the-church-is-made-up-of-different-kinds-of-people-part-2-november-9-2025",
    "videoId": "h_e2F3rmJzo",
    "title": "The Church Is Made Up of Different Kinds of People (Part 2)",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Romans 16:6–8",
    "scriptureBook": "Romans",
    "date": "2025-11-09",
    "sermonStart": 2491,
    "description": "Dr. Jackson continues his Romans 16 series by highlighting fellow workers, fellow sufferers and friends within the church. He urges believers to labor willingly, support those who suffer and welcome others with Christlike love.",
    "points": [
      {
        "heading": "The laborers",
        "scripture": "Romans 16:6",
        "explanation": "Mary labored diligently for the Lord and fellow believers; Christians should serve faithfully without resentment.",
        "startSeconds": 2898
      },
      {
        "heading": "The sufferers",
        "scripture": "Romans 16:7",
        "explanation": "Andronicus and Junia shared in suffering with Paul, reminding the church to support one another and endure for Christ.",
        "startSeconds": 3358
      },
      {
        "heading": "The friends",
        "scripture": "Romans 16:8; John 13:34–35",
        "explanation": "Paul's affection for Amplias illustrates Christian friendship and love extended to fellow believers and those who need the gospel.",
        "startSeconds": 4079
      }
    ],
    "topics": [
      "Romans",
      "Church Membership",
      "Christian Service",
      "Friendship",
      "Love"
    ]
  },
  {
    "slug": "the-introduction-to-daniels-last-vision-pictures-gods-will-november-5-2025",
    "videoId": "1AS3WtOtLDM",
    "title": "The Introduction to Daniel's Last Vision Pictures God's Will",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 10:4–9",
    "scriptureBook": "Daniel",
    "date": "2025-11-05",
    "sermonStart": 1463,
    "description": "Dr. Jackson examines the setting, messenger and power of Daniel's final vision. He draws practical application for believers who desire to know and remain in God's will, emphasizing trust and obedient readiness.",
    "points": [
      {
        "heading": "The place of the vision",
        "scripture": "Daniel 10:4",
        "explanation": "Daniel was by the Hiddekel (Tigris) River when the vision came; the preacher applies this to being where God wants us to be.",
        "startSeconds": 1914
      },
      {
        "heading": "The person giving the vision",
        "scripture": "Daniel 10:5–8",
        "explanation": "Daniel's encounter with the heavenly messenger highlights the greatness and authority of God's revelation.",
        "startSeconds": 2704
      },
      {
        "heading": "The power of the vision",
        "scripture": "Daniel 10:9",
        "explanation": "Daniel's response to the voice of the messenger demonstrates the overwhelming power of the revelation.",
        "startSeconds": 3290
      }
    ],
    "topics": [
      "Daniel",
      "God's Will",
      "Bible Prophecy",
      "Obedience"
    ]
  },
  {
    "slug": "the-introduction-to-daniels-last-vision-includes-prayer-and-fasting-october-29-2025",
    "videoId": "JF8qqOfh3mc",
    "title": "The Introduction to Daniel's Last Vision Includes Prayer and Fasting",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 10:2–3",
    "scriptureBook": "Daniel",
    "date": "2025-10-29",
    "sermonStart": 1892,
    "description": "In the second study of the introduction to Daniel's final vision, Dr. Jackson considers the purpose, proof and period of Daniel's prayer and fasting. He emphasizes seeking God's will and giving spiritual concerns priority.",
    "points": [
      {
        "heading": "The purpose of Daniel's praying and fasting",
        "scripture": "Daniel 10:2",
        "explanation": "Daniel mourned over the spiritual circumstances of God's people and sought the Lord earnestly.",
        "startSeconds": 2469
      },
      {
        "heading": "The proof of Daniel's praying and fasting",
        "scripture": "Daniel 10:3; Matthew 6:33",
        "explanation": "Daniel set aside pleasant food to devote attention to spiritual matters; believers are urged to put God's kingdom first.",
        "startSeconds": 2865
      },
      {
        "heading": "The period of Daniel's praying and fasting",
        "scripture": "Daniel 10:2–3",
        "explanation": "Daniel continued for three weeks, illustrating persistence and serious devotion to prayer.",
        "startSeconds": 3117
      }
    ],
    "topics": [
      "Daniel",
      "Prayer",
      "Fasting",
      "Spiritual Priorities"
    ]
  },
  {
    "slug": "christians-need-a-passion-to-be-a-blessing-to-others-october-26-2025",
    "videoId": "uK0rH671PJU",
    "title": "Christians Need a Passion to Be a Blessing to Others",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Romans 15:22–33",
    "scriptureBook": "Romans",
    "date": "2025-10-26",
    "sermonStart": 2235,
    "description": "Drawing on Paul's plans and relationships in Romans 15, Dr. Jackson challenges Christians to cultivate a sincere passion for sharing the gospel, encouraging believers, helping those in need and praying for others.",
    "points": [
      {
        "heading": "A passion for preaching the gospel",
        "scripture": "Romans 15:20–22",
        "explanation": "Paul's commitment to making Christ known motivated his travels and ministry; Christians likewise are called to share the gospel.",
        "startSeconds": 3025
      },
      {
        "heading": "A passion for encouraging the saints",
        "scripture": "Romans 15:23–24; Romans 1:11–12",
        "explanation": "Paul sought fellowship and mutual strengthening in faith, teaching believers to encourage one another.",
        "startSeconds": 3613
      },
      {
        "heading": "A passion for helping the needy",
        "scripture": "Romans 15:25–29",
        "explanation": "Paul carried a contribution to needy believers in Jerusalem, illustrating willingness to serve practically.",
        "startSeconds": 4221
      },
      {
        "heading": "A passion for praying for others",
        "scripture": "Romans 15:30–33; Ephesians 6:18",
        "explanation": "Paul requested prayer for protection, acceptance of his service and fellowship; the church is urged to intercede for one another.",
        "startSeconds": 4762
      }
    ],
    "topics": [
      "Romans",
      "Christian Service",
      "Gospel",
      "Encouragement",
      "Prayer"
    ]
  },
  {
    "slug": "the-introduction-to-daniels-last-vision-october-22-2025",
    "videoId": "HsSjWSc_OfY",
    "title": "The Introduction to Daniel's Last Vision",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 10:1, 4",
    "scriptureBook": "Daniel",
    "date": "2025-10-22",
    "sermonStart": 1160,
    "description": "Beginning the final vision in the book of Daniel, Dr. Jackson examines its period, prophecy and recipient. His message emphasizes the reliability of God's Word and the importance of studying Scripture with trust in the Lord.",
    "points": [
      {
        "heading": "The period of Daniel's last vision",
        "scripture": "Daniel 10:1, 4",
        "explanation": "Daniel identifies the historical setting and time of the vision, grounding the prophecy in a stated historical period.",
        "startSeconds": 1528
      },
      {
        "heading": "The prophecy of Daniel's last vision",
        "scripture": "Daniel 10:1",
        "explanation": "The revelation came from God; Daniel received understanding, encouraging believers to seek understanding of Scripture.",
        "startSeconds": 2056
      },
      {
        "heading": "The person of Daniel's last vision",
        "scripture": "Daniel 10:1; Daniel 1:7",
        "explanation": "Daniel is clearly identified as the recipient of the vision; God equipped him to receive and understand His revelation.",
        "startSeconds": 2398
      }
    ],
    "topics": [
      "Daniel",
      "Bible Prophecy",
      "Scripture",
      "God's Revelation"
    ]
  },
  {
    "slug": "the-minister-of-god-has-a-mission-october-19-2025",
    "videoId": "l7GOzN2Lb3Y",
    "title": "The Minister of God Has a Mission",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Romans 15:14–21",
    "scriptureBook": "Romans",
    "date": "2025-10-19",
    "sermonStart": 2533,
    "description": "In Romans 15, Dr. Jackson outlines the mission of God's servant as partner, priest, preacher and pioneer. While addressing Paul's ministry, he applies the principles to every believer's responsibility to share the gospel and serve the Lord.",
    "points": [
      {
        "heading": "He is a partner",
        "scripture": "Romans 15:14–15",
        "explanation": "Paul recognizes the goodness and knowledge of fellow believers and their ability to encourage one another.",
        "startSeconds": 3062
      },
      {
        "heading": "He is a priest",
        "scripture": "Romans 15:16",
        "explanation": "Paul describes ministering the gospel so that the Gentiles' offering may be acceptable to God, sanctified by the Holy Spirit.",
        "startSeconds": 3528
      },
      {
        "heading": "He is a preacher",
        "scripture": "Romans 15:17–19",
        "explanation": "A faithful preacher gives Christ the credit, emphasizes obedience, maintains integrity, relies on God's power and fulfills the work entrusted to him.",
        "startSeconds": 4039
      },
      {
        "heading": "He is a pioneer",
        "scripture": "Romans 15:20–21",
        "explanation": "Paul strives to preach where Christ has not been named, encouraging Christians to reach those who have not heard.",
        "startSeconds": 4670
      }
    ],
    "topics": [
      "Romans",
      "Ministry",
      "Gospel",
      "Missions",
      "Christian Service"
    ]
  },
  {
    "slug": "daniels-prophecy-of-the-seventy-weeks-october-15-2025",
    "videoId": "wgut8gMKdu4",
    "title": "Daniel's Prophecy of the Seventy Weeks",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 9:25–27",
    "scriptureBook": "Daniel",
    "date": "2025-10-15",
    "sermonStart": 1185,
    "description": "Dr. Jackson studies Daniel's seventy-week prophecy in three periods. He explains his dispensational understanding of the passage's historical fulfillment and future events, emphasizing readiness for Christ's return rather than date-setting.",
    "points": [
      {
        "heading": "The first period: seven weeks",
        "scripture": "Daniel 9:25",
        "explanation": "The first period concerns the decree to restore Jerusalem and rebuilding in difficult circumstances.",
        "startSeconds": 1631
      },
      {
        "heading": "The second period: sixty-two weeks",
        "scripture": "Daniel 9:26",
        "explanation": "The second period leads to Messiah being cut off and the subsequent destruction described in the text.",
        "startSeconds": 2136
      },
      {
        "heading": "The third period: one week",
        "scripture": "Daniel 9:27",
        "explanation": "In his interpretation, the remaining week concerns future tribulation; he urges believers to be ready for the Lord's return.",
        "startSeconds": 2683
      }
    ],
    "topics": [
      "Daniel",
      "Bible Prophecy",
      "Second Coming",
      "Messiah",
      "Readiness"
    ]
  },
  {
    "slug": "missions-begins-and-ends-with-worship-october-12-2025",
    "videoId": "AvhzkSV0ORM",
    "title": "Missions Begins and Ends With Worship",
    "speaker": "Derek Thomas",
    "speakerRole": "Missionary to Ukraine",
    "scripture": "Psalm 96:1–3",
    "scriptureBook": "Psalms",
    "date": "2025-10-12",
    "sermonStart": 4287,
    "description": "Missionary Derek Thomas shares a message at Liberty's missions conference on the connection between worship and evangelism. From Psalm 96 and John 4, he encourages believers to surrender to God, go, give and pray so others may worship Christ.",
    "points": [
      {
        "heading": "Missions begins from a heart of worship",
        "scripture": "Psalm 96:1–3; Isaiah 6:8; 2 Corinthians 8:5",
        "explanation": "A heart that recognizes God's glory desires to proclaim His salvation. Thomas applies this to willingness to go, give and pray.",
        "startSeconds": 4681
      },
      {
        "heading": "Missions ends with hearts that worship",
        "scripture": "John 4:23–24; Revelation 7:9–10",
        "explanation": "God seeks true worshippers; the purpose of gospel outreach is for people from every nation to know and worship Him.",
        "startSeconds": 5894
      }
    ],
    "topics": [
      "Missions",
      "Worship",
      "Gospel",
      "Surrender",
      "Prayer"
    ]
  },
  {
    "slug": "living-by-faith-for-the-cause-of-christ-october-8-2025",
    "videoId": "Hx1koShrAkU",
    "title": "Living by Faith for the Cause of Christ",
    "speaker": "Jeremy Rowland",
    "speakerRole": "Church Planting Missionary",
    "scripture": "Acts 11:19–30",
    "scriptureBook": "Acts",
    "date": "2025-10-08",
    "sermonStart": 3775,
    "description": "Jeremy Rowland shares a missions conference message from the early church at Antioch, encouraging Christians to make Christ's cause their priority and to respond to the needs of other churches with faith and generosity.",
    "points": [
      {
        "heading": "The gospel spreads through persecution",
        "scripture": "Acts 11:19–21",
        "explanation": "Believers scattered from Jerusalem continued to preach, and new churches grew as people came to Christ.",
        "startSeconds": 3777
      },
      {
        "heading": "Encourage and establish new churches",
        "scripture": "Acts 11:22–26",
        "explanation": "Barnabas and Paul strengthened the young Antioch church through encouragement, instruction and leadership.",
        "startSeconds": 3831
      },
      {
        "heading": "Put Christ's cause above personal circumstances",
        "scripture": "Acts 11:27–30",
        "explanation": "When famine was predicted, the Antioch believers gave according to their ability to help others. Rowland applies the passage to living by faith and missions giving.",
        "startSeconds": 4112
      }
    ],
    "topics": [
      "Missions",
      "Church Planting",
      "Faith",
      "Generosity"
    ]
  },
  {
    "slug": "a-vision-of-god-that-leads-to-missions-october-5-2025",
    "videoId": "fio71yWIVLo",
    "title": "A Vision of God That Leads to Missions",
    "speaker": "Lou Rossi",
    "speakerRole": "Evangelist",
    "scripture": "Isaiah 6:1–10",
    "scriptureBook": "Isaiah",
    "date": "2025-10-05",
    "sermonStart": 2956,
    "description": "Evangelist Lou Rossi shows how Isaiah's encounter with the holiness of God led to conviction, confession, cleansing and a willing response to God's commission. He connects personal revival with a heart for worldwide missions.",
    "points": [
      {
        "heading": "Conviction",
        "scripture": "Isaiah 6:1–5",
        "explanation": "Seeing the Lord's holiness brings an awareness of personal sin and need.",
        "startSeconds": 3669
      },
      {
        "heading": "Confession",
        "scripture": "Isaiah 6:5",
        "explanation": "Isaiah acknowledges his own sin specifically and honestly before God.",
        "startSeconds": 4186
      },
      {
        "heading": "Cleansing",
        "scripture": "Isaiah 6:6–7",
        "explanation": "The Lord removes guilt, preparing Isaiah for restored fellowship and service.",
        "startSeconds": 4312
      },
      {
        "heading": "Commission",
        "scripture": "Isaiah 6:8–10",
        "explanation": "Isaiah willingly responds to God's call to go, even when the work is difficult.",
        "startSeconds": 4689
      }
    ],
    "topics": [
      "Missions",
      "Holiness",
      "Confession",
      "Revival",
      "Calling"
    ]
  },
  {
    "slug": "saved-and-called-to-serve-october-1-2025",
    "videoId": "iA8_4eh5ynE",
    "title": "Saved and Called to Serve",
    "speaker": "Jim Telman",
    "speakerRole": "Missionary to Uganda",
    "scripture": "2 Timothy 1:7–9",
    "scriptureBook": "2 Timothy",
    "date": "2025-10-01",
    "sermonStart": 2853,
    "description": "Missionary Jim Telman explains that salvation and God's call to serve are inseparable. He encourages believers to overcome fear, accept the cost of gospel service, and be faithful to the opportunities God gives.",
    "points": [
      {
        "heading": "Saved and called",
        "scripture": "2 Timothy 1:9",
        "explanation": "Christ saves believers and calls them to participate in His work according to His purpose and grace.",
        "startSeconds": 3025
      },
      {
        "heading": "Fear is not an excuse",
        "scripture": "2 Timothy 1:7",
        "explanation": "God gives the power, love and sound mind needed to serve rather than allowing fear to stop us.",
        "startSeconds": 3123
      },
      {
        "heading": "Participate in the afflictions of the gospel",
        "scripture": "2 Timothy 1:8",
        "explanation": "Sharing the gospel may involve hardship, but ministry deserves priority in Christian life.",
        "startSeconds": 3446
      },
      {
        "heading": "Be faithful in the work God gives",
        "scripture": "1 Timothy 1:12",
        "explanation": "Christ enables believers for ministry, and faithfulness in small responsibilities prepares them for further service.",
        "startSeconds": 3734
      }
    ],
    "topics": [
      "Calling",
      "Missions",
      "Service",
      "Faithfulness"
    ]
  },
  {
    "slug": "christs-ministry-was-for-all-mankind-september-28-2025",
    "videoId": "UFaZvof1QlQ",
    "title": "Christ's Ministry Was for All Mankind",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Romans 15:8–13",
    "scriptureBook": "Romans",
    "date": "2025-09-28",
    "sermonStart": 2798,
    "description": "Dr. Jackson explains that Christ's ministry was not limited to one people. Paul connects the promises to Israel, the inclusion of Gentiles and the enduring hope of believers, urging Christians to share the gospel with everyone.",
    "points": [
      {
        "heading": "Christ's ministry is presented to us",
        "scripture": "Romans 15:8–9",
        "explanation": "Jesus fulfilled God's promises and opened the way for Gentiles to glorify God for His mercy.",
        "startSeconds": 3612
      },
      {
        "heading": "Christ's ministry was predicted for us",
        "scripture": "Romans 15:9–12",
        "explanation": "Paul draws on the Old Testament to show that the nations would rejoice and hope in the Lord.",
        "startSeconds": 4089
      },
      {
        "heading": "Christ's ministry is preserved in us",
        "scripture": "Romans 15:13",
        "explanation": "Paul prays that believers would abound in hope through the Holy Spirit, a reminder to continue Christ's mission.",
        "startSeconds": 4872
      }
    ],
    "topics": [
      "Gospel",
      "Missions",
      "Romans",
      "Hope"
    ]
  },
  {
    "slug": "understanding-daniels-seventy-weeks-september-24-2025",
    "videoId": "hM6GeyMTxY4",
    "title": "Understanding Daniel's Seventy Weeks",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 9:24",
    "scriptureBook": "Daniel",
    "date": "2025-09-24",
    "sermonStart": 1823,
    "description": "In his Daniel series, Dr. Jackson explains the historical context of the seventy weeks and why he understands them as a period of years concerning Israel. He urges Christians to take God's Word seriously and be ready for Christ's return.",
    "points": [
      {
        "heading": "The prophecy followed seventy years of captivity",
        "scripture": "Daniel 9:24; 2 Chronicles 36:21",
        "explanation": "He relates the earlier captivity to the prophetic timetable and the neglected sabbatical years.",
        "startSeconds": 2051
      },
      {
        "heading": "The prophecy concerns 490 years",
        "scripture": "Daniel 9:24; Leviticus 25:8–10",
        "explanation": "Using the scriptural context and the concept of weeks of years, he explains his interpretation of the seventy weeks.",
        "startSeconds": 2908
      },
      {
        "heading": "The prophecy concerns the Jewish people",
        "scripture": "Daniel 9:24",
        "explanation": "He emphasizes that the passage specifies Daniel's people and holy city, then applies the study to readiness.",
        "startSeconds": 3275
      }
    ],
    "topics": [
      "Daniel",
      "Bible Prophecy",
      "Israel",
      "Readiness"
    ]
  },
  {
    "slug": "how-daniel-received-the-prophecy-of-the-seventy-weeks-september-17-2025",
    "videoId": "j-KqrJ3QHlI",
    "title": "How Daniel Received the Prophecy of the Seventy Weeks",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 9:20–23",
    "scriptureBook": "Daniel",
    "date": "2025-09-17",
    "sermonStart": 1378,
    "description": "Dr. Jackson examines the circumstances in which Gabriel brought Daniel the prophecy of the seventy weeks. The lesson emphasizes prayer, God's messengers, and the wisdom and ability God supplies for His will.",
    "points": [
      {
        "heading": "Delivered while Daniel prayed",
        "scripture": "Daniel 9:20–21",
        "explanation": "Daniel was confessing sin and praying for his people when God sent the answer.",
        "startSeconds": 1833
      },
      {
        "heading": "Delivered by an angel",
        "scripture": "Daniel 9:21",
        "explanation": "Gabriel was God's messenger; the lesson distinguishes the work of angels from God's own attributes.",
        "startSeconds": 2183
      },
      {
        "heading": "Delivered verbally",
        "scripture": "Daniel 9:22–23",
        "explanation": "Gabriel came to give Daniel understanding. Dr. Jackson applies this to seeking God's wisdom and obeying His direction.",
        "startSeconds": 2671
      }
    ],
    "topics": [
      "Daniel",
      "Prayer",
      "Bible Prophecy",
      "Angels",
      "Wisdom"
    ]
  },
  {
    "slug": "god-is-able-to-give-you-more-than-you-expect-september-14-2025",
    "videoId": "ymj7c2gtcrU",
    "title": "God Is Able to Give You More Than You Expect",
    "speaker": "Stephen Wilson",
    "speakerRole": "Guest Speaker, Hope Children's Home",
    "scripture": "Ephesians 3:20",
    "scriptureBook": "Ephesians",
    "date": "2025-09-14",
    "sermonStart": 3849,
    "description": "Guest speaker Stephen Wilson encourages believers to trust God's extraordinary power. From Ephesians 3, he explains that God is greater than the obstacles people face and able to restore lives and save those who trust Christ.",
    "points": [
      {
        "heading": "God exceeds our expectations",
        "scripture": "Ephesians 3:20; 1 Samuel 1:11",
        "explanation": "God's ability surpasses our understanding, and Hannah's prayer illustrates trusting Him amid difficulty.",
        "startSeconds": 3879
      },
      {
        "heading": "God is able to move mountains",
        "scripture": "Mark 11:22–23",
        "explanation": "Wilson applies Christ's teaching to obstacles that hinder spiritual growth and encourages prayer and faith.",
        "startSeconds": 4179
      },
      {
        "heading": "God is able to restore and save",
        "scripture": "Isaiah 64:8; Ephesians 3:20",
        "explanation": "God works in people's lives as a potter works with clay, bringing restoration and pointing them toward salvation in Christ.",
        "startSeconds": 4602
      }
    ],
    "topics": [
      "Faith",
      "Prayer",
      "Restoration",
      "Salvation"
    ]
  },
  {
    "slug": "daniels-prayer-of-confession-teaches-us-how-to-pray-for-deliverance-september-3-2025",
    "videoId": "mczdRz5cokA",
    "title": "Daniel's Prayer of Confession Teaches Us How to Pray for Deliverance",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 9:15–17",
    "scriptureBook": "Daniel",
    "date": "2025-09-03",
    "sermonStart": 1030,
    "description": "Dr. Jackson draws three practical lessons from Daniel's prayer for Jerusalem. He explains how believers can appeal to God's past faithfulness, ask Him to turn away anger, and seek the blessing of His presence.",
    "points": [
      {
        "heading": "Ask God for remembrance",
        "scripture": "Daniel 9:15",
        "explanation": "Daniel recalls God's earlier deliverance from Egypt as he asks for help in the present.",
        "startSeconds": 1493
      },
      {
        "heading": "Ask God for repentance",
        "scripture": "Daniel 9:16",
        "explanation": "Daniel asks God to turn away His anger from Jerusalem; Jackson explains the sense of turning in the text.",
        "startSeconds": 2018
      },
      {
        "heading": "Ask God for radiance",
        "scripture": "Daniel 9:17",
        "explanation": "Daniel asks the Lord's face to shine upon the desolate sanctuary and seeks restoration for the Lord's sake.",
        "startSeconds": 2647
      }
    ],
    "topics": [
      "Daniel",
      "Prayer",
      "Confession",
      "Deliverance"
    ]
  },
  {
    "slug": "what-made-america-great-july-6-2025",
    "videoId": "j-9xO4dUHMY",
    "title": "What Made America Great?",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Psalm 33:12",
    "scriptureBook": "Psalms",
    "date": "2025-07-06",
    "sermonStart": 2215,
    "description": "Dr. Jackson reflects on freedom, moral and spiritual foundations, and faith in God in a message preached near Independence Day. He encourages believers to pray for the nation and remain faithful to biblical principles.",
    "points": [
      {
        "heading": "Freedom",
        "scripture": "Psalm 33:12; Leviticus 25:10",
        "explanation": "He encourages gratitude for freedom and recognizes its value in the life of a nation.",
        "startSeconds": 2604
      },
      {
        "heading": "Foundations",
        "scripture": "Psalm 11:3",
        "explanation": "He urges believers to uphold biblical principles as the foundation for life and society.",
        "startSeconds": 2961
      },
      {
        "heading": "Faith",
        "scripture": "Matthew 21:22; Hebrews 11:6",
        "explanation": "He stresses faith in God and the importance of prayer both personally and for the nation.",
        "startSeconds": 3179
      }
    ],
    "topics": [
      "Faith",
      "Prayer",
      "Christian Living",
      "Freedom"
    ]
  },
  {
    "slug": "ministrys-most-important-ingredient-june-25-2025",
    "videoId": "JZOe2mUoIIM",
    "title": "Ministry's Most Important Ingredient",
    "speaker": "Pastor Anthony Aiken",
    "speakerRole": "Guest Preacher, then Pastor of Bible Baptist Church, Fort Pierce",
    "scripture": "1 Corinthians 13:1–3",
    "scriptureBook": "1 Corinthians",
    "date": "2025-06-25",
    "sermonStart": 2148,
    "description": "Pastor Anthony Aiken teaches that love is essential to Christian ministry. From 1 Corinthians 13, he shows that speech, knowledge and sacrifice without biblical love amount to nothing, and encourages truth spoken with love.",
    "points": [
      {
        "heading": "Language minus love equals nothing",
        "scripture": "1 Corinthians 13:1",
        "explanation": "Even impressive speaking or preaching is empty when it lacks love for the people being served.",
        "startSeconds": 2316
      },
      {
        "heading": "Knowledge minus love equals nothing",
        "scripture": "1 Corinthians 13:2",
        "explanation": "Knowledge alone can produce pride; genuine love builds up others and gives truth its proper expression.",
        "startSeconds": 2824
      },
      {
        "heading": "Sacrifice minus love equals nothing",
        "scripture": "1 Corinthians 13:3",
        "explanation": "Giving possessions or even making great personal sacrifices is of no spiritual profit apart from love.",
        "startSeconds": 3239
      }
    ],
    "topics": [
      "Love",
      "Ministry",
      "Service",
      "Christian Living"
    ]
  },
  {
    "slug": "god-has-opened-the-door-of-salvation-to-the-whole-world-may-18-2025",
    "videoId": "EYIwOwAhjG0",
    "title": "God Has Opened the Door of Salvation to the Whole World",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Romans 11:11–16",
    "scriptureBook": "Romans",
    "date": "2025-05-18",
    "sermonStart": 2209,
    "description": "Dr. Jackson explains from Romans 11 that God's salvation is available to all people. He studies the consequences of Israel's fall, Paul's ministry to Gentiles and the illustration of the firstfruits, encouraging Christians to share the gospel broadly.",
    "points": [
      {
        "heading": "The consequences of Israel's fall",
        "scripture": "Romans 11:11–12",
        "explanation": "Paul explains how salvation came to the Gentiles and urges believers not to assume others cannot be saved.",
        "startSeconds": 2576
      },
      {
        "heading": "The core of Paul's ministry",
        "scripture": "Romans 11:13–15",
        "explanation": "Paul's commission to the Gentiles shows God's purpose to reach the world with the gospel.",
        "startSeconds": 3214
      },
      {
        "heading": "The concept of the firstfruits",
        "scripture": "Romans 11:16",
        "explanation": "Paul uses the lump of dough and tree roots to illustrate Israel's spiritual heritage.",
        "startSeconds": 3589
      }
    ],
    "topics": [
      "Gospel",
      "Salvation",
      "Romans",
      "Evangelism"
    ]
  },
  {
    "slug": "god-is-omnipotent-april-2-2025",
    "videoId": "sQKYLkAkjdQ",
    "title": "God Is Omnipotent",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 6:25–28",
    "scriptureBook": "Daniel",
    "date": "2025-04-02",
    "sermonStart": 877,
    "description": "Dr. Jackson examines Darius's decree after Daniel's deliverance from the lions. The lesson explores God's power, peace, faithfulness, eternal kingdom and ability to deliver His people.",
    "points": [
      {
        "heading": "God gives us peace",
        "scripture": "Daniel 6:25",
        "explanation": "The Lord is able to give peace even through difficult circumstances.",
        "startSeconds": 1162
      },
      {
        "heading": "God should be feared",
        "scripture": "Daniel 6:26",
        "explanation": "The living God is worthy of reverence and remains steadfast forever.",
        "startSeconds": 1776
      },
      {
        "heading": "We should be in awe of God",
        "scripture": "Daniel 6:26",
        "explanation": "His kingdom cannot be destroyed; nothing can dethrone Him.",
        "startSeconds": 1970
      },
      {
        "heading": "His dominion shall endure forever",
        "scripture": "Daniel 6:26",
        "explanation": "God's rule never ends, giving believers confidence in His kingdom.",
        "startSeconds": 1996
      },
      {
        "heading": "God is able to deliver",
        "scripture": "Daniel 6:27",
        "explanation": "God rescues and delivers His people, encouraging believers to trust Him in prayer.",
        "startSeconds": 2034
      },
      {
        "heading": "God works signs and wonders",
        "scripture": "Daniel 6:27–28",
        "explanation": "Darius recognized that Daniel's rescue was a miracle of God's power, giving believers reason to reverence Him.",
        "startSeconds": 2082
      }
    ],
    "topics": [
      "Daniel",
      "God's Power",
      "Faith",
      "Peace",
      "Deliverance"
    ]
  },
  {
    "slug": "god-shows-mercy-on-whom-he-will-have-mercy-march-16-2025",
    "videoId": "aGgxt-5QURA",
    "title": "God Shows Mercy on Whom He Will Have Mercy",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Romans 9:14–21",
    "scriptureBook": "Romans",
    "date": "2025-03-16",
    "sermonStart": 2353,
    "description": "Dr. Jackson considers Paul's question about God's righteousness and mercy, using the examples of Moses, Pharaoh and the potter and clay. He encourages believers to trust God's prerogative, plan and purpose even when they cannot understand their circumstances.",
    "points": [
      {
        "heading": "God's mercy is His prerogative",
        "scripture": "Romans 9:14–16",
        "explanation": "Mercy is not something anyone earns; God chooses to extend it in accordance with His righteousness.",
        "startSeconds": 2773
      },
      {
        "heading": "God's mercy is His plan",
        "scripture": "Romans 9:17–18",
        "explanation": "The example of Pharaoh illustrates God's purpose and authority; believers can trust His plan even when events do not unfold as anticipated.",
        "startSeconds": 3261
      },
      {
        "heading": "God's mercy is His purpose",
        "scripture": "Romans 9:19–21",
        "explanation": "The potter and clay illustrate that God's sovereign purpose calls for humility, submission and trust.",
        "startSeconds": 4248
      }
    ],
    "topics": [
      "Mercy",
      "Romans",
      "God's Sovereignty",
      "Faith"
    ]
  },
  {
    "slug": "who-are-israelites-february-9-2025",
    "videoId": "28FpLNoyrIc",
    "title": "Who Are Israelites?",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Romans 9:4–5",
    "scriptureBook": "Romans",
    "date": "2025-02-09",
    "sermonStart": 1861,
    "description": "In this Romans exposition, Dr. Jackson reviews the privileges Paul enumerates for Israel, including their heritage, adoption, God's glory, covenants, law, worship, promises, patriarchs and the Messiah. He connects these biblical privileges with gratitude for God's grace and the responsibility to share the gospel.",
    "points": [
      {
        "heading": "The privilege of Abraham's descendants",
        "scripture": "Romans 9:4",
        "explanation": "The sermon traces the Israelites' family heritage through Abraham, Isaac and Jacob.",
        "startSeconds": 2420
      },
      {
        "heading": "The privilege of adoption",
        "scripture": "Romans 9:4",
        "explanation": "Israel was set apart by God; the preacher contrasts this privilege with the believer's relationship to God through faith in Christ.",
        "startSeconds": 2596
      },
      {
        "heading": "The privilege of God's glory",
        "scripture": "Romans 9:4",
        "explanation": "The Old Testament accounts of God's presence among His people illustrate His glory.",
        "startSeconds": 2841
      },
      {
        "heading": "The privilege of covenants",
        "scripture": "Romans 9:4",
        "explanation": "God's covenants reveal His faithfulness and enduring grace.",
        "startSeconds": 3108
      },
      {
        "heading": "The privilege of God's law",
        "scripture": "Romans 9:4",
        "explanation": "The giving of the law was a significant responsibility and privilege.",
        "startSeconds": 3465
      },
      {
        "heading": "The privilege of God's service",
        "scripture": "Romans 9:4",
        "explanation": "God gave instructions for worship and service, underscoring the importance of serving Him.",
        "startSeconds": 3604
      },
      {
        "heading": "The privilege of God's promises",
        "scripture": "Romans 9:4",
        "explanation": "Believers can take encouragement from God's faithful promises.",
        "startSeconds": 3986
      },
      {
        "heading": "The privilege of the fathers",
        "scripture": "Romans 9:5",
        "explanation": "The heritage of the patriarchs supplied an important foundation.",
        "startSeconds": 4303
      },
      {
        "heading": "The privilege of the Messiah",
        "scripture": "Romans 9:5",
        "explanation": "Christ's earthly lineage and the offer of salvation give the passage its culminating significance.",
        "startSeconds": 4402
      }
    ],
    "topics": [
      "Romans",
      "Israel",
      "Covenants",
      "Jesus Christ",
      "Gospel"
    ]
  },
  {
    "slug": "the-christian-should-let-the-lord-have-his-way-february-5-2025",
    "videoId": "Lg51HUQGtUM",
    "title": "The Christian Should Let the Lord Have His Way in Their Life",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 5:10–17",
    "scriptureBook": "Daniel",
    "date": "2025-02-05",
    "sermonStart": 1263,
    "description": "Daniel's response to Belshazzar illustrates three attitudes that help Christians yield to God's will. Dr. Jackson challenges believers to cultivate an excellent, willing and yielded spirit through the work of the Holy Spirit.",
    "points": [
      {
        "heading": "By having an excellent spirit",
        "scripture": "Daniel 5:10–12",
        "explanation": "Daniel's attitude and testimony point to a life displaying the fruit of the Spirit rather than complaining or gossip.",
        "startSeconds": 1755
      },
      {
        "heading": "By having a willing spirit",
        "scripture": "Daniel 5:13–16",
        "explanation": "Daniel was willing to serve and respond when needed; a believer should be available for God's purposes.",
        "startSeconds": 2393
      },
      {
        "heading": "By having a yielded spirit",
        "scripture": "Daniel 5:16–17",
        "explanation": "Daniel declined the king's rewards and answered faithfully, illustrating a life surrendered to the Lord.",
        "startSeconds": 2725
      }
    ],
    "topics": [
      "Daniel",
      "God's Will",
      "Christian Living",
      "Holy Spirit"
    ]
  },
  {
    "slug": "believers-need-a-burden-for-the-lost-december-15-2024",
    "videoId": "b5likX8dapU",
    "title": "Believers Need a Burden for the Lost",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Romans 9:1–3",
    "scriptureBook": "Romans",
    "date": "2024-12-15",
    "sermonStart": 1663,
    "description": "Dr. Jackson examines Paul's deep concern for his fellow Israelites and urges Christians to seek the Holy Spirit's love for people who need Christ. Paul demonstrates a sincere, intense and sacrificial burden for the lost.",
    "points": [
      {
        "heading": "Paul's burden was sincere",
        "scripture": "Romans 9:1",
        "explanation": "Paul attests to the truth of his concern. The love produced by the Spirit gives believers genuine compassion.",
        "startSeconds": 2183
      },
      {
        "heading": "Paul's burden was intense",
        "scripture": "Romans 9:2",
        "explanation": "Paul's continuing sorrow illustrates a concern for others' spiritual needs that goes beyond a passing feeling.",
        "startSeconds": 2727
      },
      {
        "heading": "Paul's burden was sacrificial",
        "scripture": "Romans 9:3",
        "explanation": "Paul's extraordinary willingness to sacrifice for others illustrates the depth of his love and calls believers to share the gospel.",
        "startSeconds": 3234
      }
    ],
    "topics": [
      "Romans",
      "Evangelism",
      "Compassion",
      "Holy Spirit",
      "Salvation"
    ]
  },
  {
    "slug": "faithfulness-to-god-will-bring-the-blessings-of-god-december-11-2024",
    "videoId": "EiXwouKM7RU",
    "title": "Faithfulness to God Will Bring the Blessings of God",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 3:26–30",
    "scriptureBook": "Daniel",
    "date": "2024-12-11",
    "sermonStart": 1554,
    "description": "Dr. Jackson studies the aftermath of the fiery furnace, emphasizing the faithful testimony of Shadrach, Meshach and Abednego. The message encourages believers to remain faithful through trouble, honor the Lord and look toward eternal rewards.",
    "points": [
      {
        "heading": "Remain faithful in our testimony",
        "scripture": "Daniel 3:26",
        "explanation": "Their public testimony remained consistent and honored God across the years.",
        "startSeconds": 1846
      },
      {
        "heading": "Remain faithful through our troubles",
        "scripture": "Daniel 3:27",
        "explanation": "Their deliverance illustrates God's power and encourages trust in difficulty.",
        "startSeconds": 2282
      },
      {
        "heading": "Remain faithful to God Almighty",
        "scripture": "Daniel 3:28–29",
        "explanation": "Their refusal to worship another god demonstrates steadfast allegiance to the Lord.",
        "startSeconds": 2792
      },
      {
        "heading": "Remain faithful for eternal rewards",
        "scripture": "Daniel 3:30",
        "explanation": "Their promotion prompts a broader application about serving God with an eternal perspective.",
        "startSeconds": 3036
      }
    ],
    "topics": [
      "Faithfulness",
      "Daniel",
      "Trials",
      "Christian Living",
      "Eternal Rewards"
    ]
  },
  {
    "slug": "the-spirit-controlled-life-will-give-you-victory-december-4-2024",
    "videoId": "VYH9GhG5PNw",
    "title": "The Spirit Controlled Life Will Give You Victory",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 3:19–25",
    "scriptureBook": "Daniel",
    "date": "2024-12-04",
    "sermonStart": 1528,
    "description": "Using the account of Nebuchadnezzar's anger and the three Hebrews' experience in the fiery furnace, Dr. Jackson teaches that yielding to the Holy Spirit enables believers to respond to anger, trouble and severe trials in faith.",
    "points": [
      {
        "heading": "Victory over anger",
        "scripture": "Daniel 3:19; Ephesians 4:31–32",
        "explanation": "Nebuchadnezzar's fury illustrates the dangers of anger, while the Spirit's fruit includes temperance and self-control.",
        "startSeconds": 1862
      },
      {
        "heading": "Victory over trouble",
        "scripture": "Daniel 3:20–23",
        "explanation": "The three Hebrews faced trouble without abandoning their trust in God. Faith does not require understanding every circumstance.",
        "startSeconds": 2656
      },
      {
        "heading": "Victory over fiery trials",
        "scripture": "Daniel 3:24–25",
        "explanation": "God's presence in the furnace encourages believers to trust Him through life's most severe trials.",
        "startSeconds": 3041
      }
    ],
    "topics": [
      "Daniel",
      "Holy Spirit",
      "Anger",
      "Trials",
      "Victory"
    ]
  },
  {
    "slug": "christ-does-not-condemn-the-believer-december-1-2024",
    "videoId": "w60o1YzTL5c",
    "title": "Christ Does Not Condemn the Believer",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Romans 8:34",
    "scriptureBook": "Romans",
    "date": "2024-12-01",
    "sermonStart": 1676,
    "description": "Dr. Jackson explains the assurance of Romans 8:34: Christ does not condemn those who believe, but intercedes for them. The message unfolds the significance of His death, resurrection and exaltation at the Father's right hand.",
    "points": [
      {
        "heading": "Christ died for us",
        "scripture": "Romans 8:34",
        "explanation": "Christ bore the believer's sins, grounding forgiveness and assurance in His saving work.",
        "startSeconds": 2165
      },
      {
        "heading": "Christ has risen from the dead for us",
        "scripture": "Romans 8:34; Romans 4:25",
        "explanation": "His resurrection provides hope and assures believers of the effectiveness of His sacrifice.",
        "startSeconds": 2673
      },
      {
        "heading": "Christ has been exalted for us",
        "scripture": "Romans 8:34; Hebrews 10:11–12",
        "explanation": "Jesus is at God's right hand, interceding for His people. Believers can rest in His finished work and ongoing intercession.",
        "startSeconds": 3019
      }
    ],
    "topics": [
      "Romans",
      "Assurance",
      "Jesus Christ",
      "Resurrection",
      "Intercession"
    ]
  },
  {
    "slug": "the-christian-is-to-live-by-faith-november-20-2024",
    "videoId": "icXsNuJmDZE",
    "title": "The Christian Is to Live by Faith",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 3:8–18",
    "scriptureBook": "Daniel",
    "date": "2024-11-20",
    "sermonStart": 1301,
    "description": "Dr. Jackson uses Shadrach, Meshach and Abednego's refusal to worship the golden image as an example of living by faith. Christians are encouraged to obey even when circumstances seem confusing, believe God cares and trust His promises.",
    "points": [
      {
        "heading": "By faith the Christian obeys God even when it doesn't make sense",
        "scripture": "Daniel 3:8–12",
        "explanation": "The three Hebrews remained obedient despite pressure and the threat of consequences.",
        "startSeconds": 1631
      },
      {
        "heading": "By faith a Christian believes God cares about their problems",
        "scripture": "Daniel 3:13–15",
        "explanation": "The king's threat tested their trust; believers can rely on God's care through their problems.",
        "startSeconds": 2198
      },
      {
        "heading": "By faith the Christian believes in the promises of God",
        "scripture": "Daniel 3:16–18",
        "explanation": "They trusted God's ability to deliver and refused idolatry even if deliverance did not come as expected.",
        "startSeconds": 2480
      }
    ],
    "topics": [
      "Daniel",
      "Faith",
      "Obedience",
      "God's Promises"
    ]
  },
  {
    "slug": "the-words-every-christian-longs-to-hear-november-17-2024",
    "videoId": "zodV4BiMZUQ",
    "title": "The Words Every Christian Longs to Hear",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Matthew 25:14–30",
    "scriptureBook": "Matthew",
    "date": "2024-11-17",
    "sermonStart": 1927,
    "description": "Dr. Jackson explores the parable of the talents and the joy of hearing the Lord commend a faithful servant. He explains the accountability and rewards of service, then concludes with three practical marks of the servant who longs to hear those words.",
    "points": [
      {
        "heading": "Be genuine servants of God",
        "scripture": "Matthew 25:14–30; Matthew 7:21",
        "explanation": "The preacher distinguishes genuinely trusting Christ from merely professing Him.",
        "startSeconds": 3783
      },
      {
        "heading": "Be good servants of God",
        "scripture": "Matthew 25:21, 23",
        "explanation": "He calls Christians to righteousness and a life that honors the Lord.",
        "startSeconds": 3815
      },
      {
        "heading": "Be faithful servants of God",
        "scripture": "Matthew 25:21, 23",
        "explanation": "God has entrusted time, talent and resources to His servants; believers should use them faithfully in anticipation of Christ's return.",
        "startSeconds": 3850
      }
    ],
    "topics": [
      "Matthew",
      "Faithfulness",
      "Stewardship",
      "Service",
      "Eternal Rewards"
    ]
  },
  {
    "slug": "the-church-is-to-pray-for-missions-november-17-2024",
    "videoId": "B4ty6dxxQYU",
    "title": "The Church Is to Pray for Missions",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Matthew 9:35–38",
    "scriptureBook": "Matthew",
    "date": "2024-11-17",
    "sermonStart": 2241,
    "description": "Dr. Jackson draws from Jesus' ministry and compassion for the multitude to explain how churches can pray for missions. He emphasizes concern for the lost, heartfelt compassion and a willingness to pray for and become fellow laborers in the harvest.",
    "points": [
      {
        "heading": "Pray for more concern",
        "scripture": "Matthew 9:35",
        "explanation": "Christ went through cities and villages teaching and ministering. Believers should develop an active concern for the people around them.",
        "startSeconds": 3199
      },
      {
        "heading": "Pray for more compassion",
        "scripture": "Matthew 9:36",
        "explanation": "Jesus saw the multitude as sheep without a shepherd. The church should seek that same compassion for people who need the gospel.",
        "startSeconds": 3557
      },
      {
        "heading": "Pray for more laborers",
        "scripture": "Matthew 9:37–38",
        "explanation": "Christ commands prayer for laborers in the harvest. Believers should also be willing to serve where God directs them.",
        "startSeconds": 4394
      }
    ],
    "topics": [
      "Missions",
      "Prayer",
      "Matthew",
      "Evangelism",
      "Compassion"
    ]
  },
  {
    "slug": "gods-word-teaches-us-to-live-righteously-november-13-2024",
    "videoId": "piCPAwIrZFI",
    "title": "God's Word Teaches Us to Live Righteously",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 3:1–7",
    "scriptureBook": "Daniel",
    "date": "2024-11-13",
    "sermonStart": 1706,
    "description": "From Nebuchadnezzar's golden image and the command to worship it, Dr. Jackson draws three lessons about biblical righteousness: maintaining faithfulness to God, allowing nothing to come between the believer and the Lord, and standing for what is right.",
    "points": [
      {
        "heading": "Do not yoke together with false religions",
        "scripture": "Daniel 3:1; 2 Corinthians 6:14",
        "explanation": "Daniel's setting reminds believers to be faithful to God rather than joining in worship contrary to Scripture.",
        "startSeconds": 2029
      },
      {
        "heading": "Do not let anything come between God and us",
        "scripture": "Daniel 3:2–3",
        "explanation": "The summoned officials illustrate pressure to give allegiance to something other than God. Christians should keep Him first.",
        "startSeconds": 2648
      },
      {
        "heading": "Stand for righteousness",
        "scripture": "Daniel 3:4–7",
        "explanation": "The demand to worship the image illustrates the need to remain faithful to God's Word even under pressure.",
        "startSeconds": 3031
      }
    ],
    "topics": [
      "Daniel",
      "Righteousness",
      "Worship",
      "Faithfulness"
    ]
  },
  {
    "slug": "there-is-only-one-true-god-november-6-2024",
    "videoId": "pmQPZ7IkvdE",
    "title": "There Is Only One True God",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 2:46–49",
    "scriptureBook": "Daniel",
    "date": "2024-11-06",
    "sermonStart": 1575,
    "description": "After Daniel reveals the king's dream, Nebuchadnezzar acknowledges God's greatness. Dr. Jackson explains four truths about the one true God: He alone deserves worship, knows our hearts, works things together for good and is in control.",
    "points": [
      {
        "heading": "He is the only one who deserves our worship",
        "scripture": "Daniel 2:46–47",
        "explanation": "God alone is worthy of the worship and reverence that belong to Him.",
        "startSeconds": 1876
      },
      {
        "heading": "He knows the secrets of our hearts",
        "scripture": "Daniel 2:47",
        "explanation": "The God who disclosed the king's dream knows the inner thoughts and circumstances of His people.",
        "startSeconds": 2320
      },
      {
        "heading": "He works all things together for good",
        "scripture": "Daniel 2:48; Romans 8:28",
        "explanation": "Daniel's promotion points to God's ability to work through circumstances that believers may not understand.",
        "startSeconds": 2610
      },
      {
        "heading": "He is in control of all things",
        "scripture": "Daniel 2:49",
        "explanation": "The Lord remains sovereign over the affairs of people and nations, encouraging trust in His providence.",
        "startSeconds": 2925
      }
    ],
    "topics": [
      "Daniel",
      "God's Sovereignty",
      "Worship",
      "Faith"
    ]
  },
  {
    "slug": "what-in-the-world-is-going-on-with-missions-november-3-2024",
    "videoId": "4ZzyfI_41b4",
    "title": "What in the World Is Going on With Missions?",
    "speaker": "George Zarris",
    "speakerRole": "Missionary, Christian Radio International",
    "scripture": "Matthew 28:19–20; Acts 1:8",
    "scriptureBook": "Matthew",
    "date": "2024-11-03",
    "sermonStart": 2856,
    "description": "Missionary George Zarris challenges assumptions about the reach of the gospel and describes the importance of Christian missions. Drawing from the Great Commission and his radio ministry experience, he encourages believers to regard missions as foundational, compounding and eternal.",
    "points": [
      {
        "heading": "Missions is foundational to the Christian life",
        "scripture": "Matthew 28:19–20; Romans 10:11–17",
        "explanation": "A believer's mission grows out of Christ's commission to communicate the gospel to others.",
        "startSeconds": 3565
      },
      {
        "heading": "Missions is compounding",
        "scripture": "Acts 1:8",
        "explanation": "Gospel ministry reaches beyond one person as believers share Christ with others; missions multiplies through discipleship and faithful service.",
        "startSeconds": 4048
      },
      {
        "heading": "Missions is eternal",
        "scripture": "Matthew 28:19–20",
        "explanation": "The preacher emphasizes the lasting spiritual significance of evangelism and encourages believers to participate in it.",
        "startSeconds": 4999
      }
    ],
    "topics": [
      "Missions",
      "Great Commission",
      "Evangelism",
      "Discipleship"
    ]
  },
  {
    "slug": "keep-your-focus-on-the-lord-october-30-2024",
    "videoId": "0BEQkXDGYpc",
    "title": "Keep Your Focus on the Lord",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 2:31–45",
    "scriptureBook": "Daniel",
    "date": "2024-10-30",
    "sermonStart": 1491,
    "description": "Dr. Jackson studies Nebuchadnezzar's dream of the great image and its interpretation in Daniel 2. Rather than allowing uncertainty to dominate their thoughts, Christians can keep their focus on the Lord, the rock of salvation and the One who will return.",
    "points": [
      {
        "heading": "He has not given us a spirit of fear",
        "scripture": "Daniel 2:31–33; 2 Timothy 1:7",
        "explanation": "The king's fear contrasts with the confidence believers can find in God's power, love and presence.",
        "startSeconds": 2052
      },
      {
        "heading": "He is the rock of our salvation",
        "scripture": "Daniel 2:34–35; Ephesians 2:20",
        "explanation": "The stone in the dream directs attention to Christ as the believer's sure foundation and hope.",
        "startSeconds": 2497
      },
      {
        "heading": "He is coming back again",
        "scripture": "Daniel 2:36–45",
        "explanation": "The dream's interpretation reminds believers of God's ultimate kingdom and calls them to stay focused on Christ's return.",
        "startSeconds": 3087
      }
    ],
    "topics": [
      "Daniel",
      "Prophecy",
      "Hope",
      "Jesus Christ",
      "Faith"
    ]
  },
  {
    "slug": "the-church-is-to-support-missions-october-27-2024",
    "videoId": "cTezapdWHUw",
    "title": "The Church Is to Support Missions",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Philippians 4:10–19",
    "scriptureBook": "Philippians",
    "date": "2024-10-27",
    "sermonStart": 2217,
    "description": "Dr. Jackson studies Paul's gratitude to the church at Philippi for supporting his ministry. He identifies three promises that encourage churches to participate in missions, give faithfully and trust the Lord's provision.",
    "points": [
      {
        "heading": "The supporting church is a partaker in the missionaries' ministry",
        "scripture": "Philippians 4:14–16",
        "explanation": "The Philippian church shared in Paul's ministry by supporting him. Likewise, churches can partner with gospel workers.",
        "startSeconds": 3017
      },
      {
        "heading": "The supporting church receives fruit to its account",
        "scripture": "Philippians 4:17–18",
        "explanation": "Paul valued the fruit associated with the church's generosity, not merely the gifts themselves.",
        "startSeconds": 3771
      },
      {
        "heading": "The supporting church will have its needs met",
        "scripture": "Philippians 4:19",
        "explanation": "Paul's promise of God's provision is presented in the context of a church that gave to ministry. The preacher encourages faith rather than a formula for wealth.",
        "startSeconds": 4093
      }
    ],
    "topics": [
      "Missions",
      "Giving",
      "Philippians",
      "Faith",
      "Christian Service"
    ]
  },
  {
    "slug": "god-is-real-october-23-2024",
    "videoId": "QobB3J_2EHU",
    "title": "God Is Real",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 2:24–30",
    "scriptureBook": "Daniel",
    "date": "2024-10-23",
    "sermonStart": 2011,
    "description": "Daniel's approach to the king reveals confidence in the living God. Dr. Jackson emphasizes God's power to make believers witnesses, His heavenly authority and His knowledge of every heart.",
    "points": [
      {
        "heading": "He will give us power to witness for Him",
        "scripture": "Daniel 2:24–25",
        "explanation": "Daniel's boldness before the king's representatives illustrates confidence in God's power to enable faithful witness.",
        "startSeconds": 2346
      },
      {
        "heading": "He is in heaven",
        "scripture": "Daniel 2:26–28",
        "explanation": "Daniel credits the God of heaven, rather than human wisdom, for revealing the secret of the king's dream.",
        "startSeconds": 2879
      },
      {
        "heading": "He knows the secrets of our hearts",
        "scripture": "Daniel 2:29–30; 1 John 3:20",
        "explanation": "God knows the thoughts and burdens of every heart; believers can bring their needs to Him honestly.",
        "startSeconds": 3340
      }
    ],
    "topics": [
      "Daniel",
      "God",
      "Evangelism",
      "Prayer",
      "Faith"
    ]
  },
  {
    "slug": "the-goodness-of-god-in-the-book-of-job-october-20-2024",
    "videoId": "GFb9vDf51KM",
    "title": "The Goodness of God in the Book of Job",
    "speaker": "Aaron Simonsen",
    "speakerRole": "Missionary to Kenya",
    "scripture": "Job 1–3; 38; 42",
    "scriptureBook": "Job",
    "date": "2024-10-20",
    "sermonStart": 3429,
    "description": "In this missions conference message, missionary Aaron Simonsen considers the character of God, the intentions of Satan and Job's response to suffering. He invites believers to trust God's goodness even when life is difficult, looking at His affirmation, protection, correction and restoration.",
    "points": [
      {
        "heading": "God is the affirming One",
        "scripture": "Job 1:1–8",
        "explanation": "God recognized Job's character; believers can take encouragement from God's care and the assurance offered in Scripture.",
        "startSeconds": 3586
      },
      {
        "heading": "God is protective",
        "scripture": "Job 1:6–12",
        "explanation": "God placed limits on what the adversary could do. The preacher emphasizes God's goodness and protection even in difficulty.",
        "startSeconds": 3822
      },
      {
        "heading": "Recognize the intentions of the adversary",
        "scripture": "Job 1:9–11; Revelation 12:10",
        "explanation": "The sermon identifies Satan's attempts to accuse, oppose and cause believers to question God's goodness.",
        "startSeconds": 4179
      },
      {
        "heading": "Job's response in suffering",
        "scripture": "Job 2:9–10; 13:15; 23:10",
        "explanation": "Job experienced uncertainty and grief alongside faith. His experience encourages believers to keep trusting the Lord.",
        "startSeconds": 4447
      },
      {
        "heading": "God corrects",
        "scripture": "Job 38:1–3",
        "explanation": "God's answer to Job brings a renewal of his perspective and demonstrates the value of God's correction.",
        "startSeconds": 4903
      },
      {
        "heading": "God restores",
        "scripture": "Job 42:1–10",
        "explanation": "Job's renewed trust and God's restoration direct attention to the character of God rather than a guarantee of a particular earthly reward.",
        "startSeconds": 5019
      }
    ],
    "topics": [
      "Job",
      "Faith",
      "Trials",
      "God's Goodness",
      "Missions"
    ]
  },
  {
    "slug": "faith-promise-missions-the-widow-of-zarephath-october-16-2024",
    "videoId": "HrRJ_Yz-ZNk",
    "title": "Faith Promise Missions: The Widow of Zarephath",
    "speaker": "Dr. Arthur Lockard",
    "speakerRole": "BEAMS Executive Director",
    "scripture": "1 Kings 17:8–16; Acts 1:8",
    "scriptureBook": "1 Kings",
    "date": "2024-10-16",
    "sermonStart": 1637,
    "description": "Dr. Arthur Lockard, BEAMS executive director, discusses the power, people and financial stewardship involved in fulfilling the Great Commission. He then draws lessons from Elijah and the widow of Zarephath about trusting God's promises and acting in faith.",
    "points": [
      {
        "heading": "Three essentials of the Great Commission",
        "scripture": "Acts 1:8; Isaiah 6:8",
        "explanation": "Gospel ministry relies on God's power, willing laborers and financial support from churches.",
        "startSeconds": 1637
      },
      {
        "heading": "She had a promise from God",
        "scripture": "1 Kings 17:8–14",
        "explanation": "The widow receives God's promise through Elijah, calling her to trust Him in the midst of hardship.",
        "startSeconds": 2205
      },
      {
        "heading": "She acted on the promise",
        "scripture": "1 Kings 17:15",
        "explanation": "She responded in faith, demonstrating trust through her actions.",
        "startSeconds": 2383
      },
      {
        "heading": "She received the promise",
        "scripture": "1 Kings 17:16",
        "explanation": "God provided in accordance with His word. The preacher calls believers to faith and willing participation in missions.",
        "startSeconds": 2476
      }
    ],
    "topics": [
      "Missions",
      "Giving",
      "Faith",
      "1 Kings",
      "Great Commission"
    ]
  },
  {
    "slug": "gods-plan-for-world-evangelism-october-6-2024",
    "videoId": "3N7SnI197jQ",
    "title": "God's Plan for World Evangelism",
    "speaker": "Dave Smith",
    "speakerRole": "Guest Evangelist",
    "scripture": "2 Corinthians 8:1–9; 9:7",
    "scriptureBook": "2 Corinthians",
    "date": "2024-10-06",
    "sermonStart": 3300,
    "description": "Guest evangelist Dave Smith preaches from Paul's teaching on the churches of Macedonia and their giving. He explains faith promise missions as an expression of grace, willing personal commitment and devotion to Christ.",
    "points": [
      {
        "heading": "Grace giving for the gospel",
        "scripture": "2 Corinthians 8:1–7",
        "explanation": "The Macedonians gave even amid trials, demonstrating grace and willing participation in gospel work.",
        "startSeconds": 3726
      },
      {
        "heading": "A personal decision",
        "scripture": "2 Corinthians 8:8",
        "explanation": "The commitment to missions giving should spring from sincere love rather than coercion.",
        "startSeconds": 4111
      },
      {
        "heading": "A personal determination",
        "scripture": "2 Corinthians 9:7",
        "explanation": "Each believer should thoughtfully and cheerfully determine what to give.",
        "startSeconds": 4461
      },
      {
        "heading": "A decision of devotion",
        "scripture": "2 Corinthians 8:9",
        "explanation": "Christ's grace and sacrifice provide the motivation for generosity and personal service.",
        "startSeconds": 5119
      }
    ],
    "topics": [
      "Missions",
      "Giving",
      "2 Corinthians",
      "Grace",
      "Evangelism"
    ]
  },
  {
    "slug": "god-answers-the-prayers-of-those-who-seek-him-october-2-2024",
    "videoId": "lcvBPiy1SMM",
    "title": "God Answers the Prayers of Those Who Seek Him",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 2:11–23",
    "scriptureBook": "Daniel",
    "date": "2024-10-02",
    "sermonStart": 1728,
    "description": "Dr. Gary Jackson uses Daniel's response to the king's threat to teach that believers should seek the Lord, maintain integrity and take prayer seriously. Daniel's prayer with his companions and his thanksgiving after God answered provide practical lessons for the Christian life.",
    "points": [
      {
        "heading": "God answers the prayers of those who seek Him",
        "scripture": "Daniel 2:11–13",
        "explanation": "When human wisdom fails, the believer is to turn to the Lord rather than depend solely on human resources.",
        "startSeconds": 2297
      },
      {
        "heading": "God answers the prayers of those who have integrity",
        "scripture": "Daniel 2:14–16",
        "explanation": "Daniel answered with counsel and wisdom and requested time; his character and confidence in the Lord shaped his response.",
        "startSeconds": 2732
      },
      {
        "heading": "God answers the prayers of those who do not take prayer lightly",
        "scripture": "Daniel 2:17–23",
        "explanation": "Daniel and his companions prayed earnestly for mercy. After God revealed the secret, Daniel blessed and thanked Him for His wisdom and power.",
        "startSeconds": 3284
      }
    ],
    "topics": [
      "Prayer",
      "Daniel",
      "Faith",
      "Integrity",
      "Thanksgiving"
    ]
  },
  {
    "slug": "the-epistles-part-1-september-29-2024",
    "videoId": "ATvqD-LLNYI",
    "title": "The Epistles (Part 1)",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Philippians 3:10",
    "scriptureBook": "Philippians",
    "date": "2024-09-29",
    "sermonStart": 1259,
    "description": "In the Stepping Through the Scriptures series, Dr. Gary Jackson surveys the epistles that explain salvation and the doctrine of Christ. He highlights the central gospel message, the believer's growth and the preeminence, reconciliation, church and exaltation of Jesus Christ.",
    "points": [
      {
        "heading": "The epistles dealing with salvation",
        "scripture": "Romans 6:23; Galatians 2:16; 1 Corinthians 3:1; 2 Corinthians 5:17",
        "explanation": "Romans explains salvation, Galatians teaches justification by faith rather than works, and the Corinthian letters address new life and spiritual growth.",
        "startSeconds": 1570
      },
      {
        "heading": "The epistles dealing with the doctrine of Christ",
        "scripture": "Colossians 1:15–19; Philemon 10, 18; Ephesians 3:21; Philippians 2:8–10",
        "explanation": "Colossians emphasizes Christ's preeminence, Philemon illustrates reconciliation, Ephesians describes the church as His body, and Philippians presents His humility and exaltation.",
        "startSeconds": 2409
      }
    ],
    "topics": [
      "Stepping Through the Scriptures",
      "Salvation",
      "Jesus Christ",
      "Epistles",
      "Bible Study"
    ]
  },
  {
    "slug": "god-is-for-us-september-29-2024",
    "videoId": "TDqJ2U65ny4",
    "title": "God Is for Us",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Romans 8:31–33",
    "scriptureBook": "Romans",
    "date": "2024-09-29",
    "sermonStart": 2471,
    "description": "Preaching in the Rubies from Romans series, Dr. Gary Jackson reminds believers that God is for them. He draws three assurances from Paul's questions: God gave His Son to save us, supplies what we need and justifies those who trust Christ.",
    "points": [
      {
        "heading": "God is our Savior",
        "scripture": "Romans 8:32",
        "explanation": "God did not spare His own Son but delivered Him up for us, demonstrating His saving love.",
        "startSeconds": 3019
      },
      {
        "heading": "God is our Provider",
        "scripture": "Romans 8:32",
        "explanation": "Having given His Son, God can be trusted to provide according to His wisdom and will.",
        "startSeconds": 3484
      },
      {
        "heading": "God is our Justifier",
        "scripture": "Romans 8:33",
        "explanation": "The believer's standing rests on God's act of justification, not the accusations of others.",
        "startSeconds": 4195
      }
    ],
    "topics": [
      "Romans",
      "Assurance",
      "Salvation",
      "Provision",
      "Justification"
    ]
  },
  {
    "slug": "the-gospel-september-22-2024",
    "videoId": "0OcZGdRgr8I",
    "title": "The Gospel",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Matthew 28:18–20",
    "scriptureBook": "Matthew",
    "date": "2024-09-22",
    "sermonStart": 1417,
    "description": "Continuing Stepping Through the Scriptures, Dr. Gary Jackson introduces Matthew, Mark, Luke and John as complementary accounts of the life of Christ. He explains their distinctive emphases and the shared call to take the gospel to the world.",
    "points": [
      {
        "heading": "Matthew portrays Jesus as the King of the Jews",
        "scripture": "Matthew 1:1–17; 28:18–20",
        "explanation": "Matthew's presentation stresses Christ's royal lineage and His authority in the Great Commission.",
        "startSeconds": 1792
      },
      {
        "heading": "Mark portrays Jesus as the Servant of the Lord",
        "scripture": "Mark 16:15",
        "explanation": "Mark emphasizes the Lord's service and the command to preach the gospel to every creature.",
        "startSeconds": 2456
      },
      {
        "heading": "Luke portrays Jesus as the Son of Man",
        "scripture": "Luke 3:23–38",
        "explanation": "Luke presents Christ's humanity, tracing His lineage to Adam.",
        "startSeconds": 2931
      },
      {
        "heading": "John portrays Jesus as the Son of God",
        "scripture": "John 20:30–31",
        "explanation": "John records signs of Christ so readers may believe in Him and receive life through His name.",
        "startSeconds": 3305
      }
    ],
    "topics": [
      "Stepping Through the Scriptures",
      "Gospels",
      "Jesus Christ",
      "Great Commission",
      "Evangelism"
    ]
  },
  {
    "slug": "we-have-the-perfect-word-of-god-to-guide-us-september-18-2024",
    "videoId": "DMHnnFInIpE",
    "title": "We Have the Perfect Word of God to Guide Us",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 2:1–10",
    "scriptureBook": "Daniel",
    "date": "2024-09-18",
    "sermonStart": 1814,
    "description": "Drawing from Nebuchadnezzar's troubling dream and his appeals to the wise men of Babylon, Dr. Gary Jackson urges believers to rely on the revealed Word of God rather than seek guidance through dreams, occult practices or human interpreters.",
    "points": [
      {
        "heading": "We do not need dreams because we have God's Word",
        "scripture": "Daniel 2:1",
        "explanation": "Believers have God's revealed Word and need not depend on dreams or purported extra-biblical revelation for spiritual guidance.",
        "startSeconds": 2137
      },
      {
        "heading": "We do not need sorcerers",
        "scripture": "Daniel 2:2",
        "explanation": "Nebuchadnezzar called on magicians and sorcerers; Christians should look to God and His Word rather than occult practices.",
        "startSeconds": 2980
      },
      {
        "heading": "We do not need interpreters",
        "scripture": "Daniel 2:3–10",
        "explanation": "Babylon's wise men were unable to meet the king's demand. The preacher encourages hearers to find their direction in Scripture.",
        "startSeconds": 3843
      }
    ],
    "topics": [
      "Daniel",
      "Word of God",
      "Bible Study",
      "Discernment",
      "Christian Living"
    ]
  },
  {
    "slug": "god-blesses-faithfulness-september-11-2024",
    "videoId": "LceRyNPzdho",
    "title": "God Blesses Faithfulness",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 1:17–21",
    "scriptureBook": "Daniel",
    "date": "2024-09-11",
    "sermonStart": 1364,
    "description": "Dr. Gary Jackson examines how Daniel remained faithful to the Lord while living in captivity. The message encourages believers to obey God, entrust their lives to His will and continue serving Him over the years.",
    "points": [
      {
        "heading": "Daniel faithfully obeyed the Lord",
        "scripture": "Daniel 1:17",
        "explanation": "Daniel and his friends obeyed God rather than compromise, and God gave them knowledge and understanding.",
        "startSeconds": 1635
      },
      {
        "heading": "Daniel faithfully did God's will",
        "scripture": "Daniel 1:18–20",
        "explanation": "The young men entrusted themselves to God's care, and they were found wise when brought before the king.",
        "startSeconds": 2255
      },
      {
        "heading": "Daniel faithfully continued",
        "scripture": "Daniel 1:21",
        "explanation": "Daniel persevered through the years of captivity; believers are encouraged not to give up on faithful service.",
        "startSeconds": 2839
      }
    ],
    "topics": [
      "Daniel",
      "Faithfulness",
      "Obedience",
      "God's Will",
      "Perseverance"
    ]
  },
  {
    "slug": "the-most-glorious-promise-in-scripture-all-things-work-together-for-good-september-8-2024",
    "videoId": "z8BZkVMgkSA",
    "title": "The Most Glorious Promise in Scripture: All Things Work Together for Good",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Romans 8:28",
    "scriptureBook": "Romans",
    "date": "2024-09-08",
    "sermonStart": 1874,
    "description": "Dr. Gary Jackson explores Romans 8:28 through four aspects of God's promise. He encourages Christians to trust the certainty of God's Word and His purpose in the midst of circumstances they cannot understand, rather than assume that every experience is pleasant.",
    "points": [
      {
        "heading": "The certainty of the promise",
        "scripture": "Romans 8:28",
        "explanation": "Paul's words 'and we know' express the assurance believers can find in God's promise.",
        "startSeconds": 2311
      },
      {
        "heading": "The extent of the promise",
        "scripture": "Romans 8:28",
        "explanation": "God works all things together for good, including circumstances believers would not have chosen or understood.",
        "startSeconds": 2675
      },
      {
        "heading": "The recipients of the promise",
        "scripture": "Romans 8:28",
        "explanation": "Paul addresses those who love God and are called according to His purpose; this is a promise to believers.",
        "startSeconds": 3604
      },
      {
        "heading": "The source of the promise",
        "scripture": "Romans 8:28",
        "explanation": "God is the One working through life's circumstances for His own purpose.",
        "startSeconds": 3950
      }
    ],
    "topics": [
      "Romans",
      "Promises of God",
      "Faith",
      "Assurance",
      "God's Will"
    ]
  },
  {
    "slug": "good-character-will-bring-gods-blessing-september-4-2024",
    "videoId": "aa5BUiFLWyI",
    "title": "Good Character Will Bring God's Blessing",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 1:8–16",
    "scriptureBook": "Daniel",
    "date": "2024-09-04",
    "sermonStart": 1764,
    "description": "Dr. Gary Jackson draws four lessons about Christian character from Daniel's resolve not to defile himself with the king's provisions. He encourages believers to cultivate integrity, determination and trust in the Lord.",
    "points": [
      {
        "heading": "Daniel's good character caused him not to be defiled",
        "scripture": "Daniel 1:8",
        "explanation": "Daniel purposed in his heart to obey the Lord even when it meant refusing the king's provisions.",
        "startSeconds": 2026
      },
      {
        "heading": "Daniel's good character caused him to find favor with others",
        "scripture": "Daniel 1:9–10",
        "explanation": "God brought Daniel into favor with the prince of the eunuchs; Daniel's conduct displayed integrity.",
        "startSeconds": 2524
      },
      {
        "heading": "Daniel's good character caused God to honor him",
        "scripture": "Daniel 1:11–13",
        "explanation": "Daniel proposed a ten-day test rather than compromising his convictions.",
        "startSeconds": 2837
      },
      {
        "heading": "Daniel's good character caused God to perform a miracle",
        "scripture": "Daniel 1:14–16",
        "explanation": "At the end of the test Daniel and his companions appeared healthier, demonstrating God's provision in this account.",
        "startSeconds": 3224
      }
    ],
    "topics": [
      "Daniel",
      "Character",
      "Integrity",
      "Faith",
      "Obedience"
    ]
  },
  {
    "slug": "the-groans-will-be-turned-to-glory-september-1-2024",
    "videoId": "cxx2kROrQbc",
    "title": "The Groans Will Be Turned to Glory",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Romans 8:18–27",
    "scriptureBook": "Romans",
    "date": "2024-09-01",
    "sermonStart": 2174,
    "description": "Dr. Gary Jackson explains how present suffering points believers toward the glory to come. Creation waits for deliverance, Christians await the redemption of their bodies, and the Holy Spirit intercedes when believers do not know how to pray.",
    "points": [
      {
        "heading": "The creation groans",
        "scripture": "Romans 8:18–22",
        "explanation": "Creation is subject to corruption but awaits the freedom promised by God.",
        "startSeconds": 2828
      },
      {
        "heading": "The believer groans",
        "scripture": "Romans 8:23–25",
        "explanation": "Believers have the firstfruits of the Spirit and wait patiently for bodily redemption in hope.",
        "startSeconds": 3495
      },
      {
        "heading": "The Holy Spirit groans",
        "scripture": "Romans 8:26–27",
        "explanation": "The Spirit helps believers in their weakness and intercedes according to God's will.",
        "startSeconds": 4060
      }
    ],
    "topics": [
      "Romans",
      "Suffering",
      "Hope",
      "Holy Spirit",
      "Prayer"
    ]
  },
  {
    "slug": "god-is-in-control-august-28-2024",
    "videoId": "ZC4WmucZZJU",
    "title": "God Is in Control",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Daniel 1:1–7",
    "scriptureBook": "Daniel",
    "date": "2024-08-28",
    "sermonStart": 1142,
    "description": "Dr. Gary Jackson introduces Daniel's historical setting and shows how God's sovereignty remains evident in the Babylonian invasions and the training of the captives. He encourages Christians to trust the Lord and maintain their character even when world events are difficult to understand.",
    "points": [
      {
        "heading": "The Babylonians invaded Jerusalem",
        "scripture": "Daniel 1:1",
        "explanation": "God permitted the siege even as He remained sovereign over the events.",
        "startSeconds": 2094
      },
      {
        "heading": "The Babylonians invaded again",
        "scripture": "Daniel 1:2",
        "explanation": "The Lord remained in control through subsequent invasions and the removal of the temple vessels.",
        "startSeconds": 2577
      },
      {
        "heading": "The Babylonians had a program for captives",
        "scripture": "Daniel 1:3–7",
        "explanation": "Daniel and his companions were selected and trained in Babylon, but God's purpose was not thwarted by the captors' program.",
        "startSeconds": 3130
      }
    ],
    "topics": [
      "Daniel",
      "Sovereignty of God",
      "Faith",
      "Character"
    ]
  },
  {
    "slug": "the-captivity-august-25-2024",
    "videoId": "0NKy7Ov4Bmg",
    "title": "The Captivity",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Jeremiah 1; Ezekiel 1; Daniel 1",
    "scriptureBook": "Jeremiah",
    "date": "2024-08-25",
    "sermonStart": 1442,
    "description": "In this Stepping Through the Scriptures lesson, Dr. Gary Jackson traces the captivity of Israel and Judah, considers Jewish life in exile, and explains God's providence through the prophets. He encourages believers to trust God, learn contentment, and faithfully share His Word.",
    "points": [
      {
        "heading": "The historical background of the captivity",
        "scripture": "2 Kings 17; Jeremiah 1; Daniel 1",
        "explanation": "The northern and southern kingdoms experienced captivity following disobedience to God.",
        "startSeconds": 2012
      },
      {
        "heading": "Jewish life during the captivity",
        "scripture": "Jeremiah 29",
        "explanation": "The exiles were urged to live faithfully where God had placed them, learning contentment as they waited.",
        "startSeconds": 3123
      },
      {
        "heading": "God's providence during the captivity",
        "scripture": "Ezekiel 3:17–18; Daniel 2; Daniel 7; Daniel 9",
        "explanation": "God continued to reveal His purposes through Ezekiel and Daniel, including warnings and prophetic visions.",
        "startSeconds": 3740
      }
    ],
    "topics": [
      "Old Testament",
      "Israel",
      "Captivity",
      "Providence",
      "Contentment"
    ]
  },
  {
    "slug": "its-not-enough-to-have-the-spirit-the-spirit-must-have-us-august-25-2024",
    "videoId": "JCpTL860Ojc",
    "title": "It's Not Enough to Have the Spirit; the Spirit Must Have Us",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Romans 8:12–17",
    "scriptureBook": "Romans",
    "date": "2024-08-25",
    "sermonStart": 1738,
    "description": "Dr. Gary Jackson teaches that every Christian is indwelt by the Holy Spirit, but believers must yield their lives to His control. From Romans 8 he explains the Spirit's work in life, putting sinful deeds to death, adoption into God's family, and guidance.",
    "points": [
      {
        "heading": "The Holy Spirit is the Spirit of life",
        "scripture": "Romans 8:12–13",
        "explanation": "Believers owe no allegiance to the flesh; the Spirit empowers them to live for God.",
        "startSeconds": 2173
      },
      {
        "heading": "The Holy Spirit is the Spirit of death",
        "scripture": "Romans 8:13",
        "explanation": "Through the Spirit, Christians are to put to death the deeds of the body rather than live after the flesh.",
        "startSeconds": 2655
      },
      {
        "heading": "The Holy Spirit is the Spirit of adoption",
        "scripture": "Romans 8:14–17",
        "explanation": "Believers receive the Spirit of adoption and can call God their Father.",
        "startSeconds": 3012
      },
      {
        "heading": "The Holy Spirit is the Spirit of guidance",
        "scripture": "Romans 8:14",
        "explanation": "God's children should follow the Spirit's leadership in daily life and service.",
        "startSeconds": 3698
      }
    ],
    "topics": [
      "Romans",
      "Holy Spirit",
      "Christian Life",
      "Adoption",
      "Guidance"
    ]
  },
  {
    "slug": "the-last-messages-of-the-bible-part-v-the-encouragement-august-21-2024",
    "videoId": "0XgePTMJ2Ao",
    "title": "The Last Messages of the Bible (Part V): The Encouragement",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Revelation 22:17–21",
    "scriptureBook": "Revelation",
    "date": "2024-08-21",
    "sermonStart": 1705,
    "description": "Dr. Gary Jackson concludes a study of Revelation's final messages with three encouragements: Christ is coming, God's Word is true, and His grace will keep believers. He urges Christians to share the invitation to receive Christ and to hold firmly to Scripture.",
    "points": [
      {
        "heading": "God's Son is coming",
        "scripture": "Revelation 22:17, 20",
        "explanation": "The final invitation calls believers to look for Christ and invite others to receive the water of life.",
        "startSeconds": 1910
      },
      {
        "heading": "God's Word is truth",
        "scripture": "Revelation 22:18–19",
        "explanation": "Christ's testimony is trustworthy; God's Word is not to be altered or dismissed.",
        "startSeconds": 2628
      },
      {
        "heading": "God's grace will keep you",
        "scripture": "Revelation 22:21",
        "explanation": "The Bible's closing words remind believers that salvation and preservation depend on God's grace.",
        "startSeconds": 3131
      }
    ],
    "topics": [
      "Revelation",
      "Return of Christ",
      "Scripture",
      "Grace",
      "Encouragement"
    ]
  },
  {
    "slug": "if-christ-be-in-you-the-holy-spirit-is-at-work-in-you-august-18-2024",
    "videoId": "yf64nj1bSN0",
    "title": "If Christ Be in You, the Holy Spirit Is at Work in You",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Romans 8:9–11",
    "scriptureBook": "Romans",
    "date": "2024-08-18",
    "sermonStart": 2598,
    "description": "Dr. Gary Jackson explains how the Holy Spirit works in every Christian. From Romans 8 he teaches the Spirit's indwelling presence, the gift of eternal life, and the promise of resurrection for those in Christ.",
    "points": [
      {
        "heading": "The Holy Spirit dwells in you",
        "scripture": "Romans 8:9",
        "explanation": "The indwelling Spirit identifies those who belong to Christ; His presence begins at salvation.",
        "startSeconds": 3065
      },
      {
        "heading": "The Holy Spirit gives eternal life to you",
        "scripture": "Romans 8:10",
        "explanation": "Although the body is subject to death because of sin, spiritual life and righteousness are found in Christ.",
        "startSeconds": 3450
      },
      {
        "heading": "The Holy Spirit will raise you",
        "scripture": "Romans 8:11",
        "explanation": "The same Spirit who raised Jesus from the dead will raise believers and bring life to their mortal bodies.",
        "startSeconds": 4669
      }
    ],
    "topics": [
      "Romans",
      "Holy Spirit",
      "Eternal Life",
      "Resurrection",
      "Assurance"
    ]
  },
  {
    "slug": "the-last-messages-of-the-bible-part-iv-the-promises-august-14-2024",
    "videoId": "oOBp_G1ZQ_o",
    "title": "The Last Messages of the Bible (Part IV): The Promises",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Revelation 22:14–16",
    "scriptureBook": "Revelation",
    "date": "2024-08-14",
    "sermonStart": 1878,
    "description": "In the fourth message on Revelation's closing words, Dr. Gary Jackson explains God's promises of blessing, judgment, and the authenticity of His Word. He emphasizes the certainty of Christ's testimony and the importance of being ready for His return.",
    "points": [
      {
        "heading": "The promise of blessing",
        "scripture": "Revelation 22:14",
        "explanation": "The right to the tree of life and entrance into the New Jerusalem are blessings promised to believers; obey God's Word.",
        "startSeconds": 2067
      },
      {
        "heading": "The promise of judgment",
        "scripture": "Revelation 22:15",
        "explanation": "Those without Christ face judgment, making the need to respond to His message urgent.",
        "startSeconds": 2715
      },
      {
        "heading": "The promise of authenticity",
        "scripture": "Revelation 22:16",
        "explanation": "Jesus attests the truth of Revelation and declares Himself the Root and Offspring of David and the bright Morning Star.",
        "startSeconds": 3226
      }
    ],
    "topics": [
      "Revelation",
      "Promises",
      "Judgment",
      "Scripture",
      "Return of Christ"
    ]
  },
  {
    "slug": "the-kingdom-united-august-11-2024",
    "videoId": "9lMyuILLTNI",
    "title": "The Kingdom United",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "1 Samuel 9:1–2; 13:14; 2 Samuel 5; 1 Kings 1; 11",
    "scriptureBook": "1 Samuel",
    "date": "2024-08-11",
    "sermonStart": 1166,
    "description": "Dr. Gary Jackson surveys Israel's united kingdom in the Stepping Through the Scriptures series. The lives of Saul, David and Solomon reveal how even gifted leaders can fail when they yield to temptation, and how sin can affect families and an entire nation.",
    "points": [
      {
        "heading": "Saul: the rejected king",
        "scripture": "1 Samuel 9:1–2; 15:22",
        "explanation": "Israel chose a king, but Saul's disobedience cost him the Lord's approval of his kingship.",
        "startSeconds": 1593
      },
      {
        "heading": "David: the valiant king",
        "scripture": "1 Samuel 13:14; 2 Samuel 5; 11",
        "explanation": "Though David was a man after God's heart and a courageous leader, his personal sin brought consequences to his family and nation.",
        "startSeconds": 2224
      },
      {
        "heading": "Solomon: the wise king",
        "scripture": "1 Kings 1; 3; 11",
        "explanation": "Solomon received wisdom and great prosperity, but his heart turned away when he did not guard his relationship with God.",
        "startSeconds": 2971
      }
    ],
    "topics": [
      "Old Testament Survey",
      "Israel",
      "Saul",
      "David",
      "Solomon",
      "Temptation"
    ]
  },
  {
    "slug": "the-holy-spirit-will-give-you-a-spiritual-mind-august-11-2024",
    "videoId": "DMsq5yIqw8A",
    "title": "The Holy Spirit Will Give You a Spiritual Mind",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Romans 8:5–8",
    "scriptureBook": "Romans",
    "date": "2024-08-11",
    "sermonStart": 2546,
    "description": "Dr. Gary Jackson contrasts a fleshly mind with the spiritual mind God gives believers. He explains that a spiritual mind focuses on spiritual things, brings peace, and pleases God, encouraging Christians to seek the Spirit's direction in how they think and live.",
    "points": [
      {
        "heading": "A spiritual mind focuses on spiritual things",
        "scripture": "Romans 8:5",
        "explanation": "Focus on spiritual character and fruit, Christ's mission, knowing God, becoming like Christ and bringing thoughts into obedience to Him.",
        "startSeconds": 2919
      },
      {
        "heading": "A spiritual mind brings peace",
        "scripture": "Romans 8:6",
        "explanation": "The Spirit's influence leads to life and peace, in contrast to a mind dominated by worldly priorities.",
        "startSeconds": 3628
      },
      {
        "heading": "A spiritual mind pleases God",
        "scripture": "Romans 8:7–8",
        "explanation": "A fleshly mind resists God, but a mind yielded to the Spirit can please Him.",
        "startSeconds": 4314
      }
    ],
    "topics": [
      "Romans",
      "Holy Spirit",
      "Spiritual Growth",
      "Peace",
      "Christian Life"
    ]
  },
  {
    "slug": "the-last-messages-of-the-bible-part-iii-the-warning-july-31-2024",
    "videoId": "Ndbm48Rd_vg",
    "title": "The Last Messages of the Bible (Part III): The Warning",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Revelation 22:12–13",
    "scriptureBook": "Revelation",
    "date": "2024-07-31",
    "sermonStart": 1508,
    "description": "In Revelation 22, Dr. Gary Jackson teaches the final warning of Scripture: Christ will return, believers will be rewarded according to their works, and God will keep His promise. Christians are urged to be prepared and faithful in their service.",
    "points": [
      {
        "heading": "Christ is coming",
        "scripture": "Revelation 22:12",
        "explanation": "Jesus Himself promises to come quickly; believers should live ready for His return.",
        "startSeconds": 1736
      },
      {
        "heading": "Believers will be rewarded when Christ returns",
        "scripture": "Revelation 22:12",
        "explanation": "Christ promises to reward according to each person's work, motivating believers to remain busy serving Him.",
        "startSeconds": 2077
      },
      {
        "heading": "God will keep His promise",
        "scripture": "Revelation 22:13",
        "explanation": "The eternal Alpha and Omega is trustworthy; His promised return is certain even though the timing is unknown.",
        "startSeconds": 2702
      }
    ],
    "topics": [
      "Revelation",
      "Return of Christ",
      "Rewards",
      "Faithfulness",
      "Promises"
    ]
  },
  {
    "slug": "the-rule-of-the-judges-july-28-2024",
    "videoId": "Pyk2yjLKij4",
    "title": "The Rule of the Judges",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Judges 21:25; 2:8, 16",
    "scriptureBook": "Judges",
    "date": "2024-07-28",
    "sermonStart": 805,
    "description": "Dr. Gary Jackson continues the Stepping Through the Scriptures survey by tracing Israel's repeated cycle of sin, judgment, repentance and deliverance under the judges. He applies the historical account to the need for godly leadership and willing submission to biblical authority.",
    "points": [
      {
        "heading": "The historical context",
        "scripture": "Judges 2:8, 16; 21:25",
        "explanation": "After Joshua's death, God raised up judges to deliver Israel repeatedly, yet the people returned to sin when leadership was absent.",
        "startSeconds": 1083
      },
      {
        "heading": "The place of leadership",
        "scripture": "Romans 13:1–7; Ephesians 5:22–29; 6:1–9; Hebrews 13:7, 17",
        "explanation": "God ordains leadership in the home, church and government; leaders should shepherd and serve rather than act as dictators.",
        "startSeconds": 3053
      },
      {
        "heading": "The place of submission",
        "scripture": "Judges 21:25; 1 Samuel 3:13",
        "explanation": "The absence of willing followers and failure to exercise godly responsibility lead to disorder, as illustrated by Eli's household.",
        "startSeconds": 3359
      }
    ],
    "topics": [
      "Judges",
      "Old Testament Survey",
      "Leadership",
      "Submission",
      "Repentance"
    ]
  },
  {
    "slug": "the-believer-has-freedom-from-sin-july-28-2024",
    "videoId": "Lnp6M5OPJfw",
    "title": "The Believer Has Freedom from Sin",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Romans 8:1–4",
    "scriptureBook": "Romans",
    "date": "2024-07-28",
    "sermonStart": 2001,
    "description": "Dr. Gary Jackson explains the freedom from sin available to every believer in Jesus Christ. Romans 8 reveals freedom from condemnation, control and continuance of sin through Christ's atoning work and the indwelling Holy Spirit.",
    "points": [
      {
        "heading": "The believer is freed from the condemnation of sin",
        "scripture": "Romans 8:1",
        "explanation": "Those who are in Christ are no longer condemned; their salvation rests on His atonement and preserving grace.",
        "startSeconds": 2289
      },
      {
        "heading": "The believer is freed from the control of sin",
        "scripture": "Romans 8:2",
        "explanation": "The law of the Spirit of life in Christ frees the believer from sin's controlling power.",
        "startSeconds": 2811
      },
      {
        "heading": "The believer is freed from the continuance of sin",
        "scripture": "Romans 8:3–4",
        "explanation": "The law reveals sin but cannot save. Christ accomplished salvation, and the Holy Spirit enables righteous living.",
        "startSeconds": 3431
      }
    ],
    "topics": [
      "Romans",
      "Sin",
      "Salvation",
      "Assurance",
      "Holy Spirit",
      "Christian Life"
    ]
  },
  {
    "slug": "the-last-messages-of-the-bible-the-sayings-part-ii-july-24-2024",
    "videoId": "XuOMnDuuZy0",
    "title": "The Last Messages of the Bible: The Sayings (Part II)",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Revelation 22:8–11",
    "scriptureBook": "Revelation",
    "date": "2024-07-24",
    "sermonStart": 1451,
    "description": "Dr. Gary Jackson continues the final messages of Revelation, explaining that worship belongs to God alone, the prophecy must not be sealed, and the final warning urges believers to serve faithfully while there is still time.",
    "points": [
      {
        "heading": "The sayings of Revelation are to worship God",
        "scripture": "Revelation 22:8–9; 19:10",
        "explanation": "John is rebuked for worshipping the angel; worship belongs only to God.",
        "startSeconds": 1637
      },
      {
        "heading": "The sayings of Revelation are not to be sealed",
        "scripture": "Revelation 22:10; Daniel 12:4",
        "explanation": "Unlike Daniel, John is told not to seal the prophecy because the time is at hand; believers should study and proclaim it.",
        "startSeconds": 2013
      },
      {
        "heading": "The sayings of Revelation are final",
        "scripture": "Revelation 22:11",
        "explanation": "The warning underscores the eternal significance of salvation and the urgency of serving Christ now.",
        "startSeconds": 2402
      }
    ],
    "topics": [
      "Revelation",
      "Worship",
      "Prophecy",
      "Return of Christ",
      "Faithfulness"
    ]
  },
  {
    "slug": "conquering-the-land-july-21-2024",
    "videoId": "1yMjEmqvBc4",
    "title": "Conquering the Land",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Joshua 1:7–9; 3; 6–8; 11",
    "scriptureBook": "Joshua",
    "date": "2024-07-21",
    "sermonStart": 1001,
    "description": "In the Stepping Through the Scriptures series, Dr. Gary Jackson reviews Joshua's commission, Israel's crossing of Jordan and conquest of Canaan. He contrasts wholehearted obedience with the consequences of relying on self and leaving God's instructions incomplete.",
    "points": [
      {
        "heading": "The historical context",
        "scripture": "Joshua 1:7–9; Numbers 32:10–12; 20:7–13; Joshua 3; 6–8; 11:19, 22",
        "explanation": "Joshua leads Israel after the wilderness years; victories and setbacks illustrate the importance of fully obeying God.",
        "startSeconds": 1300
      },
      {
        "heading": "The results of Joshua’s incomplete obedience",
        "scripture": "Joshua 11:19, 22; 1 Samuel 17:4; Acts 1:8; Hebrews 10:25",
        "explanation": "The preacher connects later difficulties to incomplete obedience and applies the principle to worship, witnessing, prayer and Bible study.",
        "startSeconds": 2480
      }
    ],
    "topics": [
      "Joshua",
      "Old Testament Survey",
      "Obedience",
      "Faithfulness",
      "Courage"
    ]
  },
  {
    "slug": "the-struggle-to-live-for-the-lord-july-21-2024",
    "videoId": "pr9_KiCtHmQ",
    "title": "The Struggle to Live for the Lord",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Romans 7:14–25",
    "scriptureBook": "Romans",
    "date": "2024-07-21",
    "sermonStart": 1951,
    "description": "From Romans 7, Dr. Gary Jackson addresses the Christian's struggle with sin. The law reveals our need but cannot remedy it; the old nature works against the believer, and victory comes through Jesus Christ.",
    "points": [
      {
        "heading": "The struggle is not with the law",
        "scripture": "Romans 7:14",
        "explanation": "The law is spiritual and exposes sin, but it cannot save or deliver a person from its power.",
        "startSeconds": 2430
      },
      {
        "heading": "The struggle is with the old nature",
        "scripture": "Romans 7:15–23; 5:12",
        "explanation": "The old nature inclines people toward the wrong they know, contains no inherent good and wars against the mind.",
        "startSeconds": 2747
      },
      {
        "heading": "The struggle is won through Christ",
        "scripture": "Romans 7:24–25",
        "explanation": "Through Jesus Christ, believers can live in the new nature rather than yield to the old, relying on His power and encouraging one another.",
        "startSeconds": 3884
      }
    ],
    "topics": [
      "Romans",
      "Sin",
      "Spiritual Growth",
      "Victory in Christ",
      "Christian Life"
    ]
  },
  {
    "slug": "the-last-messages-of-the-bible-the-sayings-part-i-july-17-2024",
    "videoId": "ZjutIvVyyTo",
    "title": "The Last Messages of the Bible: The Sayings (Part I)",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Revelation 22:6–7",
    "scriptureBook": "Revelation",
    "date": "2024-07-17",
    "sermonStart": 1679,
    "description": "Dr. Gary Jackson studies the closing sayings of Revelation, emphasizing the trustworthiness of God's Word, Christ's imminent return, and the blessing promised to those who keep the words of the prophecy.",
    "points": [
      {
        "heading": "The sayings of Revelation are faithful and true",
        "scripture": "Revelation 22:6; 22:18–19",
        "explanation": "The angel authenticates the revealed truth, and Scripture warns against adding to or taking away from it.",
        "startSeconds": 2052
      },
      {
        "heading": "The sayings of Revelation are coming shortly",
        "scripture": "Revelation 22:6–7",
        "explanation": "The imminent return of Christ calls believers to live expectantly and be ready.",
        "startSeconds": 2677
      },
      {
        "heading": "The sayings of Revelation bless those who keep them",
        "scripture": "Revelation 22:7; 1:3",
        "explanation": "The promise of blessing motivates reading, hearing and obeying the Word, not neglecting it because prophecy feels difficult.",
        "startSeconds": 3028
      }
    ],
    "topics": [
      "Revelation",
      "Scripture",
      "Prophecy",
      "Return of Christ",
      "Obedience"
    ]
  },
  {
    "slug": "the-exodus-july-14-2024",
    "videoId": "pa4zTFpbZQA",
    "title": "The Exodus",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Exodus 8:1; 13:21–22; Numbers 14:33; Deuteronomy 1:8",
    "scriptureBook": "Exodus",
    "date": "2024-07-14",
    "sermonStart": 1009,
    "description": "In this Old Testament survey message, Dr. Gary Jackson traces Israel's deliverance and wilderness journey, urging Christians to keep moving forward in God's will rather than settle for compromise or spiritual stagnation.",
    "points": [
      {
        "heading": "The record of events",
        "scripture": "Exodus 1; 5; 8:1; Numbers 13–14",
        "explanation": "Israel's bondage, Moses' call, deliverance and wilderness journey set the context for the lesson.",
        "startSeconds": 1196
      },
      {
        "heading": "Satan’s compromises",
        "scripture": "Exodus 8:28; 10:8–11, 24",
        "explanation": "Pharaoh's offers illustrate temptation to withhold complete commitment, family influence or possessions from God's service.",
        "startSeconds": 1925
      },
      {
        "heading": "God’s plan",
        "scripture": "Deuteronomy 1:8; 1 Corinthians 2:14; 3:1",
        "explanation": "God intended Israel to enter the promised land; the preacher uses Egypt, wilderness and Canaan as pictures of different spiritual conditions.",
        "startSeconds": 2236
      },
      {
        "heading": "God’s punishment",
        "scripture": "Numbers 14:33; Romans 12:1–2",
        "explanation": "Israel's refusal brought wilderness wandering; believers are urged to surrender to God's perfect will.",
        "startSeconds": 2482
      },
      {
        "heading": "God’s provision",
        "scripture": "Exodus 13:21–22",
        "explanation": "God provided light, guidance and necessities even in the wilderness, encouraging His people to follow Him fully.",
        "startSeconds": 2597
      }
    ],
    "topics": [
      "Exodus",
      "Old Testament Survey",
      "God’s Will",
      "Compromise",
      "Spiritual Growth"
    ]
  },
  {
    "slug": "the-purpose-of-the-law-july-14-2024",
    "videoId": "jc_z6eKfJHY",
    "title": "The Purpose of the Law",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Romans 7:7–13",
    "scriptureBook": "Romans",
    "date": "2024-07-14",
    "sermonStart": 1890,
    "description": "Dr. Gary Jackson explains why God's law remains important even though believers are under grace. The law exposes sin and its seriousness, but salvation and hope are found in Jesus Christ rather than law-keeping.",
    "points": [
      {
        "heading": "The law reveals sin",
        "scripture": "Romans 7:7",
        "explanation": "God's standard reveals sins that people might otherwise fail to recognize.",
        "startSeconds": 2300
      },
      {
        "heading": "The law arouses sin",
        "scripture": "Romans 7:8–9; 5:12",
        "explanation": "The commandment exposes the inherited sinful nature and its tendency to resist God's standard.",
        "startSeconds": 2734
      },
      {
        "heading": "The law kills",
        "scripture": "Romans 7:10–11",
        "explanation": "The law cannot impart eternal life; it reveals condemnation and the need for salvation.",
        "startSeconds": 3141
      },
      {
        "heading": "The law shows the sinfulness of sin",
        "scripture": "Romans 7:12–13",
        "explanation": "The commandment is holy, just and good; the problem is sin, which is revealed as exceedingly sinful.",
        "startSeconds": 3574
      }
    ],
    "topics": [
      "Romans",
      "Law",
      "Grace",
      "Sin",
      "Salvation"
    ]
  },
  {
    "slug": "the-heavenly-inhabitants-july-10-2024",
    "videoId": "DCq_NmKKfiI",
    "title": "The Heavenly Inhabitants",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Revelation 22:4–5",
    "scriptureBook": "Revelation",
    "date": "2024-07-10",
    "sermonStart": 1421,
    "description": "Dr. Gary Jackson describes the privileges promised to redeemed inhabitants of the new heaven, new earth and New Jerusalem: seeing God's face, bearing His name, receiving His light and reigning with Him forever.",
    "points": [
      {
        "heading": "The heavenly inhabitants will see God’s face",
        "scripture": "Revelation 22:4; Exodus 33:20",
        "explanation": "Redeemed believers will behold God in glorified bodies, a privilege unavailable in mortal bodies.",
        "startSeconds": 1652
      },
      {
        "heading": "The heavenly inhabitants will have God’s name in their foreheads",
        "scripture": "Revelation 22:4; 1 Corinthians 6:19–20",
        "explanation": "God's name signifies that the redeemed belong to Him, having been bought with a price.",
        "startSeconds": 2050
      },
      {
        "heading": "The heavenly inhabitants will have God as their light",
        "scripture": "Revelation 22:5",
        "explanation": "The eternal city needs no artificial light or sun because God provides its light.",
        "startSeconds": 2357
      },
      {
        "heading": "The heavenly inhabitants will reign with God forever",
        "scripture": "Revelation 22:5; Daniel 7:27; Luke 19:12–26",
        "explanation": "The saints will reign with Christ in His eternal kingdom; the message encourages faithfulness in present service.",
        "startSeconds": 2689
      }
    ],
    "topics": [
      "Revelation",
      "Heaven",
      "Eternal Life",
      "Salvation",
      "Faithfulness"
    ]
  },
  {
    "videoId": "i8-t03madUs",
    "title": "America Is Still Worth Fighting and Dying For!",
    "slug": "america-is-still-worth-fighting-and-dying-for-june-30-2024",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "date": "2024-06-30",
    "scripture": "1 Samuel 17:17–37; Romans 13:1–6; Genesis 37:5–11; John 4:24",
    "scriptureBook": "1 Samuel",
    "sermonStart": 1812,
    "description": "In this patriotic sermon, Dr. Gary Jackson draws from David's question in 1 Samuel 17 and applies biblical passages to three freedoms he values in America: choosing leaders, pursuing dreams and worshipping God. He closes by urging listeners to use those freedoms responsibly.",
    "points": [
      {
        "heading": "We are free to choose our leaders",
        "scripture": "Romans 13:1–6",
        "explanation": "The preacher discusses civic responsibility and his understanding of the biblical role of government.",
        "startSeconds": 2438
      },
      {
        "heading": "We are free to follow our dreams",
        "scripture": "Genesis 37:5–11",
        "explanation": "Joseph's dreams serve as an illustration of vision and perseverance in pursuing one's calling.",
        "startSeconds": 3008
      },
      {
        "heading": "We are free to worship God",
        "scripture": "John 4:24",
        "explanation": "He emphasizes the importance of worshipping sincerely and according to the truth of Scripture.",
        "startSeconds": 3958
      }
    ],
    "topics": [
      "Christian Life",
      "Civic Responsibility",
      "Freedom",
      "Worship",
      "1 Samuel"
    ]
  },
  {
    "videoId": "fkp1WxIF4y0",
    "title": "That Ye May Know",
    "slug": "that-ye-may-know-june-26-2024",
    "speaker": "Evangelist Rob Watkins",
    "speakerRole": "Guest Evangelist",
    "date": "2024-06-26",
    "scripture": "1 John 5:12–13; Romans 8:1; Matthew 11:28",
    "scriptureBook": "1 John",
    "sermonStart": 565,
    "description": "During a special evening service, Evangelist Rob Watkins uses Gospel illustrations before teaching 1 John 5:12–13 on assurance of salvation. He emphasizes freedom from condemnation in Christ, rest from trying to earn salvation, Christ's substitutionary sacrifice and personal faith in Him.",
    "points": [
      {
        "heading": "No condemnation in Christ",
        "scripture": "Romans 8:1",
        "explanation": "A Gospel illustration shows that those who trust Jesus are safe from sin's penalty because He paid their price.",
        "startSeconds": 618
      },
      {
        "heading": "Christ gives rest",
        "scripture": "Matthew 11:28",
        "explanation": "Christ offers rest from burdens; good works are not a way to earn eternal life.",
        "startSeconds": 1612
      },
      {
        "heading": "He that hath the Son hath life",
        "scripture": "1 John 5:12–13",
        "explanation": "The gift of eternal life rests on receiving Christ, and John writes so believers can know they have eternal life.",
        "startSeconds": 2512
      },
      {
        "heading": "Jesus died as our substitute",
        "scripture": "1 John 5:12–13",
        "explanation": "Watkins explains how Christ died in our place and invites listeners to trust Him personally.",
        "startSeconds": 2656
      }
    ],
    "topics": [
      "Salvation",
      "Assurance",
      "Eternal Life",
      "1 John",
      "Gospel"
    ]
  },
  {
    "videoId": "PCcIb5nPmtw",
    "title": "He Who Hears and Believes…Has!",
    "slug": "he-who-hears-and-believes-has-june-25-2024",
    "speaker": "Evangelist Rob Watkins",
    "speakerRole": "Guest Evangelist",
    "date": "2024-06-25",
    "scripture": "John 5:24; Romans 6:23",
    "scriptureBook": "John",
    "sermonStart": 382,
    "description": "Evangelist Rob Watkins explains three key words in John 5:24: hears, believes and has. Using visual illustrations, he teaches that forgiveness and everlasting life are a present gift received by faith in Jesus Christ rather than good works.",
    "points": [
      {
        "heading": "Christ cleanses from sin",
        "scripture": "1 John 1:7",
        "explanation": "An object lesson illustrates the cleansing work of Christ's sacrifice.",
        "startSeconds": 456
      },
      {
        "heading": "Hear Christ's Word",
        "scripture": "John 5:24",
        "explanation": "Watkins begins with Jesus' solemn promise and explains the significance of hearing His words.",
        "startSeconds": 1620
      },
      {
        "heading": "Believe on Him",
        "scripture": "John 5:24",
        "explanation": "Faith means trusting Christ and His saving work rather than simply listening or knowing about Him.",
        "startSeconds": 1727
      },
      {
        "heading": "Has everlasting life",
        "scripture": "John 5:24; Romans 6:23",
        "explanation": "The promise is present possession: the believer passes from death to life and is freed from condemnation.",
        "startSeconds": 1762
      }
    ],
    "topics": [
      "John",
      "Faith",
      "Salvation",
      "Eternal Life",
      "Gospel"
    ]
  },
  {
    "videoId": "s1nJbKBHl90",
    "title": "Receive and Believe",
    "slug": "receive-and-believe-june-24-2024",
    "speaker": "Evangelist Rob Watkins",
    "speakerRole": "Guest Evangelist",
    "date": "2024-06-24",
    "scripture": "John 1:11–12; John 3:16; Romans 6:23",
    "scriptureBook": "John",
    "sermonStart": 1068,
    "description": "Evangelist Rob Watkins uses object lessons and John 1:11–12 to explain receiving Christ and believing on His name. Founding Pastor Dr. Gary Jackson follows with a Gospel explanation of eternal life as a free gift by faith.",
    "points": [
      {
        "heading": "Christ died in our place",
        "scripture": "John 3:16",
        "explanation": "The opening visual lessons teach the change from condemnation to acceptance through faith in Christ.",
        "startSeconds": 1239
      },
      {
        "heading": "Receive Christ",
        "scripture": "John 1:11–12",
        "explanation": "The sermon contrasts rejection of Christ with welcoming Him and receiving the gift of eternal life.",
        "startSeconds": 1942
      },
      {
        "heading": "Believe on His name",
        "scripture": "John 1:12; John 3:16",
        "explanation": "Watkins uses a chair illustration to distinguish knowing about Christ from personally placing one's trust in Him.",
        "startSeconds": 2130
      },
      {
        "heading": "Eternal life is a free gift",
        "scripture": "Romans 6:23; Ephesians 2:8–9; Romans 10:9–13",
        "explanation": "Dr. Jackson's concluding Gospel explanation emphasizes salvation through faith in Jesus rather than works.",
        "startSeconds": 2350
      }
    ],
    "topics": [
      "John",
      "Salvation",
      "Faith",
      "Eternal Life",
      "Gospel"
    ]
  },
  {
    "videoId": "LO4m2duZ1Xw",
    "title": "Jesus Has a Question for You",
    "slug": "jesus-has-a-question-for-you-june-23-2024",
    "speaker": "Evangelist Rob Watkins",
    "speakerRole": "Guest Evangelist",
    "date": "2024-06-23",
    "scripture": "Luke 6:46–49; Galatians 2:20; James 1:21–22; Psalm 1:1–2",
    "scriptureBook": "Luke",
    "sermonStart": 2613,
    "description": "Evangelist Rob Watkins examines Jesus’ question in Luke 6:46 and explains how genuine discipleship goes beyond outward profession. He shows that coming to Christ, hearing His words and doing them builds a life able to stand when trials come.",
    "points": [
      {
        "heading": "Keep coming to Christ",
        "scripture": "Luke 6:47; Galatians 2:20",
        "explanation": "The preacher distinguishes the once-for-all act of trusting Christ for salvation from daily dependence on Him for growth, strength and guidance.",
        "startSeconds": 3085
      },
      {
        "heading": "Hear His words attentively",
        "scripture": "Luke 6:47; James 1:21; Psalm 1:1–2",
        "explanation": "Receive God's Word with a humble and attentive heart, reflecting upon it rather than merely listening to sound.",
        "startSeconds": 3204
      },
      {
        "heading": "Do what He says",
        "scripture": "Luke 6:47; James 1:22",
        "explanation": "Watkins urges listeners to apply Scripture instead of developing a habit of hearing preaching without responding.",
        "startSeconds": 3639
      },
      {
        "heading": "The foundation is revealed by the storm",
        "scripture": "Luke 6:48–49",
        "explanation": "Jesus contrasts the durable house of someone who hears and obeys with one that falls when the flood comes.",
        "startSeconds": 3876
      }
    ],
    "topics": [
      "Discipleship",
      "Obedience",
      "Faith",
      "Christian Life",
      "Luke"
    ]
  },
  {
    "videoId": "9LwnBrREwR0",
    "title": "Believe!",
    "slug": "believe-june-23-2024",
    "speaker": "Evangelist Rob Watkins",
    "speakerRole": "Guest Evangelist",
    "date": "2024-06-23",
    "scripture": "John 3:1–16, 36; Acts 8:26–39; Acts 16:25–34",
    "scriptureBook": "John",
    "sermonStart": 2477,
    "description": "Evangelist Rob Watkins compares three biblical encounters: Nicodemus, the Ethiopian eunuch, and the Philippian jailer. Each arrives with a different question, but the sermon emphasizes one answer: personal faith in the Lord Jesus Christ.",
    "points": [
      {
        "heading": "A righteous man with an unasked question",
        "scripture": "John 3:1–16, 36",
        "explanation": "Despite Nicodemus' religious standing, Jesus directs him to the need for the new birth and faith in the Son of God.",
        "startSeconds": 2535
      },
      {
        "heading": "A religious man with an unusual question",
        "scripture": "Acts 8:26–39",
        "explanation": "Philip explains Christ to the Ethiopian eunuch, emphasizing belief before baptism.",
        "startSeconds": 3547
      },
      {
        "heading": "A wretched man with an unfiltered question",
        "scripture": "Acts 16:25–34",
        "explanation": "The jailer asks what he must do to be saved; Paul and Silas answer with faith in Jesus Christ.",
        "startSeconds": 4004
      }
    ],
    "topics": [
      "Salvation",
      "Gospel",
      "Faith",
      "New Birth",
      "John"
    ]
  },
  {
    "videoId": "6uAf_J6UTDE",
    "title": "God's Lost and Found",
    "slug": "gods-lost-and-found-june-23-2024",
    "speaker": "Evangelist Rob Watkins",
    "speakerRole": "Guest Evangelist",
    "date": "2024-06-23",
    "scripture": "John 1:29–49",
    "scriptureBook": "John",
    "sermonStart": 1597,
    "description": "Drawing from Andrew and Philip in John 1, Evangelist Rob Watkins gives four practical steps for sharing Christ with others: think of a specific person, take the initiative, keep the invitation simple and give that person a chance to hear about Jesus.",
    "points": [
      {
        "heading": "Have somebody specific in mind",
        "scripture": "John 1:40–42, 45",
        "explanation": "Andrew thought of his brother, and Philip sought Nathanael. Watkins urges believers to pray for and reach specific people.",
        "startSeconds": 1804
      },
      {
        "heading": "Take the initiative",
        "scripture": "John 1:41, 45",
        "explanation": "Rather than waiting for someone else to raise spiritual matters, take the first step toward sharing Christ.",
        "startSeconds": 1913
      },
      {
        "heading": "Use a simple approach",
        "scripture": "John 1:39, 46",
        "explanation": "An invitation to come and see can open the door without a complicated debate.",
        "startSeconds": 1963
      },
      {
        "heading": "Take them to hear about Jesus",
        "scripture": "John 1:42, 46–49",
        "explanation": "The sermon encourages personal invitations and the use of church events to give others an opportunity to hear the Gospel.",
        "startSeconds": 2400
      }
    ],
    "topics": [
      "Evangelism",
      "Soulwinning",
      "Gospel",
      "Witnessing",
      "John"
    ]
  },
  {
    "videoId": "vaOTVDGhrIM",
    "title": "The New Jerusalem (Part V)",
    "slug": "the-new-jerusalem-part-v-june-19-2024",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "date": "2024-06-19",
    "scripture": "Revelation 22:1–3; John 4:13–14; Genesis 2:9; 3:17–24",
    "scriptureBook": "Revelation",
    "sermonStart": 1351,
    "description": "Continuing his Revelation series, Dr. Gary Jackson reviews earlier features of the New Jerusalem before explaining the pure river of life, the tree of life and the promise that there will be no more curse. He connects these passages to the believer’s hope of eternal life and restoration.",
    "points": [
      {
        "heading": "The New Jerusalem will have a pure river",
        "scripture": "Revelation 22:1; John 4:13–14; John 7:38",
        "explanation": "Jackson considers the river flowing from the throne of God and the Lamb, connecting the water of life to eternal life through Christ.",
        "startSeconds": 1893
      },
      {
        "heading": "The New Jerusalem will have a tree of life",
        "scripture": "Revelation 22:2; Genesis 2:9; Revelation 2:7",
        "explanation": "He compares the tree of life with Eden, considering its fruit and leaves and the blessing of eternal life.",
        "startSeconds": 2318
      },
      {
        "heading": "There will be no more curse",
        "scripture": "Revelation 22:3; Genesis 3:17–24",
        "explanation": "The preacher contrasts the consequences of sin with the future restoration described in Revelation, encouraging believers to look forward to God's presence.",
        "startSeconds": 3129
      }
    ],
    "topics": [
      "Revelation",
      "Heaven",
      "New Jerusalem",
      "Eternal Life",
      "Bible Prophecy"
    ]
  },
  {
    "videoId": "SJAsL7TVudw",
    "title": "Fathers Should Be Loved",
    "slug": "fathers-should-be-loved-june-16-2024",
    "date": "2024-06-16",
    "scripture": "Genesis 46:29; Ephesians 6:1–2; 1 John 3:18",
    "scriptureBook": "Genesis",
    "sermonStart": 2046,
    "description": "On Father's Day, Dr. Gary Jackson uses Joseph's reunion with Jacob after years of separation to explain how children can honor their fathers through courtesy, practical care and visible affection. He encourages believers to demonstrate their love while they still have time.",
    "points": [
      {
        "heading": "Show love by courtesy",
        "scripture": "Genesis 46:29; Ephesians 6:1–2",
        "explanation": "Joseph went out to meet his father despite his position of authority. Jackson applies his example to honoring and respecting parents.",
        "startSeconds": 2922
      },
      {
        "heading": "Show love by care",
        "scripture": "Genesis 46:29; 47:11–12",
        "explanation": "Joseph provided a home and food for his father and family during the famine. The sermon encourages children to care for their parents in practical ways.",
        "startSeconds": 3273
      },
      {
        "heading": "Show love by affection",
        "scripture": "Genesis 46:29; 1 John 3:18",
        "explanation": "Joseph embraced his father. Jackson emphasizes showing love in actions and truth, rather than words alone.",
        "startSeconds": 3758
      }
    ],
    "topics": [
      "Family",
      "Fatherhood",
      "Honor",
      "Love",
      "Joseph"
    ],
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor"
  },
  {
    "videoId": "3i5JQYxlGXo",
    "title": "The New Jerusalem (Part IV)",
    "slug": "the-new-jerusalem-part-iv-june-12-2024",
    "date": "2024-06-12",
    "scripture": "Revelation 21:24–27",
    "scriptureBook": "Revelation",
    "sermonStart": 1522,
    "description": "Continuing his study of the New Jerusalem, Dr. Gary Jackson reviews earlier characteristics of the heavenly city and explains three further features: its glory and honor, its gates that remain open, and the absence of sin. He connects the Lamb's book of life with salvation through Jesus Christ.",
    "points": [
      {
        "heading": "The New Jerusalem will have glory and honor",
        "scripture": "Revelation 21:24",
        "explanation": "Jackson considers the nations and kings bringing their glory and honor into the city and urges believers to serve the Lord.",
        "startSeconds": 1943
      },
      {
        "heading": "Its gates will never close",
        "scripture": "Revelation 21:25–26",
        "explanation": "The open gates and absence of night illustrate the perfect peace of the city.",
        "startSeconds": 2273
      },
      {
        "heading": "No sin will enter the city",
        "scripture": "Revelation 21:27",
        "explanation": "Only those whose names are written in the Lamb's book of life enter; the preacher points to salvation through Christ.",
        "startSeconds": 2457
      }
    ],
    "topics": [
      "Revelation",
      "Heaven",
      "New Jerusalem",
      "Salvation",
      "Bible Prophecy"
    ],
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor"
  },
  {
    "videoId": "X_7Wm59mpII",
    "title": "In the Beginning",
    "slug": "in-the-beginning-june-9-2024",
    "date": "2024-06-09",
    "scripture": "Genesis 1:1; 3:1–24; 4–8; 11:1–9; John 1:1, 14",
    "scriptureBook": "Genesis",
    "sermonStart": 680,
    "description": "Beginning a survey of Scripture, Dr. Gary Jackson traces four events in Genesis: creation, the fall, divine judgment and the confusion of languages at Babel. He emphasizes God's role as Creator, the consequences of sin and the promise of redemption through Christ from the beginning.",
    "points": [
      {
        "heading": "The creation",
        "scripture": "Genesis 1–2; John 1:1, 14",
        "explanation": "Jackson reviews the creation account, the work of God and the place of Christ in creation.",
        "startSeconds": 1023
      },
      {
        "heading": "The fall",
        "scripture": "Genesis 3:1–21; Romans 5:12",
        "explanation": "Adam and Eve's disobedience brings sin and its consequences; the sermon considers God's grace and the promise in Genesis 3:15.",
        "startSeconds": 1556
      },
      {
        "heading": "The judgment",
        "scripture": "Genesis 3:22–24; 4:8–13; 6–8",
        "explanation": "From Eden through Cain and the flood, Jackson explains the seriousness of sin and God's righteous judgment.",
        "startSeconds": 1848
      },
      {
        "heading": "The confusion of tongues",
        "scripture": "Genesis 11:1–9",
        "explanation": "The account of Babel illustrates humanity's refusal to obey God's direction and the resulting scattering of peoples.",
        "startSeconds": 2011
      }
    ],
    "topics": [
      "Genesis",
      "Creation",
      "Fall",
      "Grace",
      "Bible Survey"
    ],
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor"
  },
  {
    "videoId": "1Xypd9ZVxvI",
    "title": "Salvation Means Freedom",
    "slug": "salvation-means-freedom-june-9-2024",
    "date": "2024-06-09",
    "scripture": "Romans 6:22–23; Ephesians 2:8–9; John 3:16",
    "scriptureBook": "Romans",
    "sermonStart": 1928,
    "description": "From Romans 6:22–23, Dr. Gary Jackson explains that salvation is freedom rather than bondage. Through Christ, believers are freed from sin's dominion and its eternal wages, and receive eternal life as God's gracious gift rather than something they must earn.",
    "points": [
      {
        "heading": "Salvation is freedom from sin",
        "scripture": "Romans 6:22",
        "explanation": "Jackson distinguishes freedom from the dominion of sin from the idea that Christians can never sin again.",
        "startSeconds": 2258
      },
      {
        "heading": "Salvation is freedom from the wages of sin",
        "scripture": "Romans 6:23; Revelation 20:14; 21:8",
        "explanation": "The preacher explains the consequences of sin and the freedom Christ provides from eternal separation from God.",
        "startSeconds": 2501
      },
      {
        "heading": "Salvation is a free gift of God",
        "scripture": "Romans 6:23; Ephesians 2:8–9; John 3:16",
        "explanation": "Eternal life is given by God's grace through faith in Christ, not earned by works.",
        "startSeconds": 3059
      }
    ],
    "topics": [
      "Salvation",
      "Grace",
      "Faith",
      "Romans",
      "Eternal Life"
    ],
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor"
  },
  {
    "videoId": "bLV4f2ooWQ4",
    "title": "The Book: James",
    "slug": "the-book-james-june-2-2024",
    "date": "2024-06-02",
    "scripture": "James 1:18–25; 2 Timothy 3:16–17; Romans 10:17",
    "scriptureBook": "James",
    "scriptureQuote": "But be ye doers of the word, and not hearers only, deceiving your own selves.",
    "sermonStart": 665,
    "description": "Opening a series on stepping through the Scriptures, Dr. Gary Jackson explains what James teaches about the Bible: its names, its work in the believer, and how Christians should respond. He urges his listeners to receive God's Word by faith, study it, hear it attentively and obey what it teaches.",
    "points": [
      {
        "heading": "James gives us some names of the Bible",
        "scripture": "James 1:18, 25; 2 Timothy 3:16–17; 2 Peter 1:20–21",
        "explanation": "The Word of truth points to God's authorship; the perfect law of liberty describes the freedom of following Christ in love.",
        "startSeconds": 950
      },
      {
        "heading": "James gives us the operation of the Bible",
        "scripture": "James 1:18, 21; Romans 10:17; John 1:12; 2 Corinthians 5:17",
        "explanation": "The Word brings the message of new birth through faith in Christ, and the implanted Word helps believers grow and change.",
        "startSeconds": 1216
      },
      {
        "heading": "James teaches us our attitude toward the Bible",
        "scripture": "James 1:22–25; 2 Timothy 2:15; Hebrews 10:25",
        "explanation": "Examine, hear and do the Word. Studying and listening are meant to lead to obedient living, not merely knowledge.",
        "startSeconds": 1630
      }
    ],
    "topics": [
      "Bible Study",
      "Scripture",
      "Salvation",
      "Christian Living",
      "James"
    ],
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor"
  },
  {
    "videoId": "fAY9cgdn1DM",
    "title": "Believers Are No Longer in Dominion to Sin",
    "slug": "believers-no-longer-in-dominion-to-sin-june-2-2024",
    "date": "2024-06-02",
    "scripture": "Romans 6:14–20",
    "scriptureBook": "Romans",
    "scriptureQuote": "For sin shall not have dominion over you: for ye are not under the law, but under grace.",
    "sermonStart": 1966,
    "description": "Continuing his exposition of Romans 6, Dr. Gary Jackson teaches that believers are no longer under sin's dominion. God's grace enables Christians to serve Christ as their master, choose righteousness from the heart and yield themselves to holy living.",
    "points": [
      {
        "heading": "Believers can have one Master",
        "scripture": "Romans 6:16; John 8:44",
        "explanation": "Paul contrasts serving sin with obedience unto righteousness. Jackson calls believers to honor Christ as their Master.",
        "startSeconds": 2334
      },
      {
        "heading": "Believers can choose righteousness",
        "scripture": "Romans 6:17–18; Matthew 22:37",
        "explanation": "Those freed from sin can choose to obey the Lord from the heart and give Him their wholehearted devotion.",
        "startSeconds": 2909
      },
      {
        "heading": "Believers can live holy lives",
        "scripture": "Romans 6:19–20; Ephesians 1:4",
        "explanation": "Yielding to righteousness rather than former sinful patterns leads to holy living. Jackson encourages believers to live for the Lord out of love for Him.",
        "startSeconds": 3458
      }
    ],
    "topics": [
      "Romans",
      "Grace",
      "Righteousness",
      "Holiness",
      "Christian Living"
    ],
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor"
  },
  {
    "videoId": "gerxwxoSeeo",
    "title": "The New Jerusalem (Part II)",
    "slug": "the-new-jerusalem-part-ii-may-29-2024",
    "date": "2024-05-29",
    "scripture": "Revelation 21:12–21",
    "scriptureBook": "Revelation",
    "scriptureQuote": "And the wall of the city had twelve foundations, and in them the names of the twelve apostles of the Lamb.",
    "sermonStart": 1776,
    "description": "In the second message on the New Jerusalem, Dr. Gary Jackson continues his study of Revelation 21, focusing on the city's great wall, twelve gates and precious foundations. He emphasizes the glory of God and the believer's hope of an eternal home, and invites listeners to trust Christ and be ready for His coming.",
    "points": [
      {
        "heading": "The New Jerusalem will have a wall",
        "scripture": "Revelation 21:12, 17–18",
        "explanation": "Jackson describes the great wall of jasper and reflects on God's glory and the eternal nature of the heavenly city.",
        "startSeconds": 2200
      },
      {
        "heading": "The New Jerusalem will have gates",
        "scripture": "Revelation 21:12–13, 21",
        "explanation": "Its twelve pearl gates, angels and the names of the tribes of Israel illustrate the city described by John.",
        "startSeconds": 2564
      },
      {
        "heading": "The New Jerusalem will have foundations",
        "scripture": "Revelation 21:14, 19–20; Hebrews 11:10",
        "explanation": "The twelve foundations bear the names of the apostles and are adorned with precious stones. Jackson connects Abraham's hope for a city with foundations to the believer's eternal hope.",
        "startSeconds": 3098
      }
    ],
    "topics": [
      "Revelation",
      "New Jerusalem",
      "Heaven",
      "Prophecy",
      "Eternal Life"
    ],
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor"
  },
  {
    "videoId": "YXucGYc8TzM",
    "title": "The New Jerusalem (Part I)",
    "slug": "the-new-jerusalem-part-i-may-22-2024",
    "date": "2024-05-22",
    "scripture": "Revelation 21:9–11",
    "scriptureBook": "Revelation",
    "sermonStart": 1420,
    "description": "Beginning his study of the New Jerusalem in Revelation 21, Dr. Gary Jackson describes the city as the bride, its descent from heaven and its radiance with the glory of God. He encourages believers to live in anticipation of their eternal home and to prepare for it by trusting Christ.",
    "points": [
      {
        "heading": "The New Jerusalem is called a bride",
        "scripture": "Revelation 21:9",
        "explanation": "Jackson explains the designation of the holy city in relation to the bride of Christ and urges listeners to prepare for heaven.",
        "startSeconds": 1728
      },
      {
        "heading": "The New Jerusalem will descend from heaven",
        "scripture": "Revelation 21:10; 2 Corinthians 12:2–4",
        "explanation": "John's vision presents the holy city descending from God; Jackson distinguishes the New Jerusalem from the new heaven and new earth.",
        "startSeconds": 2017
      },
      {
        "heading": "The New Jerusalem will have the glory of God",
        "scripture": "Revelation 21:11; Exodus 13:21; Psalm 104:2; Isaiah 4:5",
        "explanation": "The precious, clear light of the city reflects God's glory; Jackson connects the imagery to other passages describing God's light.",
        "startSeconds": 2730
      }
    ],
    "topics": [
      "Revelation",
      "Heaven",
      "New Jerusalem",
      "Eternal Hope",
      "Glory of God"
    ],
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor"
  },
  {
    "videoId": "tPRxwrI-lA0",
    "title": "Kidnapped Converts",
    "slug": "kidnapped-converts-may-19-2024",
    "date": "2024-05-19",
    "scripture": "Colossians 2:8",
    "scriptureBook": "Colossians",
    "scriptureQuote": "Beware lest any man spoil you through philosophy and vain deceit, after the tradition of men, after the rudiments of the world, and not after Christ.",
    "sermonStart": 1599,
    "description": "From Colossians 2:8, Dr. Gary Jackson explains Paul's warning that false teaching can take believers captive and undermine their spiritual usefulness. He identifies three characteristics of worldly philosophy and urges Christians to know God's Word, evaluate teaching by Scripture and remain faithful to Christ.",
    "points": [
      {
        "heading": "Worldly philosophy follows the traditions of men",
        "scripture": "Colossians 2:8; Galatians 1:14",
        "explanation": "Jackson distinguishes human customs from biblical truth and encourages believers to evaluate traditions by their source rather than mistake them for Scripture.",
        "startSeconds": 2103
      },
      {
        "heading": "Worldly philosophy follows the rudiments of the world",
        "scripture": "Colossians 2:8; Deuteronomy 18:10–12",
        "explanation": "Paul's warning is applied to astrology and occult practices; Jackson calls believers to avoid them and stay grounded in God's Word.",
        "startSeconds": 2521
      },
      {
        "heading": "Worldly philosophy is not after Christ",
        "scripture": "Colossians 2:8; Romans 16:17",
        "explanation": "The decisive test is whether a teaching contradicts Christ and Scripture. Jackson urges listeners to recognize error and remain faithful to the Lord.",
        "startSeconds": 2795
      }
    ],
    "topics": [
      "Colossians",
      "Discernment",
      "False Teaching",
      "Scripture",
      "Faithfulness"
    ],
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor"
  },
  {
    "videoId": "ru5no3wT1RI",
    "title": "A Special Salute Should Be Given to Mothers",
    "slug": "a-special-salute-should-be-given-to-mothers-may-12-2024",
    "date": "2024-05-12",
    "scripture": "Romans 16:13",
    "scriptureBook": "Romans",
    "scriptureQuote": "Salute Rufus chosen in the Lord, and his mother and mine.",
    "sermonStart": 2787,
    "description": "On Mother's Day, Dr. Gary Jackson explains Paul's special greeting to Rufus and his mother in Romans 16:13. He honors mothers who raise godly children, the valuable work of motherhood itself, and the kindness of women who show motherly care to others. He encourages listeners to honor their mothers and to thank God for their example.",
    "points": [
      {
        "heading": "Mothers who raise godly children",
        "scripture": "Romans 16:13; Mark 15:21; Proverbs 22:6",
        "explanation": "Paul commends Rufus as chosen in the Lord. Jackson reflects on the influence of a godly mother's teaching and example, while recognizing that children make their own choices.",
        "startSeconds": 3055
      },
      {
        "heading": "Mothers just for being mothers",
        "scripture": "Romans 16:13; Exodus 20:12",
        "explanation": "The command to honor father and mother reminds listeners to value and appreciate the daily labor, love and sacrifices of mothers.",
        "startSeconds": 3735
      },
      {
        "heading": "Mothers who show kindness to others",
        "scripture": "Romans 16:13",
        "explanation": "Paul calls Rufus's mother his own, an affectionate acknowledgment which Jackson applies to women who extend motherly care, hospitality and kindness beyond their immediate families.",
        "startSeconds": 4068
      }
    ],
    "topics": [
      "Family",
      "Motherhood",
      "Christian Living",
      "Honor",
      "Kindness"
    ],
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor"
  },
  {
    "slug": "when-growth-stops-decay-begins-may-5-2024",
    "videoId": "McNjVfbFB5w",
    "title": "When Growth Stops, Decay Begins",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Colossians 2:4–7",
    "scriptureBook": "Colossians",
    "scriptureQuote": "Rooted and built up in him, and stablished in the faith, as ye have been taught, abounding therein with thanksgiving.",
    "date": "2024-05-05",
    "duration": "PT1H12M34S",
    "sermonStart": 2168,
    "description": "From Colossians 2:4–7, Dr. Gary Jackson explains the danger of spiritual stagnation and identifies six pictures of Christian growth. He encourages believers to remain steadfast, walk by faith, deepen their roots in Christ, build on a firm foundation, learn biblical truth and abound in thanksgiving.",
    "points": [
      {
        "heading": "An army",
        "scripture": "Colossians 2:5",
        "explanation": "The order and steadfastness of an army illustrate the unity, perseverance and discernment needed to stand against deceptive teaching.",
        "startSeconds": 2963
      },
      {
        "heading": "A pilgrim",
        "scripture": "Colossians 2:6",
        "explanation": "Walking in Christ means living consistently by faith, so that a believer's daily conduct agrees with his profession.",
        "startSeconds": 3208
      },
      {
        "heading": "A tree",
        "scripture": "Colossians 2:7",
        "explanation": "Deep roots picture stability and continuing growth in the Lord as believers study God's Word and resist false teaching.",
        "startSeconds": 3365
      },
      {
        "heading": "A building",
        "scripture": "Colossians 2:7",
        "explanation": "A believer builds his life on the solid foundation of Christ.",
        "startSeconds": 3591
      },
      {
        "heading": "A school",
        "scripture": "Colossians 2:7",
        "explanation": "Being established in the faith requires ongoing biblical instruction and discernment.",
        "startSeconds": 3673
      },
      {
        "heading": "A river",
        "scripture": "Colossians 2:7",
        "explanation": "A river represents an overflowing spirit of thanksgiving, gratitude and generous Christian maturity.",
        "startSeconds": 3839
      }
    ],
    "topics": [
      "Christian Growth",
      "Faith",
      "Discernment",
      "Thanksgiving",
      "Christian Living"
    ]
  },
  {
    "slug": "the-believer-can-have-victory-over-sin-may-5-2024",
    "videoId": "X4vOK7yqM74",
    "title": "The Believer Can Have Victory Over Sin",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Romans 6:11",
    "scriptureBook": "Romans",
    "scriptureQuote": "Likewise reckon ye also yourselves to be dead indeed unto sin, but alive unto God through Jesus Christ our Lord.",
    "date": "2024-05-05",
    "duration": "PT1H27M26S",
    "sermonStart": 2389,
    "description": "Dr. Gary Jackson explains how Romans 6:11 teaches believers to apply Christ's victory over sin. He outlines three practical steps: knowing they are dead to sin in their minds, believing this truth in their hearts, and living accordingly through Christ.",
    "points": [
      {
        "heading": "Knowing they are dead to sin in their mind",
        "scripture": "Romans 6:11",
        "explanation": "Believers must understand their position in Christ and the truth about their relationship to sin.",
        "startSeconds": 2918
      },
      {
        "heading": "Believing they are dead to sin in their heart",
        "scripture": "Romans 6:11",
        "explanation": "To reckon this truth is to accept by faith what Christ has provided, rather than relying on feelings or personal strength.",
        "startSeconds": 3581
      },
      {
        "heading": "Living like they are dead to sin in their life",
        "scripture": "Romans 6:11",
        "explanation": "The truth that believers are alive to God through Christ should shape their daily choices and conduct.",
        "startSeconds": 3922
      }
    ],
    "topics": [
      "Victory Over Sin",
      "Faith",
      "Christian Living",
      "Sanctification"
    ]
  },
  {
    "slug": "the-new-heaven-and-the-new-earth-part-vi-may-1-2024",
    "videoId": "3-LADbULuog",
    "title": "The New Heaven and the New Earth (Part VI)",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Revelation 21:4–6",
    "scriptureBook": "Revelation",
    "scriptureQuote": "And God shall wipe away all tears from their eyes; and there shall be no more death, neither sorrow, nor crying, neither shall there be any more pain: for the former things are passed away.",
    "date": "2024-05-01",
    "duration": "PT1H5M22S",
    "sermonStart": 1701,
    "description": "In part six of his series, Dr. Gary Jackson studies the changes God will make in the new heaven and the new earth. From Revelation 21:4–6 he explores God's promise to remove tears and suffering, create all things new and announce the completion of His redemptive work.",
    "points": [
      {
        "heading": "God will wipe away all tears",
        "scripture": "Revelation 21:4",
        "explanation": "The promise includes the removal of death, sorrow, crying and pain, giving believers hope in God's eternal future.",
        "startSeconds": 1882
      },
      {
        "heading": "God will create all things new",
        "scripture": "Revelation 21:4–5; Revelation 20:11",
        "explanation": "The former things pass away and God's faithful promise assures believers of a genuinely new creation.",
        "startSeconds": 2697
      },
      {
        "heading": "God will make an announcement",
        "scripture": "Revelation 21:6; John 19:30; 1 Corinthians 15:25–26",
        "explanation": "God declares that it is done, affirming the completion of His redemptive work as the Alpha and Omega, the beginning and the end.",
        "startSeconds": 3151
      }
    ],
    "topics": [
      "Heaven",
      "Eternity",
      "Hope",
      "Redemption",
      "Bible Prophecy"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "slug": "the-church-thats-strong-april-28-2024",
    "videoId": "ys-7NgVPaL0",
    "title": "The Church That's Strong",
    "scripture": "Colossians 2:2–3",
    "scriptureBook": "Colossians",
    "date": "2024-04-28",
    "duration": "PT1H9M37S",
    "sermonStart": 2042,
    "description": "Dr. Gary Jackson explains Paul's prayer for a spiritually strong church from Colossians 2:2–3. He urges believers to be strengthened by the Holy Spirit, united in love and established in their knowledge of Christ so they can withstand false teaching.",
    "points": [
      {
        "heading": "That their hearts might be comforted",
        "scripture": "Colossians 2:2",
        "startSeconds": 2477,
        "explanation": "Paul prays for inward strengthening and courage, not merely consolation. Believers need God's power to withstand opposition."
      },
      {
        "heading": "That they might be knit together in love",
        "scripture": "Colossians 2:2; Ephesians 4:16",
        "startSeconds": 2951,
        "explanation": "A strong congregation is united in Christian love, with its members working together harmoniously."
      },
      {
        "heading": "That they might have full assurance of understanding",
        "scripture": "Colossians 2:2–3; Colossians 1:26–27",
        "startSeconds": 3245,
        "explanation": "Spiritual maturity grows through knowledge of Christ, in whom all treasures of wisdom and knowledge are found."
      }
    ],
    "topics": [
      "Church",
      "Unity",
      "Christian Growth",
      "Discernment",
      "Faith"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "slug": "the-believer-is-dead-with-christ-april-28-2024",
    "videoId": "XpSqNlVWQXI",
    "title": "The Believer is Dead with Christ",
    "scripture": "Romans 6:8–10",
    "scriptureBook": "Romans",
    "date": "2024-04-28",
    "duration": "PT1H14M47S",
    "sermonStart": 2605,
    "description": "From Romans 6:8–10, Dr. Gary Jackson explains three positive consequences of the believer's identification with Christ in His death and resurrection: eternal life, victory over sin and the ability to live unto God despite life's pressures.",
    "points": [
      {
        "heading": "The believer has eternal life",
        "scripture": "Romans 6:8–9; 2 Timothy 1:10",
        "startSeconds": 2951,
        "explanation": "Because Christ rose from the dead and death has no more dominion over Him, believers have the promise of living with Him eternally."
      },
      {
        "heading": "The believer has victory over sin",
        "scripture": "Romans 6:10; 2 Corinthians 5:21",
        "startSeconds": 3290,
        "explanation": "Christ's once-for-all sacrifice delivers believers from sin's penalty and gives them power to overcome sin."
      },
      {
        "heading": "The believer can live unto God",
        "scripture": "Romans 6:10",
        "startSeconds": 3608,
        "explanation": "Through their relationship with Christ, believers can live faithfully unto God rather than yielding to the world's pressures."
      }
    ],
    "topics": [
      "Eternal Life",
      "Salvation",
      "Victory Over Sin",
      "Christian Living"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "slug": "the-new-heaven-and-the-new-earth-part-v-april-24-2024",
    "videoId": "Y4g9vKzIFG0",
    "title": "The New Heaven and the New Earth (Part V)",
    "scripture": "Revelation 21:3",
    "scriptureBook": "Revelation",
    "date": "2024-04-24",
    "duration": "PT1H4M2S",
    "sermonStart": 1448,
    "description": "Dr. Gary Jackson explores the presence of God in the new heaven and the new earth from Revelation 21:3. He considers the announcement of God's presence, the wonder of dwelling personally with Him, and the reality of perfect fellowship, worship and service in eternity.",
    "points": [
      {
        "heading": "The announcement of the presence of God",
        "scripture": "Revelation 21:3",
        "startSeconds": 1676,
        "explanation": "A great voice announces that God Himself will dwell with His people, emphasizing this extraordinary promise."
      },
      {
        "heading": "The awesomeness of the presence of God",
        "scripture": "Revelation 21:3; Hebrews 10:19",
        "startSeconds": 2460,
        "explanation": "God will dwell personally with His people, with nothing separating them from Him."
      },
      {
        "heading": "The actuality of the presence of God",
        "scripture": "1 John 1:3; 1 John 3:2; Revelation 4:10; Revelation 22:3",
        "startSeconds": 2727,
        "explanation": "Believers will enjoy complete fellowship, see God, worship Him and serve Him in His presence."
      }
    ],
    "topics": [
      "Heaven",
      "Eternity",
      "Fellowship",
      "Worship",
      "Bible Prophecy"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "slug": "successful-prayer-april-21-2024",
    "videoId": "t4sJ9R_GKUQ",
    "title": "Successful Prayer",
    "scripture": "Colossians 2:1",
    "scriptureBook": "Colossians",
    "date": "2024-04-21",
    "duration": "PT44M52S",
    "sermonStart": 1132,
    "description": "From Colossians 2:1, Dr. Gary Jackson explains Paul's example of intercessory prayer. He encourages believers to pray for others with genuine concern, persevere through the struggle of prayer, and cultivate a compassionate heart before God.",
    "points": [
      {
        "heading": "Successful prayer calls for concern",
        "scripture": "Colossians 2:1; Colossians 1:3",
        "startSeconds": 1641,
        "explanation": "Paul's prayers for the church were unselfish and attentive to others' spiritual needs. Believers should likewise care for others in prayer."
      },
      {
        "heading": "Successful prayer calls for conflict",
        "scripture": "Colossians 2:1",
        "startSeconds": 1869,
        "explanation": "Paul's conflict pictures earnest, wrestling prayer. Believers should persist even when distractions, pressures and discouragement arise."
      },
      {
        "heading": "Successful prayer calls for compassion",
        "scripture": "Colossians 2:1; 1 John 3:22",
        "startSeconds": 2068,
        "explanation": "Paul prayed even for those he had not met. A tender heart in fellowship with God helps believers share others' burdens and pray compassionately."
      }
    ],
    "topics": [
      "Prayer",
      "Compassion",
      "Intercession",
      "Christian Living"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "slug": "the-old-man-is-dead-april-21-2024",
    "videoId": "-ZTbROFmDNs",
    "title": "The Old Man is Dead!",
    "scripture": "Romans 6:6–7",
    "scriptureBook": "Romans",
    "date": "2024-04-21",
    "duration": "PT1H15M15S",
    "sermonStart": 2191,
    "description": "Dr. Gary Jackson examines what Paul means when he says the believer's old man is crucified with Christ. Romans 6:6–7 illustrates the believer's purity before God, power to overcome sin and position of freedom from sin's dominion.",
    "points": [
      {
        "heading": "The believer's purity",
        "scripture": "Romans 6:6",
        "startSeconds": 2541,
        "explanation": "The believer's identification with Christ means that in God's sight the believer is holy and pure, even while facing the practical struggle against sin."
      },
      {
        "heading": "The believer's power",
        "scripture": "Romans 6:6; Colossians 3:3–5",
        "startSeconds": 3243,
        "explanation": "God empowers believers to refuse sin and overcome its domination rather than remaining slaves to it."
      },
      {
        "heading": "The believer's position",
        "scripture": "Romans 6:7",
        "startSeconds": 3638,
        "explanation": "The believer's standing in Christ is one of freedom from sin. Jackson distinguishes this position from the ongoing practical need to resist sin."
      }
    ],
    "topics": [
      "Sanctification",
      "Victory Over Sin",
      "Faith",
      "Christian Living"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "slug": "the-new-heaven-and-the-new-earth-part-iv-april-17-2024",
    "videoId": "_xIh9u_hwBM",
    "title": "The New Heaven and the New Earth (Part IV)",
    "scripture": "Revelation 21:2",
    "scriptureBook": "Revelation",
    "date": "2024-04-17",
    "duration": "PT57M54S",
    "sermonStart": 1343,
    "description": "In part four of his series, Dr. Gary Jackson studies the capital of the new heaven and the new earth described in Revelation 21:2. He examines the New Jerusalem as a real city, a new creation coming from God, prepared and adorned as a bride.",
    "points": [
      {
        "heading": "The capital is the New Jerusalem",
        "scripture": "Revelation 21:2, 16",
        "startSeconds": 1443,
        "explanation": "Jackson describes the New Jerusalem as an actual city and the capital of the eternal creation, rather than a name synonymous with all of heaven."
      },
      {
        "heading": "The capital is new",
        "scripture": "Revelation 21:2, 10",
        "startSeconds": 1795,
        "explanation": "The New Jerusalem does not belong to the old creation; it is part of God's new and eternal order."
      },
      {
        "heading": "The capital is coming down",
        "scripture": "Revelation 21:2",
        "startSeconds": 2075,
        "explanation": "John sees the city descending from God out of heaven; God is its architect and builder."
      },
      {
        "heading": "The capital is prepared",
        "scripture": "Revelation 21:2",
        "startSeconds": 2594,
        "explanation": "The description of the prepared bride points to the relationship of Christ and His people and their promised eternal future."
      },
      {
        "heading": "The capital is adorned",
        "scripture": "Revelation 21:2",
        "startSeconds": 2842,
        "explanation": "The city's bridal adornment portrays readiness and beauty as God's eternal purpose reaches its fulfillment."
      }
    ],
    "topics": [
      "Heaven",
      "Eternity",
      "New Jerusalem",
      "Bible Prophecy"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "slug": "for-his-bodys-sake-april-14-2024",
    "videoId": "D3OfPEezOSQ",
    "title": "For His Body's Sake",
    "scripture": "Colossians 1:24–29",
    "scriptureBook": "Colossians",
    "date": "2024-04-14",
    "duration": "PT51M49S",
    "sermonStart": 1343,
    "description": "Dr. Gary Jackson concludes Colossians 1 by describing the kind of pastor a church needs: one who serves sacrificially, proclaims God's Word and the mystery of Christ, teaches believers toward spiritual maturity, and labors in Christ's strength. He applies these responsibilities to the whole church as well.",
    "points": [
      {
        "heading": "Willing to suffer for others",
        "scripture": "Colossians 1:24",
        "startSeconds": 1657,
        "explanation": "Paul rejoices in serving Christ's body despite personal suffering. Pastoral service requires putting the needs of others ahead of personal comfort."
      },
      {
        "heading": "Called by God to proclaim His Word",
        "scripture": "Colossians 1:25; 2 Timothy 4:2",
        "startSeconds": 1978,
        "explanation": "The pastor receives a stewardship from God to preach the whole counsel of Scripture faithfully."
      },
      {
        "heading": "Share the mystery of God",
        "scripture": "Colossians 1:26–27",
        "startSeconds": 2179,
        "explanation": "The heart of the message is Christ in the believer, the hope of glory, and the gospel must be shared with others."
      },
      {
        "heading": "Preach, warn and teach every person",
        "scripture": "Colossians 1:28",
        "startSeconds": 2517,
        "explanation": "Preaching, warning and teaching aim at spiritual maturity in Christ rather than merely gaining information."
      },
      {
        "heading": "Labor and strive depending on Christ's power",
        "scripture": "Colossians 1:29",
        "startSeconds": 2653,
        "explanation": "Paul serves in the strength Christ supplies; the pastor and church members alike should labor together in dependence on Him."
      }
    ],
    "topics": [
      "Church",
      "Pastoral Ministry",
      "Service",
      "Christian Maturity"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "slug": "the-believer-is-buried-with-christ-by-baptism-april-14-2024",
    "videoId": "ZK1SiDB0mFE",
    "title": "The Believer Is Buried With Christ by Baptism",
    "scripture": "Romans 6:4–5",
    "scriptureBook": "Romans",
    "date": "2024-04-14",
    "sermonStart": 1792,
    "description": "Continuing the Sunday morning Romans series, Dr. Gary Jackson explains believers' baptism as a symbol of salvation already received, a memorial of Christ's death and resurrection, a prophecy of the believer's resurrection, and a picture of walking in newness of life.",
    "points": [
      {
        "heading": "Baptism is a symbol",
        "scripture": "Romans 6:4; 1 Peter 3:21",
        "startSeconds": 2201,
        "explanation": "Water baptism outwardly pictures identification with Christ and is not the means of obtaining salvation."
      },
      {
        "heading": "Baptism is a memorial",
        "scripture": "Romans 6:4",
        "startSeconds": 2768,
        "explanation": "The act of immersion and rising from the water reminds the church of Jesus Christ's death, burial and resurrection."
      },
      {
        "heading": "Baptism is a prophecy",
        "scripture": "Romans 6:5; 1 Thessalonians 4:13–18",
        "startSeconds": 2920,
        "explanation": "The likeness of Christ's resurrection points forward to the promised bodily resurrection of those who have died in Him."
      },
      {
        "heading": "Baptism is a picture",
        "scripture": "Romans 6:4–5",
        "startSeconds": 3211,
        "explanation": "The raised believer pictures the change Christ brings and the call to walk in newness of life."
      }
    ],
    "topics": [
      "Baptism",
      "Salvation",
      "Resurrection",
      "Christian Living"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "slug": "the-new-heaven-and-the-new-earth-part-iii-april-10-2024",
    "videoId": "kzuzmGVGgNw",
    "title": "The New Heaven and the New Earth (Part III)",
    "scripture": "Revelation 21:1",
    "scriptureBook": "Revelation",
    "date": "2024-04-10",
    "sermonStart": 1451,
    "description": "In the third part of his Wednesday evening study of the new heaven and the new earth, Dr. Gary Jackson considers its appearance in Revelation 21:1. John witnesses it in the vision, believers will witness it themselves, God's eternal creation is genuinely new, and the present sea will be no more.",
    "points": [
      {
        "heading": "The appearance was witnessed",
        "scripture": "Revelation 21:1; 20:11",
        "startSeconds": 1643,
        "explanation": "John saw the new creation in his God-given vision. The preacher also looks forward to believers witnessing and living in the new heaven and earth."
      },
      {
        "heading": "The appearance will be new",
        "scripture": "Revelation 21:1",
        "startSeconds": 2315,
        "explanation": "The new creation is not merely the next thing in chronological order; it will be different from the present heaven and earth."
      },
      {
        "heading": "There will no longer be any sea",
        "scripture": "Revelation 21:1",
        "startSeconds": 2691,
        "explanation": "John's description of a world without the sea distinguishes the new creation from the world we know now."
      }
    ],
    "topics": [
      "Heaven",
      "Eternity",
      "Bible Prophecy",
      "Revelation"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "videoId": "1asF59DsJ8Y",
    "slug": "the-secret-to-peace-april-7-2024",
    "title": "The Secret to Peace",
    "scripture": "Colossians 1:20–23",
    "scriptureBook": "Colossians",
    "date": "2024-04-07",
    "duration": "PT1H18M22S",
    "sermonStart": 1716,
    "description": "Dr. Gary Jackson studies five aspects of reconciliation in Colossians 1:20–23. He teaches that peace with God comes through Christ's cross, and that reconciliation produces holiness, steadfast faith and a responsibility to share the gospel.",
    "points": [
      {
        "heading": "The plan of reconciliation",
        "scripture": "Colossians 1:20",
        "startSeconds": 2275,
        "explanation": "Christ makes peace through the blood of His cross, restoring harmony with God for those who believe; Jackson distinguishes reconciliation from universal salvation."
      },
      {
        "heading": "The people of reconciliation",
        "scripture": "Colossians 1:21",
        "startSeconds": 2490,
        "explanation": "Before salvation people are alienated from God; through Christ they are reconciled to Him."
      },
      {
        "heading": "The purpose of reconciliation",
        "scripture": "Colossians 1:22",
        "startSeconds": 2654,
        "explanation": "Christ's death makes possible the believer's standing holy, blameless and without reproach before God."
      },
      {
        "heading": "The proof of reconciliation",
        "scripture": "Colossians 1:23",
        "startSeconds": 2834,
        "explanation": "Continuing in the faith, grounded in the gospel's hope, gives evidence of reconciliation already received."
      },
      {
        "heading": "The preaching of reconciliation",
        "scripture": "Colossians 1:23",
        "startSeconds": 3202,
        "explanation": "Those who have received peace with God are called to proclaim the same gospel to every person."
      }
    ],
    "topics": [
      "Peace",
      "Salvation",
      "Reconciliation",
      "Gospel"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "videoId": "-XMw5_cweLA",
    "slug": "positional-and-practical-sanctification-april-7-2024",
    "title": "Positional and Practical Sanctification",
    "scripture": "Romans 6:1–3",
    "scriptureBook": "Romans",
    "date": "2024-04-07",
    "sermonStart": 1844,
    "description": "Dr. Gary Jackson explains the difference between the believer's standing in Christ at salvation and the ongoing practice of holiness. Romans 6:1–3 teaches that grace does not excuse continuing in sin, that believers are dead to sin, and that spiritual baptism identifies them with Christ in His death.",
    "points": [
      {
        "heading": "Positional sanctification does not permit continuing in sin",
        "scripture": "Romans 6:1–2",
        "startSeconds": 2847,
        "explanation": "Paul rejects the idea that God's grace gives believers permission to persist in sin. Salvation should lead to changed daily conduct."
      },
      {
        "heading": "Positional sanctification means the believer is dead to sin",
        "scripture": "Romans 6:2",
        "startSeconds": 3406,
        "explanation": "The believer's standing in Christ means sin no longer has its former dominion; Christians must pursue practical holiness."
      },
      {
        "heading": "Positional sanctification means being baptized into Christ",
        "scripture": "Romans 6:3–4",
        "startSeconds": 3768,
        "explanation": "Jackson distinguishes spiritual identification with Christ at salvation from the water baptism that pictures it."
      }
    ],
    "topics": [
      "Sanctification",
      "Salvation",
      "Baptism",
      "Christian Living"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "videoId": "8l9bSsNmJNM",
    "slug": "the-new-heaven-and-the-new-earth-part-ii-april-3-2024",
    "title": "The New Heaven and the New Earth (Part II)",
    "scripture": "Revelation 21:1",
    "scriptureBook": "Revelation",
    "date": "2024-04-03",
    "sermonStart": 1412,
    "description": "Continuing his study of the importance of the new heaven and new earth, Dr. Gary Jackson develops three further points: the frequent biblical references to heaven, heaven as a real place, and the activities believers anticipate there.",
    "points": [
      {
        "heading": "Heaven is referred to often in Scripture",
        "scripture": "Revelation 21:1; 2 Corinthians 12:2; Genesis 1:20",
        "startSeconds": 1601,
        "explanation": "Jackson examines the Bible's use of heaven for the atmosphere, the celestial heavens and the third heaven."
      },
      {
        "heading": "Heaven is an actual place",
        "scripture": "Genesis 5:24; 2 Kings 2:11; Luke 23:43; 2 Corinthians 5:8",
        "startSeconds": 2072,
        "explanation": "The biblical accounts of Enoch and Elijah and promises to believers describe a real destination rather than a mere state of mind."
      },
      {
        "heading": "Heaven is a place of activities",
        "scripture": "Revelation 14:3; 15:3; 1 Corinthians 13:9–10",
        "startSeconds": 2678,
        "explanation": "The preacher describes singing, service and learning as part of the believer's anticipated life with the Lord."
      }
    ],
    "topics": [
      "Heaven",
      "Eternity",
      "Bible Prophecy",
      "Revelation"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "videoId": "5NzDbQ4OTS0",
    "slug": "the-power-of-the-resurrection-march-31-2024",
    "title": "The Power of the Resurrection",
    "scripture": "Philippians 3:10; Mark 15:33–16:11",
    "scriptureBook": "Philippians",
    "date": "2024-03-31",
    "duration": "PT1H21M32S",
    "sermonStart": 2554,
    "description": "In this Easter Sunday message, Dr. Gary Jackson begins with Paul's desire to know Christ and the power of His resurrection. He follows Mark's account of Christ's death, burial and resurrection, emphasizing the real historical events and the transforming power of Christ for believers today.",
    "points": [
      {
        "heading": "Resurrection power in Christ's death",
        "scripture": "Mark 15:33–39",
        "startSeconds": 3088,
        "explanation": "The preacher emphasizes that Christ truly died, that the witnesses testify to His death, and that the cross accomplishes what sinners could not accomplish for themselves."
      },
      {
        "heading": "Resurrection power in Christ's burial",
        "scripture": "Mark 15:43–47",
        "startSeconds": 3510,
        "explanation": "Joseph of Arimathea received and buried Christ's body; the burial is part of the actual gospel events."
      },
      {
        "heading": "Resurrection power in Christ's resurrection",
        "scripture": "Mark 16:1–11; Philippians 3:10",
        "startSeconds": 3904,
        "explanation": "The empty tomb and the message that Jesus rose show His victory over death. Jackson calls listeners to trust Christ and experience His transforming power."
      }
    ],
    "topics": [
      "Easter",
      "Resurrection",
      "Salvation",
      "Gospel"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "videoId": "QI67b0BfUK8",
    "slug": "the-new-heaven-and-the-new-earth-part-i-march-27-2024",
    "title": "The New Heaven and the New Earth (Part I)",
    "scripture": "Revelation 21:1",
    "scriptureBook": "Revelation",
    "date": "2024-03-27",
    "sermonStart": 1337,
    "description": "Dr. Gary Jackson introduces the importance of the new heaven and the new earth in Revelation 21:1. He encourages believers to focus on heaven, recognize its vital importance to their eternal destiny, and allow the hope of heaven to influence daily conduct and witness.",
    "points": [
      {
        "heading": "Heaven is to be our focus",
        "scripture": "Philippians 3:20; James 4:4",
        "startSeconds": 1626,
        "explanation": "Believers belong to heaven and are called to direct their affections and priorities toward eternal rather than merely worldly things."
      },
      {
        "heading": "Heaven is vital",
        "scripture": "John 14:1–3; Hebrews 12:23; Philippians 4:3",
        "startSeconds": 2128,
        "explanation": "The believer's eternal home, heavenly Father, Savior and fellow believers are bound up with the promise of heaven."
      },
      {
        "heading": "Heaven is a powerful influence",
        "scripture": "1 John 3:3; 2 Peter 3:14",
        "startSeconds": 2811,
        "explanation": "A longing for heaven encourages purity and faithfulness and shapes the believer's witness to the people around them."
      }
    ],
    "topics": [
      "Heaven",
      "Eternity",
      "Christian Living",
      "Bible Prophecy"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "videoId": "ip9XSBQLjhg",
    "slug": "christ-is-the-head-of-the-church-march-24-2024",
    "title": "Christ Is the Head of the Church",
    "scripture": "Colossians 1:18–19",
    "scriptureBook": "Colossians",
    "date": "2024-03-24",
    "sermonStart": 1536,
    "description": "Dr. Gary Jackson examines Colossians 1:18–19 and four reasons Jesus Christ is the head of His church: He is its beginning, the firstborn from the dead, preeminent in all things, and the fullness of God. He calls believers to give Christ His rightful place in church and personal life.",
    "points": [
      {
        "heading": "Christ is the beginning of the church",
        "scripture": "Colossians 1:18; Matthew 16:18",
        "startSeconds": 1782,
        "explanation": "Jesus is the originator and foundation of His church. Human leaders serve under Christ's authority."
      },
      {
        "heading": "Christ is the firstborn from the dead",
        "scripture": "Colossians 1:18",
        "startSeconds": 2047,
        "explanation": "Christ's resurrection establishes His victory and His place as the firstborn from the dead."
      },
      {
        "heading": "Christ is preeminent",
        "scripture": "Colossians 1:18",
        "startSeconds": 2339,
        "explanation": "Christ deserves first place in the church and in every area of the believer's life."
      },
      {
        "heading": "Christ is the fullness of God",
        "scripture": "Colossians 1:19",
        "startSeconds": 2717,
        "explanation": "The Father's fullness dwells in Christ permanently; Christ's deity is the foundation for His rightful authority."
      }
    ],
    "topics": [
      "Jesus Christ",
      "Church",
      "Resurrection",
      "Christology"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "videoId": "VNoBF16kD2Y",
    "slug": "by-one-man-sin-entered-the-world-by-another-redemption-march-24-2024",
    "title": "By One Man Sin Entered the World, by Another Redemption",
    "scripture": "Romans 5:13–21",
    "scriptureBook": "Romans",
    "date": "2024-03-24",
    "duration": "PT55M3S",
    "sermonStart": 782,
    "description": "In his Rubies from Romans series, Dr. Gary Jackson contrasts Adam, through whom sin and death entered the world, with Jesus Christ, through whom God offers justification, life and hope. Five contrasts from Romans 5 explain the grace available in Christ and the call to receive His free gift.",
    "points": [
      {
        "heading": "By Adam was an offense; by Christ was a free gift",
        "scripture": "Romans 5:15",
        "startSeconds": 1284,
        "explanation": "Adam's offense brought death, while God offers salvation freely through Jesus Christ."
      },
      {
        "heading": "By Adam was condemnation; by Christ was justification",
        "scripture": "Romans 5:16",
        "startSeconds": 1561,
        "explanation": "Christ's finished work provides the righteousness that sinners cannot achieve for themselves."
      },
      {
        "heading": "By Adam was death; by Christ is life",
        "scripture": "Romans 5:17–18; 2 Corinthians 5:17",
        "startSeconds": 1860,
        "explanation": "The death brought by Adam is contrasted with eternal life and a new life in Christ."
      },
      {
        "heading": "By Adam was disobedience; by Christ is obedience",
        "scripture": "Romans 5:19; John 17:4",
        "startSeconds": 2152,
        "explanation": "Jesus obeyed the Father and finished His work so that sinners could be made righteous."
      },
      {
        "heading": "By Adam was hopelessness; by Christ there is hope",
        "scripture": "Romans 5:20–21",
        "startSeconds": 2617,
        "explanation": "God's grace abounds over sin and gives hope of eternal life to those who trust Christ."
      }
    ],
    "topics": [
      "Salvation",
      "Grace",
      "Justification",
      "Romans"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "videoId": "uRzgVqwZkbI",
    "slug": "the-last-judgment-part-iii-march-20-2024",
    "title": "The Last Judgment (Part III)",
    "scripture": "Revelation 20:14–15",
    "scriptureBook": "Revelation",
    "date": "2024-03-20",
    "duration": "PT1H7M33S",
    "sermonStart": 1499,
    "description": "In the third message on the great white throne judgment, Dr. Gary Jackson concludes his study of Revelation 20 with the tragedy, test and torment of the final judgment. He emphasizes the urgency of trusting Jesus Christ for salvation.",
    "points": [
      {
        "heading": "The last judgment's tragedy",
        "scripture": "Revelation 20:14",
        "startSeconds": 1740,
        "explanation": "Death and hell are cast into the lake of fire; Jackson calls this the second death and explains how Christ's sacrifice gives believers deliverance."
      },
      {
        "heading": "The last judgment's test",
        "scripture": "Revelation 20:15",
        "startSeconds": 2400,
        "explanation": "The decisive question is whether a person's name is written in the book of life."
      },
      {
        "heading": "The last judgment's torment",
        "scripture": "Revelation 20:15; Matthew 10:28; Mark 9:43–47",
        "startSeconds": 2663,
        "explanation": "Jackson contrasts the biblical descriptions of Hades and the final lake of fire and urges listeners to receive Christ."
      }
    ],
    "topics": [
      "Judgment",
      "Bible Prophecy",
      "Salvation",
      "Revelation"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "videoId": "ZD1-hAsy0hA",
    "slug": "sin-is-the-cause-of-death-march-17-2024",
    "title": "Sin Is the Cause of Death",
    "scripture": "Romans 5:12",
    "scriptureBook": "Romans",
    "date": "2024-03-17",
    "duration": "PT1H19M31S",
    "sermonStart": 2164,
    "description": "Why must everyone die? Dr. Gary Jackson explains Paul's three arguments in Romans 5:12 about sin entering through Adam, death entering through sin, and death spreading to humanity. He distinguishes spiritual, physical and eternal death and presents salvation in Jesus Christ.",
    "points": [
      {
        "heading": "Sin entered the world through one man",
        "scripture": "Romans 5:12; Genesis 2:15–17",
        "startSeconds": 2639,
        "explanation": "Paul traces human sin to Adam's disobedience and explains humanity's fallen nature."
      },
      {
        "heading": "Death entered the world through sin",
        "scripture": "Romans 5:12; Genesis 3:4; Romans 6:23",
        "startSeconds": 3421,
        "explanation": "Jackson explains the consequence of sin and distinguishes spiritual, physical and eternal death."
      },
      {
        "heading": "Death spread to all because all have sinned",
        "scripture": "Romans 5:12",
        "startSeconds": 4097,
        "explanation": "The preacher explains Paul's argument that death has passed to humanity, making Christ's salvation essential."
      }
    ],
    "topics": [
      "Sin",
      "Salvation",
      "Death",
      "Romans"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "videoId": "7nwftUdIFB0",
    "slug": "the-last-judgment-part-ii-march-13-2024",
    "title": "The Last Judgment (Part II)",
    "scripture": "Revelation 20:12–13",
    "scriptureBook": "Revelation",
    "date": "2024-03-13",
    "duration": "PT1H12M19S",
    "sermonStart": 1842,
    "description": "In part two of his study of the great white throne judgment, Dr. Gary Jackson examines those who appear at the judgment, the testimony of the books, and the turnout described in Revelation 20:12–13. He urges listeners to be certain of salvation through Christ.",
    "points": [
      {
        "heading": "The last judgment's throngs",
        "scripture": "Revelation 20:12",
        "startSeconds": 2120,
        "explanation": "Jackson identifies the dead, small and great, as the throng appearing before God and explains the sequence of resurrection and judgment."
      },
      {
        "heading": "The last judgment's testimony",
        "scripture": "Revelation 20:12–13; John 12:48",
        "startSeconds": 2749,
        "explanation": "The books provide the testimony of judgment; the preacher discusses God's Word, the record of works and the book of life."
      },
      {
        "heading": "The last judgment's turnout",
        "scripture": "Revelation 20:13",
        "startSeconds": 3507,
        "explanation": "The sea, death and hell give up their dead for judgment. Jackson stresses that no one can avoid the accountability described in the passage."
      }
    ],
    "topics": [
      "Judgment",
      "Bible Prophecy",
      "Resurrection",
      "Revelation"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "videoId": "zzv8LlgZz-s",
    "slug": "looking-for-success-in-all-the-wrong-places-march-10-2024",
    "title": "Looking for Success in All the Wrong Places",
    "scripture": "Colossians 1:18",
    "scriptureBook": "Colossians",
    "date": "2024-03-10",
    "duration": "PT58M57S",
    "sermonStart": 1525,
    "description": "True spiritual success begins by giving Jesus Christ preeminence. Dr. Gary Jackson examines the city of Colossae, the church established there and the false teaching threatening it. His challenge is to give Christ first place instead of seeking spiritual success through worldly or man-made ideas.",
    "points": [
      {
        "heading": "The city",
        "scripture": "Colossians 4:13–16",
        "startSeconds": 1897,
        "explanation": "Jackson introduces Colossae and its neighboring cities as the setting of Paul's letter."
      },
      {
        "heading": "The church",
        "scripture": "Colossians 1:4–9; 4:17",
        "startSeconds": 2298,
        "explanation": "The church's development illustrates what God can do through willing servants who put Christ first."
      },
      {
        "heading": "The crisis",
        "scripture": "Colossians 2:3, 8, 16–22",
        "startSeconds": 2766,
        "explanation": "False teaching threatened Christ's preeminence. Jackson points to Paul's warnings about worldly philosophy, purported knowledge and human religious requirements."
      }
    ],
    "topics": [
      "Christian Living",
      "Christ",
      "Church",
      "Colossians"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "videoId": "1uEEnJ3kwlM",
    "slug": "the-benefits-of-salvation-part-iii-march-10-2024",
    "title": "The Benefits of Salvation (Part III)",
    "scripture": "Romans 5:6–11",
    "scriptureBook": "Romans",
    "date": "2024-03-10",
    "duration": "PT1H21M3S",
    "sermonStart": 2521,
    "description": "What benefits can Christians experience now because they are saved? In part three of his study of Romans 5, Dr. Gary Jackson continues the outline with God's strength, deliverance and joy. The message emphasizes Christ's sacrifice for sinners and the joy available even amid trials.",
    "points": [
      {
        "heading": "The strength of God",
        "scripture": "Romans 5:6–8",
        "startSeconds": 2972,
        "explanation": "Sinners are unable to save themselves. Christ died for the ungodly, and faith in Him is counted for righteousness."
      },
      {
        "heading": "The deliverance of God",
        "scripture": "Romans 5:9–10",
        "startSeconds": 3386,
        "explanation": "Through Christ's death and life believers are reconciled to God and delivered from the coming wrath."
      },
      {
        "heading": "The joy of God",
        "scripture": "Romans 5:11",
        "startSeconds": 3872,
        "explanation": "Because believers have received atonement through Christ, they can rejoice in God through the difficulties of daily life."
      }
    ],
    "topics": [
      "Salvation",
      "Joy",
      "Grace",
      "Romans"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "videoId": "RkmI7Sv90uI",
    "title": "The Last Judgment (Part I)",
    "slug": "the-last-judgment-part-i-march-6-2024",
    "date": "2024-03-06",
    "scripture": "Revelation 20:11",
    "scriptureBook": "Revelation",
    "sermonStart": 1683,
    "description": "In the first message on the Great White Throne judgment, Dr. Gary Jackson considers the throne, the Judge and the time of the final judgment. He stresses the urgency of trusting Christ as Savior.",
    "points": [
      {
        "heading": "The last judgment's throne",
        "scripture": "Revelation 20:11",
        "startSeconds": 1872,
        "explanation": "The great white throne represents the final courtroom of divine judgment."
      },
      {
        "heading": "The last judgment's Judge",
        "scripture": "Revelation 20:11; John 5:27–29",
        "startSeconds": 2223,
        "explanation": "Christ has authority to judge; heaven and earth flee from His presence."
      },
      {
        "heading": "The last judgment's time",
        "scripture": "Revelation 20:2–11",
        "startSeconds": 3046,
        "explanation": "Jackson places the final judgment after the millennial kingdom, explaining the future destruction of the present creation."
      }
    ],
    "topics": [
      "Revelation",
      "Judgment",
      "Salvation"
    ]
  },
  {
    "speaker": "Dr. Doug Jackson",
    "speakerRole": "Guest Pastor",
    "videoId": "uxXFamhSH84",
    "title": "Pick Up the Towel",
    "slug": "pick-up-the-towel-march-3-2024",
    "date": "2024-03-03",
    "scripture": "John 13:1–17",
    "scriptureBook": "John",
    "sermonStart": 1980,
    "description": "During Liberty's car show service, guest pastor Dr. Doug Jackson uses Jesus washing the disciples' feet to teach that Christianity is about serving rather than being served. He challenges believers to pick up the towel through love, Christ's example and obedience.",
    "points": [
      {
        "heading": "Because of the passion",
        "scripture": "John 13:1",
        "startSeconds": 2428,
        "explanation": "Christ's love for His disciples motivates believers to love and serve others."
      },
      {
        "heading": "Because of the pattern",
        "scripture": "John 13:15–16",
        "startSeconds": 3032,
        "explanation": "Jesus gives His disciples an example of humble service, not a quest for position."
      },
      {
        "heading": "Because of the promise",
        "scripture": "John 13:17",
        "startSeconds": 3307,
        "explanation": "Christ promises joy to those who put His teaching into practice through obedience and service."
      }
    ],
    "topics": [
      "Service",
      "Humility",
      "Christian Living",
      "John"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "videoId": "ky83fsdt8Mc",
    "title": "The Final Rebellion (Part II)",
    "slug": "the-final-rebellion-part-ii-february-28-2024",
    "date": "2024-02-28",
    "scripture": "Revelation 20:9–10",
    "scriptureBook": "Revelation",
    "sermonStart": 1952,
    "description": "Continuing his Wednesday study of Revelation, Dr. Gary Jackson examines the place and plight of the final rebellion. The passage depicts God's ultimate victory over Satan and the permanence of the judgment; Jackson urges hearers to trust Christ.",
    "points": [
      {
        "heading": "The final rebellion's place",
        "scripture": "Revelation 20:9",
        "startSeconds": 2278,
        "explanation": "The rebellion surrounds the camp of the saints and the beloved city, which Jackson identifies with Jerusalem."
      },
      {
        "heading": "The final rebellion's plight",
        "scripture": "Revelation 20:9–10",
        "startSeconds": 3077,
        "explanation": "God ends the rebellion, and Satan is cast into the lake of fire. Jackson contrasts eternal judgment with salvation in Christ."
      }
    ],
    "topics": [
      "Revelation",
      "Judgment",
      "Salvation"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "videoId": "Ye7z9VpJOEM",
    "title": "The Benefits of Salvation (Part II)",
    "slug": "the-benefits-of-salvation-part-ii-february-25-2024",
    "date": "2024-02-25",
    "scripture": "Romans 5:3–8",
    "scriptureBook": "Romans",
    "sermonStart": 2505,
    "description": "In his Rubies from Romans series, Dr. Gary Jackson continues the benefits of salvation with the care of God and the love of God. He encourages Christians to trust God in trials and remember the love shown at the cross.",
    "points": [
      {
        "heading": "The care of God",
        "scripture": "Romans 5:3–5",
        "startSeconds": 3017,
        "explanation": "God uses tribulation to build patience, experience and hope; His care encourages believers through pressures."
      },
      {
        "heading": "The love of God",
        "scripture": "Romans 5:5–8",
        "startSeconds": 4114,
        "explanation": "God makes His love real by the Holy Spirit, and Christ's death for sinners demonstrates the love that believers receive."
      }
    ],
    "topics": [
      "Salvation",
      "Christian Living",
      "Romans",
      "Love of God"
    ]
  },
  {
    "videoId": "LtRpVipu3pA",
    "title": "Is Someone on Your Heart?",
    "slug": "is-someone-on-your-heart-february-20-2024",
    "date": "2024-02-20",
    "speaker": "Dr. Alton Beal",
    "speakerRole": "Guest Evangelist",
    "scripture": "Romans 10:1",
    "scriptureBook": "Romans",
    "sermonStart": 1755,
    "description": "During Liberty's revival meeting, guest evangelist Dr. Alton Beal asks believers whether they are burdened for someone who needs Christ. Using Paul's prayer for Israel, he urges Christians to pray persistently for the salvation of those closest to them.",
    "points": [
      {
        "heading": "Family",
        "scripture": "Romans 10:1",
        "startSeconds": 2284,
        "explanation": "Paul speaks to his spiritual family about his desire for the salvation of his physical family, Israel."
      },
      {
        "heading": "Feeling",
        "scripture": "Romans 10:1",
        "startSeconds": 2770,
        "explanation": "Christians should have a genuine heart burden and prayerful concern for those who need Christ."
      },
      {
        "heading": "Focus",
        "scripture": "Romans 10:1",
        "startSeconds": 3613,
        "explanation": "Paul's priority is that people might be saved; Beal urges believers to pray for spiritual needs and continue witnessing."
      }
    ],
    "topics": [
      "Prayer",
      "Evangelism",
      "Salvation",
      "Romans"
    ]
  },
  {
    "videoId": "iC3M9SVs01I",
    "title": "Are You Ready to Meet God?",
    "slug": "are-you-ready-to-meet-god-february-18-2024",
    "date": "2024-02-18",
    "speaker": "Dr. Alton Beal",
    "speakerRole": "Guest Evangelist",
    "scripture": "2 Timothy 4:6–8",
    "scriptureBook": "2 Timothy",
    "sermonStart": 2213,
    "description": "At Liberty's revival morning service, Dr. Alton Beal explores Paul's confidence as he looks toward eternity. He considers readiness to meet God, the record of Paul's faithful service and the reward awaiting those who love Christ's appearing.",
    "points": [
      {
        "heading": "Paul's readiness",
        "scripture": "2 Timothy 4:6",
        "startSeconds": 2631,
        "explanation": "Paul was ready for his departure because he knew Christ and lived for Him; Beal calls listeners to be ready through salvation."
      },
      {
        "heading": "Paul's report",
        "scripture": "2 Timothy 4:7",
        "startSeconds": 3360,
        "explanation": "Paul could look back on a good fight, a completed course and a faith kept, challenging believers to live for the Lord."
      },
      {
        "heading": "Paul's reward",
        "scripture": "2 Timothy 4:8",
        "startSeconds": 3663,
        "explanation": "Paul looks ahead to the crown of righteousness promised by the Lord to those who love His appearing."
      }
    ],
    "topics": [
      "Salvation",
      "Faithfulness",
      "Eternal Life",
      "2 Timothy"
    ]
  },
  {
    "videoId": "H4kMwmGHSBc",
    "title": "The Final Rebellion (Part I)",
    "slug": "the-final-rebellion-part-i-february-14-2024",
    "date": "2024-02-14",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Revelation 20:7–10",
    "scriptureBook": "Revelation",
    "sermonStart": 1957,
    "description": "In the first part of his Wednesday night study of the final rebellion, Dr. Gary Jackson reviews what leads up to Revelation 20:7–8 and examines the participants and proportion of the rebellion described there.",
    "points": [
      {
        "heading": "The final rebellion's participants",
        "scripture": "Revelation 20:7–8",
        "startSeconds": 2701,
        "explanation": "Jackson describes Satan's release after the thousand years and his deception of the nations."
      },
      {
        "heading": "The final rebellion's proportion",
        "scripture": "Revelation 20:8",
        "startSeconds": 3482,
        "explanation": "The multitude is described as the sand of the sea, yet God knows those who join the rebellion."
      }
    ],
    "topics": [
      "Revelation",
      "Prophecy",
      "Salvation"
    ]
  },
  {
    "videoId": "_PpXA54Z-j8",
    "title": "Thanksgiving Is Giving Thanks Continuously",
    "slug": "thanksgiving-is-giving-thanks-continuously-february-11-2024",
    "date": "2024-02-11",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Colossians 1:12–14",
    "scriptureBook": "Colossians",
    "sermonStart": 2284,
    "description": "Continuing his study of spiritual success in Colossians, Dr. Gary Jackson explains why Christians should give thanks continually. He highlights four reasons for gratitude in the blessings of salvation.",
    "points": [
      {
        "heading": "Give thanks for our inheritance",
        "scripture": "Colossians 1:12",
        "startSeconds": 2529,
        "explanation": "Through Christ, God makes believers fit to share the inheritance of the saints."
      },
      {
        "heading": "Give thanks for deliverance from darkness",
        "scripture": "Colossians 1:13",
        "startSeconds": 2975,
        "explanation": "Salvation delivers believers from the power of darkness."
      },
      {
        "heading": "Give thanks for being translated into the Son's kingdom",
        "scripture": "Colossians 1:13",
        "startSeconds": 3151,
        "explanation": "Believers belong to Christ's kingdom and no longer belong to the kingdom of darkness."
      },
      {
        "heading": "Give thanks for our redemption through His blood",
        "scripture": "Colossians 1:14",
        "startSeconds": 3351,
        "explanation": "Christ paid the price of redemption, bringing freedom and forgiveness of sins."
      }
    ],
    "topics": [
      "Thanksgiving",
      "Salvation",
      "Christian Living",
      "Colossians"
    ]
  },
  {
    "videoId": "Zk8Xc5SXunc",
    "title": "The Benefits of Salvation (Part I)",
    "slug": "the-benefits-of-salvation-part-i-february-11-2024",
    "date": "2024-02-11",
    "scripture": "Romans 5:1–2",
    "scriptureBook": "Romans",
    "sermonStart": 2294,
    "duration": "PT1H19M10S",
    "description": "Dr. Gary Jackson begins his study of the blessings of salvation in Romans 5. He explains that justification by faith brings peace with God, access to God and the confident hope of glory.",
    "points": [
      {
        "heading": "Peace with God",
        "scripture": "Romans 5:1",
        "startSeconds": 2763,
        "explanation": "Through faith in Jesus Christ, believers are justified and reconciled to God; their standing rests on Christ's righteousness rather than their own works."
      },
      {
        "heading": "Access to God",
        "scripture": "Romans 5:2",
        "startSeconds": 3455,
        "explanation": "Christ brings believers into God's presence and gives them access by faith to the grace in which they stand."
      },
      {
        "heading": "The hope of God",
        "scripture": "Romans 5:2",
        "startSeconds": 3844,
        "explanation": "The believer can rejoice in confident expectation of glory and trust the Lord with the future."
      }
    ],
    "topics": [
      "Salvation",
      "Faith",
      "Hope",
      "Romans"
    ],
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor"
  },
  {
    "videoId": "K87ipTAoIrs",
    "title": "The Saints of God Will Reign",
    "slug": "the-saints-of-god-will-reign-february-7-2024",
    "date": "2024-02-07",
    "scripture": "Revelation 20:4–6",
    "scriptureBook": "Revelation",
    "sermonStart": 1807,
    "duration": "PT1H1M41S",
    "description": "Continuing his Wednesday evening study of Revelation, Dr. Gary Jackson teaches about the reign of the saints with Christ, the first resurrection and the blessings of those who belong to Him.",
    "points": [
      {
        "heading": "The saints will reign on royal thrones",
        "scripture": "Revelation 20:4",
        "startSeconds": 2106,
        "explanation": "Jackson explains the authority and responsibility associated with the thrones and encourages faithful service to the Lord now."
      },
      {
        "heading": "The saints will reign after the first resurrection",
        "scripture": "Revelation 20:5–6",
        "startSeconds": 2669,
        "explanation": "He distinguishes the resurrection of believers from the later resurrection and urges listeners to know Christ as Savior."
      },
      {
        "heading": "The saints will reign rapturously",
        "scripture": "Revelation 20:6",
        "startSeconds": 3031,
        "explanation": "The second death has no power over Christ's people, who are described as priests of God and Christ and will reign with Him."
      }
    ],
    "topics": [
      "Revelation",
      "Prophecy",
      "Resurrection",
      "Faithfulness"
    ],
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor"
  },
  {
    "videoId": "9DhiPXxqYBI",
    "title": "Praying for Success for the New Year",
    "slug": "praying-for-success-for-the-new-year-february-4-2024",
    "date": "2024-02-04",
    "scripture": "Colossians 1:9–11",
    "scriptureBook": "Colossians",
    "sermonStart": 1705,
    "description": "In his Sunday evening study of Colossians, Dr. Gary Jackson looks at Paul's prayer for spiritual success. He encourages believers to pray for knowledge of God's will, a life that pleases the Lord and strength from God's power.",
    "points": [
      {
        "heading": "Be filled with the knowledge of God's will",
        "scripture": "Colossians 1:9",
        "startSeconds": 2205,
        "explanation": "Paul prays that believers will know God's will with wisdom and spiritual understanding, rather than being deceived by false teaching."
      },
      {
        "heading": "Walk worthy of the Lord unto all pleasing",
        "scripture": "Colossians 1:10",
        "startSeconds": 2448,
        "explanation": "A spiritual walk is the believer's everyday life, marked by fruitful good works, growing knowledge of God and a continual attitude of prayer."
      },
      {
        "heading": "Be strengthened according to His glorious power",
        "scripture": "Colossians 1:11",
        "startSeconds": 2758,
        "explanation": "Paul prays for God's strength to produce patience, longsuffering and joyfulness; Christians need divine power rather than relying on themselves."
      }
    ],
    "topics": [
      "Prayer",
      "Christian Living",
      "God's Will",
      "Colossians"
    ],
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor"
  },
  {
    "videoId": "lMixc7sSPk0",
    "title": "Abraham's Faith",
    "slug": "abrahams-faith-february-4-2024",
    "date": "2024-02-04",
    "scripture": "Romans 4:18–25",
    "scriptureBook": "Romans",
    "sermonStart": 2325,
    "duration": "PT1H28M39S",
    "description": "Dr. Gary Jackson explains that Abraham was justified by faith, not by works. He relates Abraham's trust in God's promise to salvation through the death and resurrection of Jesus Christ and urges believers to leave a legacy of faith.",
    "points": [
      {
        "heading": "Abraham's faith was in what God said",
        "scripture": "Romans 4:18–21",
        "startSeconds": 3079,
        "explanation": "Abraham trusted God's promise even when circumstances seemed impossible. Jackson connects biblical faith to trusting the Lord's word."
      },
      {
        "heading": "Abraham's faith was counted as righteousness",
        "scripture": "Romans 4:22",
        "startSeconds": 3762,
        "explanation": "God credited righteousness to Abraham on the basis of faith; the preacher explains imputation and the believer's standing before God."
      },
      {
        "heading": "Abraham's faith was an example",
        "scripture": "Romans 4:23–25",
        "startSeconds": 4471,
        "explanation": "Abraham's example was recorded for later believers, who look to the crucified and risen Christ and should leave an example of faith for others."
      }
    ],
    "topics": [
      "Faith",
      "Salvation",
      "Justification",
      "Romans"
    ],
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor"
  },
  {
    "videoId": "w53WsqZTyNY",
    "title": "Faithful Brethren",
    "slug": "faithful-brethren-january-21-2024",
    "date": "2024-01-21",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Colossians 1:2–8",
    "scriptureBook": "Colossians",
    "sermonStart": 1658,
    "duration": "PT1H3M14S",
    "description": "Dr. Gary Jackson follows his study of the couplets in Colossians 1 with four marks of faithful believers. He explains how hearing the gospel, believing in Christ, discipleship and spiritual fruit lead to a life of faithfulness.",
    "points": [
      {
        "heading": "The faithful brethren heard the gospel",
        "scripture": "Colossians 1:5–7",
        "startSeconds": 1951,
        "explanation": "The good news of Christ is the word of truth and the message of God's grace for the world."
      },
      {
        "heading": "The faithful brethren believed in Jesus Christ",
        "scripture": "Colossians 1:4",
        "startSeconds": 2631,
        "explanation": "The gospel calls for personal faith in Jesus Christ, not merely hearing its message."
      },
      {
        "heading": "The faithful brethren were discipled",
        "scripture": "Colossians 1:7",
        "startSeconds": 2815,
        "explanation": "Epaphras is presented as a faithful minister who taught the believers, illustrating the importance of discipleship."
      },
      {
        "heading": "The faithful brethren became fruitful",
        "scripture": "Colossians 1:6–8",
        "startSeconds": 3113,
        "explanation": "As the gospel bears fruit in a believer's life, love and faithfulness become visible. Jackson challenges the church to bear spiritual fruit."
      }
    ],
    "topics": [
      "Faithfulness",
      "Gospel",
      "Discipleship",
      "Christian living"
    ]
  },
  {
    "videoId": "xIZBmVQr_U4",
    "title": "Those Who Are Saved by Faith Are Blessed",
    "slug": "those-who-are-saved-by-faith-are-blessed-january-21-2024",
    "date": "2024-01-21",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Romans 4:6–8",
    "scriptureBook": "Romans",
    "sermonStart": 2161,
    "duration": "PT1H11M15S",
    "description": "In his Rubies from Romans series, Dr. Gary Jackson explains the blessedness Paul describes through David's testimony: sins forgiven without works, sins covered, and sin not imputed against the believer.",
    "points": [
      {
        "heading": "Their sins are forgiven without works",
        "scripture": "Romans 4:6–7",
        "startSeconds": 2601,
        "explanation": "God credits righteousness to the believer through faith rather than human effort."
      },
      {
        "heading": "Their sins are covered",
        "scripture": "Romans 4:7",
        "startSeconds": 2937,
        "explanation": "David's testimony illustrates the forgiveness given by God, which Jackson connects to trusting in Christ."
      },
      {
        "heading": "Their sins are not imputed against them",
        "scripture": "Romans 4:8",
        "startSeconds": 3503,
        "explanation": "The believer's sin is not credited against his account; Jackson relates justification to God's gift of righteousness."
      }
    ],
    "topics": [
      "Salvation",
      "Faith",
      "Forgiveness",
      "Justification",
      "Romans"
    ]
  },
  {
    "videoId": "-NyCYXdYqkU",
    "title": "The Kindness of the King",
    "slug": "the-kindness-of-the-king-january-21-2024",
    "date": "2024-01-21",
    "speaker": "Josh McGee",
    "speakerRole": "Guest Speaker",
    "scripture": "2 Samuel 9–10",
    "scriptureBook": "2 Samuel",
    "sermonStart": 364,
    "duration": "PT34M21S",
    "description": "Guest speaker Josh McGee contrasts Mephibosheth's acceptance of David's kindness with Hanun's rejection of it. He connects the narratives to the extravagant grace of Christ and challenges believers to express that kindness toward other people. The descriptive archive title reflects the message; the original replay is titled Josh Mcgee.",
    "points": [
      {
        "heading": "Kindness received and extended",
        "scripture": "2 Samuel 9:1–13",
        "startSeconds": 660,
        "explanation": "David remembered his covenant with Jonathan and welcomed Mephibosheth to his table, illustrating undeserved kindness."
      },
      {
        "heading": "The kindness of God toward sinners",
        "scripture": "Romans 5:8; Titus 3:4–5",
        "startSeconds": 1159,
        "explanation": "McGee relates David's kindness to the grace of Christ and asks believers whether their kindness reflects what they have received."
      },
      {
        "heading": "The kindness of the king can be rejected",
        "scripture": "2 Samuel 10:1–6; Revelation 3:20",
        "startSeconds": 1336,
        "explanation": "Hanun rejected David's goodwill, in contrast with Mephibosheth. McGee urges hearers to respond humbly to God's grace and show kindness to others."
      }
    ],
    "topics": [
      "Kindness",
      "Grace",
      "Salvation",
      "Relationships"
    ]
  },
  {
    "videoId": "1mPN2IqsPY4",
    "title": "The Second Advent Is Christ Coming to Rule (Part III)",
    "slug": "the-second-advent-is-christ-coming-to-rule-part-3-january-17-2024",
    "date": "2024-01-17",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Revelation 19:14–16",
    "scriptureBook": "Revelation",
    "sermonStart": 1796,
    "duration": "PT1H8M",
    "description": "Continuing his Revelation series, Dr. Gary Jackson teaches about Christ's second advent and future reign, tracing four expressions of His rule through Revelation 19:14–16 and urging hearers to trust Him as Lord.",
    "points": [
      {
        "heading": "Christ will rule with His saints",
        "scripture": "Revelation 19:14; 20:6",
        "startSeconds": 2118,
        "explanation": "Jackson identifies the armies following Christ and discusses the saints' participation in His future reign."
      },
      {
        "heading": "Christ will rule with a sword",
        "scripture": "Revelation 19:15",
        "startSeconds": 2501,
        "explanation": "The sword proceeding from Christ's mouth portrays His authority to judge the nations."
      },
      {
        "heading": "Christ will rule with a rod of iron",
        "scripture": "Revelation 19:15",
        "startSeconds": 3012,
        "explanation": "The rod of iron signifies firm authority and judgment at the outset of the reign."
      },
      {
        "heading": "Christ will rule sovereignly",
        "scripture": "Revelation 19:16",
        "startSeconds": 3454,
        "explanation": "The name King of kings and Lord of lords expresses the supreme authority of Jesus Christ."
      }
    ],
    "topics": [
      "Second Coming",
      "Revelation",
      "Prophecy",
      "Kingdom of Christ"
    ]
  },
  {
    "videoId": "_XEX580hZYI",
    "title": "Life's Couplets",
    "slug": "lifes-couplets-january-14-2024",
    "date": "2024-01-14",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Colossians 1:2",
    "scriptureBook": "Colossians",
    "sermonStart": 1766,
    "duration": "PT54M48S",
    "description": "Dr. Gary Jackson identifies three pairs of spiritual truths in Paul's greeting to the Colossians: saints and faithful brethren, in Christ and at Colossae, grace and peace. He applies each pair to spiritual maturity and a successful Christian life.",
    "points": [
      {
        "heading": "Two levels of spiritual maturity",
        "scripture": "Colossians 1:2",
        "startSeconds": 1901,
        "explanation": "Jackson distinguishes being a saint through salvation from living faithfully as a disciple and urges believers to grow."
      },
      {
        "heading": "Two dimensions of being",
        "scripture": "Colossians 1:2",
        "startSeconds": 2267,
        "explanation": "The believer's position in Christ and earthly setting at Colossae illustrate heavenly identity alongside present responsibilities."
      },
      {
        "heading": "Two basic spiritual needs: grace and peace",
        "scripture": "Colossians 1:2",
        "startSeconds": 2611,
        "explanation": "God's grace and peace are essential to spiritual success in the midst of life's pressures."
      }
    ],
    "topics": [
      "Christian living",
      "Spiritual maturity",
      "Grace",
      "Peace",
      "Colossians"
    ]
  },
  {
    "videoId": "NvaOQMYrFLM",
    "title": "Salvation Is by Faith Not Works",
    "slug": "salvation-is-by-faith-not-works-january-14-2024",
    "date": "2024-01-14",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Romans 4:1–5",
    "scriptureBook": "Romans",
    "sermonStart": 2664,
    "duration": "PT1H21M27S",
    "description": "Continuing his study of Romans, Dr. Gary Jackson teaches that salvation is by faith rather than works, using Abraham's example, the exposition of Scripture and the exclusive contrast between grace and debt.",
    "points": [
      {
        "heading": "Taught by example",
        "scripture": "Romans 4:1–3",
        "startSeconds": 3014,
        "explanation": "Abraham is presented as an example of justification by faith, not grounds for boasting in human works."
      },
      {
        "heading": "Taught by exposition",
        "scripture": "Romans 4:3; Genesis 15:6",
        "startSeconds": 3474,
        "explanation": "Paul's quotation of Scripture establishes that Abraham believed God and was counted righteous."
      },
      {
        "heading": "Taught exclusively",
        "scripture": "Romans 4:4–5",
        "startSeconds": 3907,
        "explanation": "The contrast between wages owed as debt and righteousness credited through faith excludes works as a means of salvation."
      }
    ],
    "topics": [
      "Salvation",
      "Faith",
      "Grace",
      "Justification",
      "Romans"
    ]
  },
  {
    "videoId": "iweaqR6rW2I",
    "title": "The Second Advent Is Christ Coming to Earth (Part II)",
    "slug": "the-second-advent-is-christ-coming-to-earth-part-2-january-10-2024",
    "date": "2024-01-10",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Revelation 19:12–13",
    "scriptureBook": "Revelation",
    "sermonStart": 1605,
    "duration": "PT57M39S",
    "description": "Continuing his Revelation series, Dr. Gary Jackson explains four more descriptions of Jesus Christ at His second advent: His penetrating eyes, royal crowns, revealed and unrevealed names, and garment depicting judgment. He urges believers to be prepared for Christ's return and to share the Gospel with others.",
    "points": [
      {
        "heading": "Christ will come with His eyes as a flame of fire",
        "scripture": "Revelation 19:12; Hebrews 4:13",
        "startSeconds": 1846,
        "explanation": "Christ sees the hearts of people; nothing escapes His vision or judgment."
      },
      {
        "heading": "Christ will come with crowns on His head",
        "scripture": "Revelation 19:12; Philippians 2:9–11",
        "startSeconds": 2268,
        "explanation": "The many crowns signify His royal rank and rightful authority over all."
      },
      {
        "heading": "Christ will come with a name no man knows and a name all men know",
        "scripture": "Revelation 19:12–13; John 1:1, 14",
        "startSeconds": 2517,
        "explanation": "Jackson contrasts what God has not disclosed with Christ's revealed identity as the Word of God, urging reliance on what Scripture teaches rather than speculation."
      },
      {
        "heading": "Christ will come with a vesture dipped in blood",
        "scripture": "Revelation 19:13; Isaiah 63:1–6",
        "startSeconds": 2803,
        "explanation": "The garment is interpreted as a picture of judgment at Christ's return; the message closes with a call to trust Christ and share the Gospel."
      }
    ],
    "topics": [
      "Second Coming",
      "Revelation",
      "Prophecy",
      "Judgment",
      "Salvation"
    ]
  },
  {
    "slug": "an-introduction-to-success-january-7-2024",
    "videoId": "Yiow3IrMs4E",
    "title": "An Introduction to Success",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Colossians 1:1",
    "scriptureBook": "Colossians",
    "date": "2024-01-07",
    "videoPublishedDate": "2024-01-07",
    "duration": "PT1H33M33S",
    "sermonStart": 2195,
    "description": "In the introduction to Colossians, Dr. Gary Jackson identifies four qualities of spiritual success in Paul's greeting: his authority as a sent one, his role as Christ's ambassador, his appointment by God's will, and his humility toward fellow believers. Drawing on his own call to ministry, Jackson encourages Christians to submit to God's will and represent Christ faithfully rather than seek personal recognition.",
    "points": [
      {
        "heading": "Paul was authoritative",
        "scripture": "Colossians 1:1",
        "startSeconds": 2421,
        "explanation": "Paul identifies himself as an apostle, a sent one. Believers should ground their witness in God's authority and know His Word."
      },
      {
        "heading": "Paul was an ambassador",
        "scripture": "Colossians 1:1; 2 Corinthians 5:17–20",
        "startSeconds": 2776,
        "explanation": "Spiritual success means representing Jesus Christ rather than promoting ourselves."
      },
      {
        "heading": "Paul was appointed",
        "scripture": "Colossians 1:1; John 15:16; 1 Thessalonians 5:24",
        "startSeconds": 3006,
        "explanation": "Paul's appointment was by God's will. Jackson illustrates how yielding to God's leading shapes a life of service."
      },
      {
        "heading": "Paul was abased",
        "scripture": "Colossians 1:1–2; Philippians 4:12",
        "startSeconds": 4076,
        "explanation": "Paul calls Timothy his brother, modeling humility rather than treating others as inferior."
      }
    ],
    "topics": [
      "Colossians",
      "Christian Growth",
      "God's Will",
      "Humility",
      "Witness"
    ]
  },
  {
    "videoId": "P2vnlHhSjfI",
    "slug": "faith-does-not-destroy-the-law-january-7-2024",
    "title": "Faith Does Not Destroy the Law",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "date": "2024-01-07",
    "videoPublishedDate": "2024-01-07",
    "scripture": "Romans 3:31",
    "scriptureBook": "Romans",
    "duration": "PT1H28M36S",
    "sermonStart": 2642,
    "description": "From Romans 3:31, Dr. Gary Jackson explains why justification by faith does not make God's law meaningless. He considers the Gospel, Christ's perfect fulfillment of the law, and the believer's recognition of sin and need for salvation. The message emphasizes that the law reveals God's standard, while salvation is received by faith in Christ alone.",
    "topics": [
      "Romans",
      "Faith",
      "Salvation",
      "Law",
      "Gospel"
    ],
    "points": [
      {
        "heading": "As seen with the Gospel",
        "scripture": "Romans 3:31; Matthew 5:21–28",
        "startSeconds": 3268,
        "explanation": "The Gospel does not replace a former way of salvation. The law reveals God's righteous standard, and salvation has always been by faith."
      },
      {
        "heading": "As seen with the Lord",
        "scripture": "Matthew 5:17; 2 Corinthians 5:21",
        "startSeconds": 3920,
        "explanation": "Jesus fulfilled the law perfectly and paid its penalty through His death on the cross."
      },
      {
        "heading": "As seen with believers",
        "scripture": "Romans 3:19–23; Galatians 3:22–24",
        "startSeconds": 4399,
        "explanation": "The law exposes sin and points people to Christ, who alone can save. Faith establishes the law's proper purpose rather than rejecting it."
      }
    ]
  },
  {
    "videoId": "MHuFrLVW4mQ",
    "slug": "the-second-advent-is-christ-coming-to-earth-part-1-january-3-2024",
    "title": "The Second Advent Is Christ Coming to Earth (Part I)",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "date": "2024-01-03",
    "videoPublishedDate": "2024-01-03",
    "scripture": "Revelation 19:11",
    "scriptureBook": "Revelation",
    "duration": "PT1H",
    "sermonStart": 1608,
    "description": "Beginning a study of Christ's second advent in Revelation 19:11, Dr. Gary Jackson distinguishes the rapture from Christ's visible return to earth. Four descriptions in this verse show the returning Lord's heavenly origin, triumph, faithfulness, and righteous judgment. He urges listeners to be spiritually prepared for Christ's return.",
    "topics": [
      "Second Coming",
      "Revelation",
      "Prophecy",
      "Judgment",
      "Faithfulness"
    ],
    "points": [
      {
        "heading": "Christ will come from Heaven",
        "scripture": "Revelation 19:11",
        "startSeconds": 2022,
        "explanation": "The opening of heaven depicts Christ's return to earth, a visible event for which believers should be ready."
      },
      {
        "heading": "Christ will come on a white horse",
        "scripture": "Revelation 19:11; Zechariah 9:9",
        "startSeconds": 2347,
        "explanation": "The white horse symbolizes the triumph of Christ, contrasted with the humble character of His first advent."
      },
      {
        "heading": "Christ will come as Faithful and True",
        "scripture": "Revelation 19:11; John 8:45; Titus 1:2",
        "startSeconds": 2605,
        "explanation": "Christ is completely trustworthy and keeps His promises. Believers must receive the whole counsel of God's Word."
      },
      {
        "heading": "Christ will come in righteousness",
        "scripture": "Revelation 19:11; Matthew 16:27; John 5:22",
        "startSeconds": 2884,
        "explanation": "Christ's holy character requires righteous judgment of sin; the returning Lord will judge justly."
      }
    ]
  },
  {
    "videoId": "dK8YUqrkHKE",
    "slug": "the-best-investment-you-will-ever-make-december-31-2023",
    "title": "The Best Investment You Will Ever Make",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "date": "2023-12-31",
    "videoPublishedDate": "2023-12-31",
    "scripture": "James 4:13–14",
    "scriptureBook": "James",
    "sermonStart": 1906,
    "description": "In this New Year’s Eve message from James 4:13–14, Dr. Gary Jackson urges believers to invest their lives in eternal things while faithfully attending to necessary earthly responsibilities. The complexity, uncertainty, and brevity of life remind us to seek God’s will, make spiritual priorities, and trust Christ as Savior.",
    "topics": [
      "New Year",
      "Eternal Life",
      "Priorities",
      "God's Will",
      "Christian Living"
    ],
    "points": [
      {
        "heading": "The complexity of life",
        "scripture": "James 4:13",
        "startSeconds": 2528,
        "explanation": "The merchants in James made detailed plans for business and gain. In the midst of many responsibilities, believers should seek God's will and make eternal priorities central."
      },
      {
        "heading": "The uncertainty of life",
        "scripture": "James 4:14; Proverbs 27:1; Luke 12:19–20",
        "startSeconds": 2922,
        "explanation": "Since tomorrow is unknown, temporal success cannot guarantee another day. Invest now in things that will endure."
      },
      {
        "heading": "The brevity of life",
        "scripture": "James 4:14; Job 7:6, 9; Job 8:9",
        "startSeconds": 3375,
        "explanation": "Life passes like a vapor. Use the time God gives for what will last beyond earthly life."
      }
    ]
  },
  {
    "videoId": "k5mFvULLCqs",
    "slug": "god-provided-us-with-a-savior-december-24-2023",
    "title": "God Provided Us With a Savior",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "date": "2023-12-24",
    "videoPublishedDate": "2023-12-24",
    "scripture": "Luke 2:1–20",
    "scriptureBook": "Luke",
    "duration": "PT1H18M22S",
    "sermonStart": 2078,
    "description": "Concluding the Lessons From the Christmas Story series, Dr. Gary Jackson walks through Luke 2:1–20 to show why the birth of Jesus is good news. Christ was born in Bethlehem, announced by angels, and visited by shepherds. The message calls listeners to receive Christ as Savior and share the Gospel with others.",
    "topics": [
      "Christmas",
      "Birth of Christ",
      "Salvation",
      "Gospel",
      "Luke"
    ],
    "points": [
      {
        "heading": "The Savior’s birth was in Bethlehem",
        "scripture": "Luke 2:1–7; Micah 5:2",
        "startSeconds": 2451,
        "explanation": "God used the decree that brought Joseph and Mary to Bethlehem, fulfilling the prophecy concerning the birthplace of the Savior."
      },
      {
        "heading": "The Savior’s birth was announced by angels",
        "scripture": "Luke 2:8–14",
        "startSeconds": 3397,
        "explanation": "The angels announced joyful news for all people, declaring Jesus to be Christ the Lord and proclaiming glory to God."
      },
      {
        "heading": "The Savior’s birth was attended by shepherds",
        "scripture": "Luke 2:15–20",
        "startSeconds": 3842,
        "explanation": "The shepherds believed the announcement, went to see the Savior, and shared what they had heard. Their response models faith and faithful witness."
      }
    ]
  },
  {
    "videoId": "HlHoaj49ocs",
    "slug": "the-hallelujahs-in-heaven-part-iii-december-20-2023",
    "title": "The Hallelujahs in Heaven (Part III)",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "date": "2023-12-20",
    "videoPublishedDate": "2023-12-20",
    "scripture": "Revelation 19:6–10",
    "scriptureBook": "Revelation",
    "duration": "PT59M8S",
    "sermonStart": 1340,
    "description": "Continuing his Revelation series, Dr. Gary Jackson teaches Revelation 19:6–10, where heaven resounds with praise as Christ reigns and the marriage of the Lamb draws near. He considers the sensation, occasion, and celebration of the heavenly hallelujahs, and encourages believers to begin praising the Lord now.",
    "topics": [
      "Revelation",
      "Prophecy",
      "Worship",
      "Marriage of the Lamb",
      "Praise"
    ],
    "points": [
      {
        "heading": "The sensation of the hallelujahs in heaven",
        "scripture": "Revelation 19:6",
        "startSeconds": 1656,
        "explanation": "The redeemed join the great multitude in praise, described in Scripture as the voice of many waters and mighty thunderings, rejoicing in the reign of the Lord."
      },
      {
        "heading": "The occasion of the hallelujahs",
        "scripture": "Revelation 19:7–8",
        "startSeconds": 2138,
        "explanation": "The occasion is to honor Christ and usher in the marriage of the Lamb. The message explains Christ as the Bridegroom and the church as His bride, calling believers to prepare for that joyful day."
      },
      {
        "heading": "The celebration of the hallelujahs",
        "scripture": "Revelation 19:9–10",
        "startSeconds": 2569,
        "explanation": "The marriage supper of the Lamb and John's encounter with the angel point to the joy of being with Christ; only the Lord is worthy of worship. The pastor urges believers to cultivate praise in the present."
      }
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "date": "2023-12-17",
    "videoPublishedDate": "2023-12-17",
    "videoId": "72B8AltdE7A",
    "slug": "the-death-of-the-christ-of-christmas-december-17-2023",
    "title": "The Death of the Christ of Christmas",
    "scripture": "Mark 10:45",
    "scriptureBook": "Mark",
    "sermonStart": 1430,
    "description": "In this evening message from Mark 10:45, Dr. Gary Jackson explains why Christ came to earth to give His life as a ransom for many. The sermon connects the incarnation with the death, burial and resurrection of Jesus, the necessity of His sacrifice for salvation, and heaven’s interest in the work of Christ.",
    "topics": [
      "Christmas",
      "Incarnation",
      "Gospel",
      "Salvation",
      "Cross of Christ"
    ],
    "points": [
      {
        "heading": "The chief purpose of the incarnation",
        "scripture": "Mark 10:45; Hebrews 2:9, 14; 1 John 3:5",
        "startSeconds": 1663,
        "explanation": "Jesus did not come primarily to be an example; His purpose in taking on flesh was to die for our sins."
      },
      {
        "heading": "The fundamental theme of the Gospel",
        "scripture": "1 Corinthians 15:1–4",
        "startSeconds": 2072,
        "explanation": "The good news is that Jesus died for our sins, was buried and rose again, paying the penalty for sin and giving eternal life."
      },
      {
        "heading": "Essential to our salvation",
        "scripture": "John 3:14–15; Romans 3:25–26",
        "startSeconds": 2274,
        "explanation": "Without Christ’s sacrifice on the cross there would be no pardon for sin; salvation depends on His completed work."
      },
      {
        "heading": "Of supreme interest in heaven",
        "scripture": "Luke 9:30–31",
        "startSeconds": 2556,
        "explanation": "Moses and Elijah spoke with Jesus about the death He would accomplish in Jerusalem, demonstrating the significance of His sacrifice."
      }
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "date": "2023-12-17",
    "videoPublishedDate": "2023-12-17",
    "videoId": "vUADgpGcbgo",
    "slug": "god-brings-joy-december-17-2023",
    "title": "Lessons From the Christmas Story (Part III): God Brings Joy",
    "scripture": "Luke 1:39–56",
    "scriptureBook": "Luke",
    "sermonStart": 2115,
    "description": "In this Christmas series message, Dr. Gary Jackson explores the joy of Elizabeth, the unborn John the Baptist and Mary in Luke 1. He explains how joy comes through the Holy Spirit, faith in Christ and praise for God’s mercy, power, provision and faithfulness, rather than depending on outward circumstances.",
    "topics": [
      "Christmas",
      "Joy",
      "Holy Spirit",
      "Mary",
      "John the Baptist",
      "Luke"
    ],
    "points": [
      {
        "heading": "The joy of Elizabeth",
        "scripture": "Luke 1:39–45; Galatians 5:22",
        "startSeconds": 2531,
        "explanation": "Elizabeth was filled with the Holy Spirit and spoke blessings to Mary. The sermon emphasizes that lasting joy is a fruit of the Spirit."
      },
      {
        "heading": "The joy of the unborn son John",
        "scripture": "Luke 1:41, 44; Romans 8:12–15",
        "startSeconds": 3013,
        "explanation": "John leaped for joy at Mary’s greeting. The sermon distinguishes the Spirit’s indwelling from yielding to His control and connects John’s joy with Christ’s coming."
      },
      {
        "heading": "The joy of Mary",
        "scripture": "Luke 1:46–56; 1 Samuel 2:1–10",
        "startSeconds": 3520,
        "explanation": "Mary magnifies the Lord and rejoices in God her Savior. Her song praises His mercy, power and provision and His faithfulness to His promises."
      }
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "videoId": "Qr06Uk9Bs9g",
    "slug": "the-king-is-the-key-december-10-2023",
    "title": "The King Is the Key",
    "date": "2023-12-10",
    "videoPublishedDate": "2023-12-10",
    "scripture": "Matthew 2:1–11",
    "scriptureBook": "Matthew",
    "sermonStart": 1046,
    "duration": "PT46M31S",
    "description": "From the account of the wise men in Matthew 2, Dr. Gary Jackson explains that recognizing Jesus as King leads to genuine worship. The message considers the time and place of worship, its purpose, humility before Christ and bringing Him an acceptable offering.",
    "topics": [
      "Christmas",
      "Worship",
      "Wise Men",
      "Kingship of Christ",
      "Matthew"
    ],
    "points": [
      {
        "heading": "Worship usually demands a certain time and place",
        "scripture": "Matthew 2:11",
        "startSeconds": 1345,
        "explanation": "The wise men intentionally came to the place where Jesus was. The pastor encourages setting aside time for worship rather than treating it as incidental."
      },
      {
        "heading": "Worship has a specific purpose",
        "scripture": "Matthew 2:2, 11",
        "startSeconds": 1624,
        "explanation": "The wise men came to worship Jesus Himself. Christ, not the people or other attractions surrounding church attendance, is the focus."
      },
      {
        "heading": "Worship is submissive",
        "scripture": "Matthew 2:11; John 4:24",
        "startSeconds": 2002,
        "explanation": "The wise men fell down before the King. True worship involves humility, yielding and worshipping God in spirit and truth."
      },
      {
        "heading": "Worship is to bring an acceptable offering",
        "scripture": "Matthew 2:11; 1 Chronicles 16:29; 2 Corinthians 8:1–5",
        "startSeconds": 2249,
        "explanation": "The wise men presented gifts fitting a king. The message calls believers to give themselves first to the Lord and honor Him in their offerings."
      }
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "videoId": "-qfOk0AfMu0",
    "slug": "the-hallelujahs-in-heaven-december-6-2023",
    "title": "The Hallelujahs in Heaven",
    "date": "2023-12-06",
    "videoPublishedDate": "2023-12-06",
    "scripture": "Revelation 19:1",
    "scriptureBook": "Revelation",
    "sermonStart": 1382,
    "description": "In the opening message of the Hallelujahs in Heaven series, Dr. Gary Jackson teaches Revelation 19:1 in the context of the fall of Babylon. He considers who praises the Lord, what hallelujah means and why heaven celebrates salvation, glory, honor and power belonging to God.",
    "topics": [
      "Revelation",
      "Prophecy",
      "Praise",
      "Worship",
      "Redemption"
    ],
    "points": [
      {
        "heading": "The congregation of the hallelujah",
        "scripture": "Revelation 19:1",
        "startSeconds": 1756,
        "explanation": "The preacher examines the great voice of much people in heaven praising God after the fall of Babylon and encourages believers to praise the Lord."
      },
      {
        "heading": "The definition and distinction of the hallelujah",
        "scripture": "Revelation 19:1; Psalm 104:35",
        "startSeconds": 2127,
        "explanation": "Hallelujah means praise the Lord. The sermon traces the word from its Old Testament usage to its distinctive appearance in Revelation."
      },
      {
        "heading": "The explanation of the hallelujah",
        "scripture": "Revelation 19:1",
        "startSeconds": 2556,
        "explanation": "The praise celebrates God's salvation, glory, honor and power. The message distinguishes final redemption from justification and looks forward to freedom from the presence of sin."
      }
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "videoId": "tHUtumRFkP8",
    "slug": "god-has-a-plan-for-your-life-december-3-2023",
    "title": "Lessons From the Christmas Story (Part I): God Has a Plan for Your Life",
    "date": "2023-12-03",
    "videoPublishedDate": "2023-12-03",
    "scripture": "Luke 1:5–25, 64",
    "scriptureBook": "Luke",
    "sermonStart": 1615,
    "description": "Dr. Gary Jackson opens his Christmas series with the account of Zacharias and Elizabeth in Luke 1. God had a purpose for their lives, and the message encourages believers to live righteously, serve diligently and believe wholeheartedly as they seek His will. The conclusion emphasizes the Word of God, the Holy Spirit and circumstances, and the need to trust Christ for salvation.",
    "topics": [
      "Christmas",
      "God's Will",
      "Faith",
      "Christian Service",
      "Zacharias and Elizabeth",
      "Luke"
    ],
    "points": [
      {
        "heading": "Live righteously",
        "scripture": "Luke 1:5–6",
        "startSeconds": 2346,
        "explanation": "Zacharias and Elizabeth remained faithful to God's commands even in a difficult period. The pastor encourages believers to obey God rather than allowing circumstances to determine their obedience."
      },
      {
        "heading": "Serve diligently",
        "scripture": "Luke 1:7–17",
        "startSeconds": 2743,
        "explanation": "Zacharias was faithfully carrying out his priestly duties when the angel announced God's purpose for their son. The message encourages steady service wherever God has placed us."
      },
      {
        "heading": "Believe wholeheartedly",
        "scripture": "Luke 1:18–25, 64; 2 Corinthians 5:7; Hebrews 11:6",
        "startSeconds": 3375,
        "explanation": "Zacharias initially doubted the promise and lost his ability to speak, but later praised the Lord. The pastor calls believers to walk by faith and trust God's Word rather than demand a sign."
      }
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "videoId": "OwpeAQLH44M",
    "slug": "the-fall-of-babylon-part-iv-november-29-2023",
    "title": "The Fall of Babylon (Part IV)",
    "date": "2023-11-29",
    "videoPublishedDate": "2023-11-29",
    "scripture": "Revelation 18:21–24",
    "scriptureBook": "Revelation",
    "sermonStart": 1547,
    "description": "Dr. Gary Jackson concludes his study of the fall of Babylon by examining the devastation pictured in Revelation 18:21–23, the reasons for its judgment and the significance of that judgment in his teaching on the coming kingdom of Christ. The message urges believers to stand faithfully, be ready for Christ’s return and share the gospel with a burden for the lost.",
    "topics": [
      "Revelation",
      "Bible Prophecy",
      "Judgment",
      "Kingdom of Christ",
      "Evangelism"
    ],
    "points": [
      {
        "heading": "The devastation of the fall of Babylon",
        "scripture": "Revelation 18:21–23; Isaiah 13:19–22",
        "startSeconds": 1946,
        "explanation": "The millstone thrown into the sea illustrates a decisive judgment. The disappearance of ordinary life in the city describes the completeness of Babylon’s destruction."
      },
      {
        "heading": "The justification for the fall of Babylon",
        "scripture": "Revelation 18:23–24; James 5:4–6",
        "startSeconds": 2714,
        "explanation": "The pastor identifies exploitation through dishonest commerce, deception that turns nations away from God and persecution of God’s people. He encourages believers to remain faithful when they face opposition."
      },
      {
        "heading": "The distinction of the fall of Babylon",
        "scripture": "Revelation 18:24; Luke 21:24; Revelation 11:15",
        "startSeconds": 3236,
        "explanation": "The message connects Babylon’s fall to the conclusion of the times of the Gentiles and Christ’s coming kingdom. The pastor calls listeners to serve the Lord and reach others with the gospel while awaiting His return."
      }
    ]
  },
  {
    "videoId": "6W4R6QUyCnQ",
    "slug": "the-bible-is-a-book-of-wisdom-november-26-2023",
    "title": "The Bible Is a Book of Wisdom",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "date": "2023-11-26",
    "videoPublishedDate": "2023-11-26",
    "scripture": "Ecclesiastes 12:9–14",
    "scriptureBook": "Ecclesiastes",
    "sermonStart": 2012,
    "description": "Dr. Gary Jackson concludes his series in Ecclesiastes by examining the final six verses of the book. He explains why Scripture deserves diligent study, how it gives truth for daily life, and why reverence for God and obedience to His commandments are central to a fulfilled life and preparation for God’s judgment.",
    "topics": [
      "Bible Study",
      "Wisdom",
      "Christian Living",
      "Fear of God",
      "Ecclesiastes"
    ],
    "points": [
      {
        "heading": "The Bible should be studied",
        "scripture": "Ecclesiastes 12:9–11",
        "startSeconds": 2297,
        "explanation": "Solomon’s experience and trustworthy words give instruction for life. The pastor explains how Scripture motivates believers and establishes them in truth."
      },
      {
        "heading": "The Bible gives truth for life",
        "scripture": "Ecclesiastes 12:12",
        "startSeconds": 3085,
        "explanation": "Although human books can be useful, the pastor encourages listeners to give priority to the wisdom of God’s Word above human opinions."
      },
      {
        "heading": "The Bible teaches us to fear God",
        "scripture": "Ecclesiastes 12:13–14",
        "startSeconds": 3371,
        "explanation": "The conclusion of Solomon’s study calls believers to fear God and keep His commandments. The preacher connects obedience with fulfillment, purpose and accountability before God."
      }
    ]
  },
  {
    "videoId": "tcLeraOh-e8",
    "slug": "god-is-just-and-the-justifier-november-26-2023",
    "title": "God Is Just and the Justifier",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "date": "2023-11-26",
    "videoPublishedDate": "2023-11-26",
    "scripture": "Romans 3:26–30",
    "scriptureBook": "Romans",
    "sermonStart": 1980,
    "description": "Preaching in his Romans series, Dr. Gary Jackson explains how God can remain righteous while justifying those who believe in Jesus Christ. He emphasizes that human boasting is excluded, salvation is received by faith rather than works, and God offers the same way of salvation to Jews and Gentiles.",
    "topics": [
      "Romans",
      "Salvation",
      "Justification",
      "Faith",
      "Gospel",
      "Grace"
    ],
    "points": [
      {
        "heading": "Man cannot boast",
        "scripture": "Romans 3:26–27",
        "startSeconds": 2505,
        "explanation": "Since God justifies believers by faith in Jesus, the preacher explains that salvation gives no ground for boasting in personal merit."
      },
      {
        "heading": "Man is saved without the works of the law",
        "scripture": "Romans 3:28; Titus 3:5",
        "startSeconds": 2727,
        "explanation": "Justification comes through faith in Christ alone rather than keeping the law or accumulating good works."
      },
      {
        "heading": "Man is dealt with equally by God",
        "scripture": "Romans 3:29–30",
        "startSeconds": 3198,
        "explanation": "The same God justifies Jews and Gentiles by faith. Everyone needs salvation, and the gospel is offered to all."
      }
    ]
  },
  {
    "videoId": "OkWwL7XgqEk",
    "slug": "be-ye-thankful-november-19-2023",
    "title": "Be Ye Thankful",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "date": "2023-11-19",
    "videoPublishedDate": "2023-11-19",
    "scripture": "Colossians 3:15",
    "scriptureBook": "Colossians",
    "sermonStart": 2703,
    "description": "In a Thanksgiving-week message, Dr. Gary Jackson urges Christians to practice gratitude throughout the year, not just on one holiday. He highlights three everyday reasons to give thanks: God’s provision of food, the privilege of prayer through Christ, and the immeasurable gift of Jesus Christ and eternal life.",
    "topics": [
      "Thanksgiving",
      "Gratitude",
      "Prayer",
      "Salvation",
      "Christian Living"
    ],
    "points": [
      {
        "heading": "Be thankful to God for our food",
        "scripture": "Acts 27:35; Luke 22:19",
        "startSeconds": 3020,
        "explanation": "Paul and Jesus gave thanks before eating; the pastor encourages believers to recognize God’s provision and thank Him for it."
      },
      {
        "heading": "Be thankful to God for prayer",
        "scripture": "Colossians 4:2; Philippians 4:6; 1 Timothy 2:5–6",
        "startSeconds": 3391,
        "explanation": "Prayer is itself a privilege for which Christians can give thanks, because they can come to God through Jesus Christ as mediator."
      },
      {
        "heading": "Be thankful to God for Jesus",
        "scripture": "2 Corinthians 9:15; Romans 6:23; Ephesians 2:8–9",
        "startSeconds": 3645,
        "explanation": "Jesus is God’s unspeakable gift, through whom believers receive eternal life by grace through faith."
      }
    ]
  },
  {
    "videoId": "R6Nfjpf-34M",
    "slug": "the-fall-of-babylon-part-iii-november-15-2023",
    "title": "The Fall of Babylon (Part III)",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "date": "2023-11-15",
    "videoPublishedDate": "2023-11-15",
    "scripture": "Revelation 18:9–20",
    "scriptureBook": "Revelation",
    "sermonStart": 1667,
    "description": "In the third installment of his Revelation study on the fall of Babylon, Dr. Gary Jackson examines the reactions of earthly leaders, merchants, shipmasters and those in heaven to God’s judgment. He contrasts sorrow over worldly loss with heavenly rejoicing at God’s justice, urging listeners to be ready for Christ’s return.",
    "topics": [
      "Revelation",
      "Prophecy",
      "Judgment",
      "Second Coming",
      "Christian Living"
    ],
    "points": [
      {
        "heading": "The reaction of the leaders",
        "scripture": "Revelation 18:9–10",
        "startSeconds": 2099,
        "explanation": "The kings mourn as Babylon falls suddenly; the pastor emphasizes the need to be ready for Christ’s return."
      },
      {
        "heading": "The reaction of the businessmen",
        "scripture": "Revelation 18:11–17",
        "startSeconds": 2570,
        "explanation": "The merchants mourn the loss of their trade, illustrating how quickly material wealth can pass away."
      },
      {
        "heading": "The reaction of the shipmasters",
        "scripture": "Revelation 18:17–19",
        "startSeconds": 3116,
        "explanation": "Those who profited from maritime trade lament the destruction of the city and their lost prosperity."
      },
      {
        "heading": "The reaction of those in heaven",
        "scripture": "Revelation 18:20; Revelation 6:9–11",
        "startSeconds": 3224,
        "explanation": "Heaven rejoices at God’s justice and the vindication of the martyrs, contrasting with the lament of those who depended on Babylon."
      }
    ]
  },
  {
    "videoId": "31n3NBdIjkc",
    "slug": "how-to-live-in-an-unpredictable-world-part-ii-november-12-2023",
    "title": "How to Live in an Unpredictable World (Part II)",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "date": "2023-11-12",
    "videoPublishedDate": "2023-11-12",
    "scripture": "Ecclesiastes 12:1–8",
    "scriptureBook": "Ecclesiastes",
    "sermonStart": 1611,
    "description": "Continuing his study of Ecclesiastes, Dr. Gary Jackson urges listeners to remember God now, while they still have the opportunity. He traces Solomon’s pictures of aging and loss of physical ability, warning against putting off service to the Lord. He closes with an invitation to receive Christ as Savior and share the gospel while there is still time.",
    "topics": [
      "Christian Living",
      "Ecclesiastes",
      "Aging",
      "Stewardship",
      "Salvation"
    ],
    "points": [
      {
        "heading": "Remember God before distressful years arrive",
        "scripture": "Ecclesiastes 12:1",
        "startSeconds": 2184,
        "explanation": "Keep the things of God first before the trials and losses of later life."
      },
      {
        "heading": "Remember God before difficult days come",
        "scripture": "Ecclesiastes 12:2",
        "startSeconds": 2366,
        "explanation": "The image of darkening skies illustrates the hardship that comes with age."
      },
      {
        "heading": "Remember God before the disablement of your strength",
        "scripture": "Ecclesiastes 12:3; Romans 12:1–2",
        "startSeconds": 2413,
        "explanation": "Dedicate your strength and abilities to God while you can."
      },
      {
        "heading": "Remember God before the depletion of your teeth",
        "scripture": "Ecclesiastes 12:3",
        "startSeconds": 2467,
        "explanation": "The failing grinders picture physical abilities that may not always remain."
      },
      {
        "heading": "Remember God before deterioration of your sight",
        "scripture": "Ecclesiastes 12:3; Psalm 119:18",
        "startSeconds": 2583,
        "explanation": "Use your eyesight to behold the truths of Scripture while you have it."
      },
      {
        "heading": "Remember God before difficulties in speaking arise",
        "scripture": "Ecclesiastes 12:4; Psalm 35:28",
        "startSeconds": 2638,
        "explanation": "Use your tongue for the Lord and His praise."
      },
      {
        "heading": "Remember God before the disruption of your rest",
        "scripture": "Ecclesiastes 12:4; Psalm 37:7",
        "startSeconds": 2686,
        "explanation": "Remember the Lord and wait patiently upon Him even as physical rest becomes more difficult."
      },
      {
        "heading": "Remember God before deafness afflicts your ears",
        "scripture": "Ecclesiastes 12:4; Proverbs 5:1",
        "startSeconds": 2729,
        "explanation": "Use your hearing to listen to the wisdom of God."
      },
      {
        "heading": "Remember God before fear of heights",
        "scripture": "Ecclesiastes 12:5",
        "startSeconds": 2767,
        "explanation": "With age, tasks that once seemed easy may become more difficult or frightening."
      },
      {
        "heading": "Remember God before the development of gray hair",
        "scripture": "Ecclesiastes 12:5",
        "startSeconds": 2960,
        "explanation": "The almond blossom illustrates advancing age; do not postpone serving the Lord."
      },
      {
        "heading": "Remember God before the drain of your strength",
        "scripture": "Ecclesiastes 12:5",
        "startSeconds": 3085,
        "explanation": "The grasshopper image illustrates lost energy; make the most of the strength you have today."
      },
      {
        "heading": "Remember God before your desires begin to wane",
        "scripture": "Ecclesiastes 12:5",
        "startSeconds": 3303,
        "explanation": "Do not wait to use your enthusiasm and ability for God."
      },
      {
        "heading": "Remember God before your death",
        "scripture": "Ecclesiastes 12:5–8; Hebrews 9:27",
        "startSeconds": 3364,
        "explanation": "Life is brief and death is certain; trust the Lord and serve Him now."
      }
    ]
  },
  {
    "slug": "god-has-a-plan-of-salvation-for-sinners-part-ii-november-12-2023",
    "videoId": "cQGfSbBfCMY",
    "title": "God Has a Plan of Salvation for Sinners (Part II)",
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "scripture": "Romans 3:21–25",
    "scriptureBook": "Romans",
    "date": "2023-11-12",
    "duration": "PT1H10M55S",
    "sermonStart": 2030,
    "description": "Continuing his study of Romans, Dr. Gary Jackson explains that salvation is offered to every sinner, given freely through grace, and accomplished through the redemption that Jesus Christ purchased. He distinguishes justification from simple forgiveness and emphasizes that salvation is free to the believer because Christ paid the price.",
    "topics": [
      "Salvation",
      "Grace",
      "Redemption",
      "Justification",
      "Faith in Christ"
    ],
    "points": [
      {
        "heading": "Salvation is provided for all",
        "scripture": "Romans 3:22–23",
        "startSeconds": 2647,
        "explanation": "Every person falls short of God's standard, and the gospel offers salvation to all who believe in Christ."
      },
      {
        "heading": "Salvation is freely given through grace",
        "scripture": "Romans 3:24",
        "startSeconds": 2851,
        "explanation": "Justification is not earned; it is given freely through the unmerited favor of God and Christ's finished work."
      },
      {
        "heading": "Salvation is accomplished by redemption",
        "scripture": "Romans 3:24–25",
        "startSeconds": 3461,
        "explanation": "Jesus Christ paid the ransom to set sinners free, satisfying the demands of divine justice through His sacrificial death."
      }
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "date": "2023-11-05",
    "slug": "how-to-live-in-an-unpredictable-world-part-i-november-5-2023",
    "videoId": "4eZSPMgzRqs",
    "title": "How to Live in an Unpredictable World (Part I)",
    "scripture": "Ecclesiastes 11:1–10",
    "scriptureBook": "Ecclesiastes",
    "duration": "PT1H4M52S",
    "sermonStart": 1447,
    "description": "Dr. Gary Jackson studies the wisdom of Ecclesiastes 11 for an uncertain world. The first part of this message covers two practical themes: living responsibly with what God has entrusted to us and rejoicing in the life He gives instead of letting uncertainty take away our joy.",
    "points": [
      {
        "heading": "Invest carefully",
        "scripture": "Ecclesiastes 11:1–6",
        "startSeconds": 1763,
        "explanation": "Solomon's counsel illustrates prudent stewardship and the importance of acting diligently despite life's uncertainties, rather than waiting for perfect circumstances."
      },
      {
        "heading": "Live joyfully",
        "scripture": "Ecclesiastes 11:7–10; Psalm 118:24",
        "startSeconds": 2819,
        "explanation": "Believers are encouraged to receive each day gratefully, cultivate joy from youth, and trust God's care rather than allowing worries and difficulties to steal their joy."
      }
    ],
    "topics": [
      "Wisdom",
      "Stewardship",
      "Joy",
      "Christian Living",
      "Faith"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "date": "2023-11-05",
    "slug": "what-does-the-bible-say-about-war-november-5-2023",
    "videoId": "zFwhUTHpRUg",
    "title": "What Does the Bible Say About War?",
    "scripture": "James 4:1",
    "scriptureBook": "James",
    "duration": "PT1H23M33S",
    "sermonStart": 2134,
    "description": "In this message, Dr. Gary Jackson examines war from a biblical perspective, beginning with James 4:1. He discusses sin as a cause of conflict, Scripture's accounts of judgment, the believer's responsibilities toward God and civil authority, and the hope of lasting peace through Christ.",
    "points": [
      {
        "heading": "Wars are a result of sin",
        "scripture": "James 4:1; Romans 5:12",
        "startSeconds": 2373,
        "explanation": "Jackson traces the underlying source of human conflict to sinful desires and the consequences of humanity's fallen nature."
      },
      {
        "heading": "Wars are used for judgment",
        "scripture": "Exodus 23:31–33; Romans 13:1–7",
        "startSeconds": 2837,
        "explanation": "The sermon considers biblical examples of judgment and the role of governing authorities as described in Scripture."
      },
      {
        "heading": "Wars test our loyalty to God and country",
        "scripture": "Matthew 22:21",
        "startSeconds": 3604,
        "explanation": "Jesus' teaching about the things due to Caesar and the things due to God frames the discussion of civic responsibilities and devotion to God."
      },
      {
        "heading": "Wars will not cease until Jesus returns",
        "scripture": "Matthew 24:6–7; Revelation 19:11",
        "startSeconds": 4100,
        "explanation": "Jackson points to Christ's return as the ultimate hope for lasting peace and encourages listeners to seek the peace of God through personal faith in Christ."
      }
    ],
    "topics": [
      "War and Peace",
      "Sin",
      "Christian Living",
      "Bible Prophecy",
      "Second Coming"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "date": "2023-11-01",
    "slug": "the-fall-of-babylon-november-1-2023",
    "videoId": "1YKk0MUeIuo",
    "title": "The Fall of Babylon",
    "scripture": "Revelation 18:1–3",
    "scriptureBook": "Revelation",
    "duration": "PT59M15S",
    "sermonStart": 1183,
    "description": "Dr. Gary Jackson introduces Revelation 18 and examines the fall of political and economic Babylon. He considers the meaning, timing, prophecy and reason for its judgment, urging believers to remain faithful to the Lord rather than placing their confidence in a rebellious world system.",
    "points": [
      {
        "heading": "The interpretation of the fall of Babylon",
        "scripture": "Revelation 18:1–3; Isaiah 13:19–22",
        "startSeconds": 1447,
        "explanation": "Jackson discusses ancient Babylon and interprets the city in Revelation 18 as representing the political and economic system associated with the Antichrist."
      },
      {
        "heading": "The time of the fall of Babylon",
        "scripture": "Revelation 18:1; Revelation 16:19",
        "startSeconds": 1871,
        "explanation": "The sermon relates the judgment described in chapter 18 to the preceding fall of religious Babylon in chapter 17 and the return of Christ."
      },
      {
        "heading": "The prophecy of the fall of Babylon",
        "scripture": "Revelation 18:1–2; Revelation 14:8",
        "startSeconds": 2344,
        "explanation": "An angel announces Babylon's downfall and its desolation, demonstrating the certainty of the judgment promised by God."
      },
      {
        "heading": "The reason for the fall of Babylon",
        "scripture": "Revelation 18:3",
        "startSeconds": 2846,
        "explanation": "Jackson explains that the city's rebellion against God and influence upon nations, rulers and merchants are central to the judgment described in the passage."
      }
    ],
    "topics": [
      "Bible Prophecy",
      "Judgment",
      "Faithfulness",
      "Revelation"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "date": "2023-10-29",
    "slug": "five-facts-you-should-know-about-israel-october-29-2023",
    "videoId": "83vve90b9S0",
    "title": "Five Facts You Should Know About Israel",
    "scripture": "Deuteronomy 7:6–8",
    "scriptureBook": "Deuteronomy",
    "duration": "PT1H25M36S",
    "sermonStart": 2411,
    "description": "Dr. Gary Jackson presents five facts about Israel from his reading of the Bible, beginning with Deuteronomy 7:6. He discusses God's relationship with Israel, the reason for that relationship, Israel's purpose and future in biblical prophecy, and the land promised in Scripture.",
    "points": [
      {
        "heading": "Israel has a unique relationship with God",
        "scripture": "Deuteronomy 7:6; Exodus 4:22–23; Romans 9:4",
        "startSeconds": 2740,
        "explanation": "Jackson traces the special privileges described in Scripture, including God's covenant, the law, His promises and the coming of Jesus through Israel."
      },
      {
        "heading": "A unique reason exists for the special relationship between God and Israel",
        "scripture": "Deuteronomy 7:7–8; Romans 11:28",
        "startSeconds": 3302,
        "explanation": "The sermon emphasizes God's sovereign choice and covenant love rather than any claim of inherent superiority."
      },
      {
        "heading": "God has a unique purpose for Israel",
        "scripture": "Deuteronomy 28:1; Isaiah 43:7",
        "startSeconds": 3530,
        "explanation": "Jackson considers God's purpose for Israel in bringing glory to Himself and blessing other nations through His covenant promises."
      },
      {
        "heading": "Israel has a unique future",
        "scripture": "Zechariah 13:9; Romans 11:26; Revelation 20:2–4",
        "startSeconds": 3830,
        "explanation": "The sermon examines biblical prophecy concerning suffering, restoration and the future reign of Christ."
      },
      {
        "heading": "Israel has been given permanent ownership of a unique land",
        "scripture": "Genesis 12:7; Genesis 17:8",
        "startSeconds": 4220,
        "explanation": "Jackson explains his understanding of the land promise associated with God's covenant with Abraham."
      }
    ],
    "topics": [
      "Israel",
      "Covenants",
      "Bible Prophecy",
      "Scripture"
    ]
  },
  {
    "speaker": "Dr. Gary Jackson",
    "speakerRole": "Founding Pastor",
    "date": "2023-10-25",
    "slug": "the-practice-of-witchcraft-what-the-bible-says-october-25-2023",
    "videoId": "K1xRi5WXQDc",
    "title": "The Practice of Witchcraft: What the Bible Says",
    "scripture": "Deuteronomy 18:10–12",
    "scriptureBook": "Deuteronomy",
    "duration": "PT53M19S",
    "sermonStart": 917,
    "description": "Dr. Gary Jackson examines Deuteronomy 18:10–12 and biblical teaching about witchcraft. He discusses the spiritual nature of forbidden practices, their various forms, and the warning to seek counsel from God and His Word instead.",
    "points": [
      {
        "heading": "The worship of witchcraft",
        "scripture": "1 Chronicles 10:13–14",
        "startSeconds": 1222,
        "explanation": "Jackson interprets the account of Saul's disobedience and the biblical warnings against seeking spiritual guidance through forbidden practices."
      },
      {
        "heading": "The web of witchcraft",
        "scripture": "Deuteronomy 18:10–12",
        "startSeconds": 1801,
        "explanation": "The sermon examines several forms of divination and related practices described in Deuteronomy and cautions believers against participating in them."
      },
      {
        "heading": "The warning of witchcraft",
        "scripture": "Isaiah 8:19–20; Galatians 5:19–20",
        "startSeconds": 2084,
        "explanation": "Jackson urges Christians to seek God rather than forbidden spiritual counsel and evaluate spiritual claims according to His Word."
      }
    ],
    "topics": [
      "Discernment",
      "Spiritual Warfare",
      "Christian Living",
      "Scripture"
    ]
  },
  {
    "speaker": "Richard Crotts III",
    "speakerRole": "Missionary to Papua New Guinea",
    "date": "2023-10-22",
    "slug": "are-you-fulfilling-your-purpose-in-life-october-22-2023",
    "videoId": "_BphS3egxnU",
    "title": "Are You Fulfilling Your Purpose in Life?",
    "scripture": "John 1:6–9",
    "scriptureBook": "John",
    "duration": "PT1H19M54S",
    "sermonStart": 2301,
    "description": "Missionary Richard Crotts III preaches from John 1:6–9 about the believer's purpose. Using John the Baptist's witness to the light as an example, he calls listeners to reconciliation with God through Christ, to serve as His witnesses, and to direct others' attention to Christ rather than themselves.",
    "points": [
      {
        "heading": "Be reconciled unto God",
        "scripture": "John 1:8–9; Titus 3:5; John 3:16",
        "startSeconds": 2596,
        "explanation": "Crotts begins with salvation through God's mercy rather than human works, calling those who have not trusted Christ to put their faith in Him."
      },
      {
        "heading": "Be a messenger sent from God",
        "scripture": "John 1:6–7; Romans 10:14–15",
        "startSeconds": 3021,
        "explanation": "Like John the Baptist, believers have a responsibility to testify truthfully to the gospel and share what God has revealed, so others may hear and believe."
      },
      {
        "heading": "Draw the attention of others to God",
        "scripture": "2 Corinthians 4:5; John 3:30",
        "startSeconds": 3963,
        "explanation": "Crotts emphasizes proclaiming Christ rather than seeking recognition for oneself. John the Baptist's humility illustrates the goal of glorifying God."
      }
    ],
    "topics": [
      "Salvation",
      "Evangelism",
      "Missions",
      "Purpose",
      "Christian Living"
    ]
  },
  {
    "videoId": "-0kYE7O1QLA",
    "slug": "lifting-up-jesus-christ-october-18-2023",
    "title": "Lifting Up Jesus Christ",
    "speaker": "Garth Piper",
    "speakerRole": "Missionary to New Zealand",
    "scripture": "John 3:3–21",
    "scriptureBook": "John",
    "date": "2023-10-18",
    "duration": "PT1H8M6S",
    "sermonStart": 2615,
    "description": "Missionary Garth Piper shares a ministry report from New Zealand and turns to Christ’s conversation with Nicodemus. He emphasizes the necessity of the new birth, lifting up Christ so others can believe the gospel, and living in a way that magnifies Christ. The sermon closes with Philippians 1:20–21.",
    "points": [
      {
        "heading": "The necessity of the new birth",
        "scripture": "John 3:3–10",
        "explanation": "Piper explains that religious position and familiarity cannot replace trusting Christ as Savior.",
        "startSeconds": 2615
      },
      {
        "heading": "Lift up Jesus Christ",
        "scripture": "John 3:14–16",
        "explanation": "Jesus’ words about the serpent in the wilderness provide the basis for proclaiming Christ and His saving work.",
        "startSeconds": 2790
      },
      {
        "heading": "Send the light of the gospel",
        "scripture": "John 3:17–21",
        "explanation": "Piper contrasts unbelief and the light of truth, encouraging believers to make the gospel known.",
        "startSeconds": 3630
      },
      {
        "heading": "Magnify Christ in your life",
        "scripture": "Philippians 1:20–21",
        "explanation": "The closing exhortation calls believers to dedicate their lives, abilities and resources to Christ.",
        "startSeconds": 3884
      }
    ],
    "topics": [
      "Missions",
      "Evangelism",
      "Salvation",
      "Christian Living"
    ]
  },
  {
    "videoId": "0yvkgRnc_Ok",
    "slug": "sending-light-love-and-life-october-15-2023",
    "title": "Sending Light, Love, and Life",
    "speaker": "Terry Sturgill",
    "speakerRole": "Missionary, Seedline South",
    "scripture": "1 Chronicles 16:24; Psalm 96:3",
    "scriptureBook": "1 Chronicles",
    "date": "2023-10-15",
    "duration": "PT1H28M47S",
    "sermonStart": 2379,
    "description": "During Liberty’s missions candlelight service, missionary Terry Sturgill explains what happens when churches send missionaries and distribute Scripture. From 1 Chronicles 16:24 and Psalm 96:3, he calls believers to share God's glory locally and around the world.",
    "points": [
      {
        "heading": "Light is sent into a dark world",
        "scripture": "John 8:12",
        "explanation": "Sturgill explains how the gospel brings spiritual light and hope to people in darkness.",
        "startSeconds": 2665
      },
      {
        "heading": "Love is sent into a hateful world",
        "scripture": "John 3:16; 1 John 4:19",
        "explanation": "He points to the selfless, sacrificial love of God as motivation for sharing and supporting the gospel.",
        "startSeconds": 2921
      },
      {
        "heading": "Life is sent into a lost and dying world",
        "scripture": "Hebrews 4:12",
        "explanation": "He emphasizes the life-changing power of God's Word and urges believers to help others hear the gospel.",
        "startSeconds": 3363
      }
    ],
    "topics": [
      "Missions",
      "Evangelism",
      "Scripture",
      "Stewardship"
    ]
  },
  {
    "videoId": "BEh2FKhjRjA",
    "slug": "the-value-of-a-soul-october-15-2023",
    "title": "The Value of a Soul",
    "speaker": "Terry Sturgill",
    "speakerRole": "Missionary, Seedline South",
    "scripture": "John 3:14–17",
    "scriptureBook": "John",
    "date": "2023-10-15",
    "duration": "PT59M",
    "sermonStart": 798,
    "description": "Missionary Terry Sturgill preaches from John 3:14–17 about the value of every human soul. He explains five reasons why souls matter to God and urges Christians to share Scripture, support missions and point others to salvation through Jesus Christ.",
    "points": [
      {
        "heading": "The identity of the Creator",
        "scripture": "John 3:16",
        "startSeconds": 1065,
        "explanation": "A soul's value comes from the One who made it, not from its earthly possessions."
      },
      {
        "heading": "The potential it possesses",
        "scripture": "Romans 8:29; Philippians 4:13",
        "startSeconds": 1216,
        "explanation": "Sturgill encourages Christians to recognize their ability through Christ to reach people close to them."
      },
      {
        "heading": "Its durability",
        "scripture": "John 3:15–17",
        "startSeconds": 1335,
        "explanation": "Because souls are eternal, the work of sharing the gospel has lasting significance."
      },
      {
        "heading": "Its rarity",
        "scripture": "John 3:16",
        "startSeconds": 1638,
        "explanation": "Every individual is unique and irreplaceable; each person matters to God."
      },
      {
        "heading": "The price that was offered",
        "scripture": "John 3:14–17",
        "startSeconds": 1738,
        "explanation": "The sacrifice of Jesus Christ demonstrates the value God places on souls and motivates believers to share the gospel."
      }
    ],
    "topics": [
      "Missions",
      "Evangelism",
      "Salvation",
      "Christian Living"
    ]
  },
  {
    "videoId": "Iz6b3Tt3iTY",
    "slug": "reaching-the-world-through-christian-radio-october-11-2023",
    "title": "Reaching the World Through Christian Radio",
    "speaker": "George Zarris",
    "speakerRole": "Christian Radio International",
    "scripture": "Matthew 24:14; Mark 16:15; Acts 6:1",
    "scriptureBook": "Matthew",
    "date": "2023-10-11",
    "duration": "PT1H17M5S",
    "sermonStart": 1651,
    "description": "George Zarris presents an eighteen-year ministry retrospective for Christian Radio International, beginning with Matthew 24:14 and the Great Commission. He encourages Liberty Baptist Church to keep sharing the gospel and describes how radio, television and other media can extend missionary outreach.",
    "points": [
      {
        "heading": "The global reach of the gospel",
        "scripture": "Matthew 24:14; Mark 16:15",
        "startSeconds": 1727,
        "explanation": "Zarris offers his perspective on religious change and recounts examples of people hearing and responding to the Christian message."
      },
      {
        "heading": "No closed countries: keep sharing the gospel",
        "scripture": "2 Peter 3:9",
        "startSeconds": 2431,
        "explanation": "He encourages prayer and gospel witness even in places where Christian ministry faces restrictions."
      },
      {
        "heading": "God is the God of multiplication",
        "scripture": "Acts 2:41, 47; Acts 6:1",
        "startSeconds": 2589,
        "explanation": "Drawing on the distinction between adding and multiplying disciples in Acts, he explains his ministry's approach to gospel broadcasting."
      },
      {
        "heading": "The Christian radio ministry in practice",
        "scripture": "Matthew 24:14; Mark 16:15",
        "startSeconds": 2804,
        "explanation": "He describes international broadcasting projects, testimonies and ways the ministry seeks to support local churches and preachers."
      }
    ],
    "topics": [
      "Missions",
      "Evangelism",
      "Christian Living",
      "Stewardship"
    ]
  },
  {
    "videoId": "Q6j3TvvtEfI",
    "slug": "what-does-your-master-want-october-8-2023",
    "title": "What Does Your Master Want?",
    "speaker": "Mike Pelletier",
    "speakerRole": "Evangelist",
    "scripture": "Matthew 6:19–34",
    "scriptureBook": "Matthew",
    "date": "2023-10-08",
    "duration": "PT1H22M30S",
    "sermonStart": 2900,
    "description": "Evangelist Mike Pelletier preaches from Matthew 6:24 about choosing whom to serve. After a missions report, he explains Jesus' teaching on earthly possessions, heavenly treasure and trusting God, then applies it to love, faith and participation in missions.",
    "points": [
      {
        "heading": "Love your Master",
        "scripture": "Matthew 6:24; John 14:15",
        "startSeconds": 3757,
        "explanation": "Pelletier calls believers to love God above material things and express that love through obedience and service."
      },
      {
        "heading": "Hold to your Master",
        "scripture": "Matthew 6:24–34",
        "startSeconds": 4146,
        "explanation": "He urges listeners to place their ultimate confidence in God rather than possessions, while distinguishing trusting God from neglecting responsible planning."
      }
    ],
    "topics": [
      "Missions",
      "Faith",
      "Stewardship",
      "Christian Living"
    ]
  }
];

export const archiveOrigin = "https://www.lbcsarasota.com";
export function sermonHref(s: ArchivedSermon) {
  return "/messages/archive/" + s.slug;
}
export function sermonDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long", day: "numeric", year: "numeric", timeZone: "UTC",
  }).format(new Date(date + "T12:00:00Z"));
}
export function sermonThumbnail(s: ArchivedSermon) {
  return "https://i.ytimg.com/vi/" + s.videoId + "/hqdefault.jpg";
}
