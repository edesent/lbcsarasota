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
