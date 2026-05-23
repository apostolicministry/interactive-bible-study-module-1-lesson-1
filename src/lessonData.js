// Add future lessons to this array and point the app at the active lesson id.
export const lessons = [
  {
    id: "module-1-lesson-1",
    module: "Module 1",
    lesson: "Lesson 1",
    title: "The Four Gospels",
    subtitle: "The Revelation of Jesus Christ",
    theme: "Jesus - Messiah, Son of God, Father Revealed, Healer, Deliverer",
    callToAction: "Put your full faith in the name of Jesus",
    introduction:
      "The four Gospels - Matthew, Mark, Luke, and John - are eyewitness accounts of Jesus' life and identity. They are not myths or distant stories; they record real encounters with the real Jesus, guided by the Holy Spirit, so we would fully trust in the name of Jesus.",
    gospelWitnesses: [
      {
        name: "Matthew",
        witness: "Apostle called by Jesus",
        scriptures: ["Matthew 9:9", "Matthew 10:2-4"],
        accent: "gold",
      },
      {
        name: "Mark",
        witness: "Connected to Peter's testimony",
        scriptures: ["Mark 3:16", "Acts 2:14", "Galatians 2:8"],
        accent: "teal",
      },
      {
        name: "Luke",
        witness: "Careful apostolic historian",
        scriptures: ["Luke 1:1-4", "Acts 1:1-3"],
        accent: "rose",
      },
      {
        name: "John",
        witness: "Beloved apostle and eyewitness",
        scriptures: ["John 21:24"],
        accent: "blue",
      },
    ],
    whyWritten: {
      sectionTitle: "Believing Who Jesus Is — Responding to His Name",
      teaching:
        "To believe in the name of Jesus means more than believing facts about Him. We believe that Jesus is the one true God revealed in flesh, that He died for our sins, and that He made the way of salvation. Because His name carries the authority of the one true God and Savior, we respond to His name in obedience. In the gospel message, faith in His name is expressed through repentance, baptism in the name of Jesus Christ, and receiving the gift of the Holy Ghost.",
      declaration: [
        "Jesus is the one true God revealed in flesh.",
        "Jesus died for my sins.",
        "Jesus made the way of salvation.",
        "I put my faith in His name.",
      ],
      scriptureGroups: [
        {
          title: "Jesus as God revealed in flesh",
          references: ["John 1:1", "John 1:14", "John 10:30", "John 20:28", "1 Timothy 3:16"],
        },
        {
          title: "His death and salvation",
          references: ["John 3:16", "Romans 5:8", "1 Corinthians 15:3-4", "Acts 4:12"],
        },
        {
          title: "Baptism into Christ / in Jesus' name",
          references: [
            "Acts 2:38",
            "Acts 8:12-16",
            "Acts 10:47-48",
            "Acts 19:5",
            "Romans 6:3-4",
            "Galatians 3:27",
            "Colossians 2:12",
          ],
        },
      ],
      guidedAnswer:
        "I believe Jesus is the one true God revealed in flesh. I believe He died for my sins and made the way of salvation. I respond to His name by obeying the gospel: repentance, baptism in the name of Jesus Christ, and receiving the Holy Ghost.",
      baptismNote:
        "In baptism, we put our faith in His saving name, are buried with Christ, and put on Christ.",
      question: "What does it mean to believe who Jesus is and respond to His name?",
    },
    nameOfJesus: {
      heading: "The Power to Save",
      teaching:
        "Faith in the name of Jesus is faith in who He is: God in flesh. His name gives believers boldness in prayer and life.",
      scriptures: [
        "John 14:13-14",
        "John 15:7",
        "John 16:23-24",
        "Matthew 18:19-20",
      ],
      question: "What do these verses teach you about prayer in the name of Jesus?",
    },
    coreThemes: [
      {
        id: "matthew",
        name: "Matthew",
        title: "Jesus, The Promised Messiah",
        scriptures: [
          "Matthew 1:23",
          "Matthew 16:16",
          "Matthew 28:18-20",
        ],
        fillPrompt: "Immanuel means ________ with us.",
        fillAnswer: "God",
        reflection: "Why does it matter that Jesus fulfilled prophecy?",
        accent: "gold",
      },
      {
        id: "mark",
        name: "Mark",
        title: "Jesus, The Miracle-Working Son of God",
        scriptures: [
          "Mark 1:27",
          "Mark 2:10-12",
        ],
        fillPrompt: "Jesus has authority over spirits and power to forgive ________.",
        fillAnswer: "sins",
        reflection: "What area of your life do you need Jesus to touch with His power?",
        accent: "teal",
      },
      {
        id: "luke",
        name: "Luke",
        title: "Jesus, The Compassionate Savior",
        scriptures: [
          "Luke 4:18-21",
          "Luke 19:10",
        ],
        fillPrompt: "Jesus came to seek and save the ________.",
        fillAnswer: "lost",
        reflection: "How have you experienced the compassion of Jesus?",
        accent: "rose",
      },
      {
        id: "john",
        name: "John",
        title: "Jesus, The Word Made Flesh",
        scriptures: [
          {
            references: ["John 1:1", "John 1:14"],
          },
          "John 10:30",
          "John 20:31",
        ],
        fillPrompt: "The Word became ________.",
        fillAnswer: "flesh",
        reflection: "What does it mean that God came near to us in Jesus?",
        accent: "blue",
      },
    ],
    everythingNeed: {
      declaration: "When you put your faith in Jesus, you are trusting in:",
      points: [
        "The Messiah who will fulfill every promise in your life",
        "The Mighty God who will heal and deliver you",
        "The Compassionate Savior who will supply your every need",
        "The Father Revealed who invites you into relationship with Him",
      ],
      closing:
        "The name of Jesus is not just a phrase. It is the identity of the One True God revealed to us.",
      question: "Which revelation of Jesus do you need most right now, and why?",
    },
    activation: {
      heading: "Call on the Name of Jesus",
      declarations: [
        "Hallelujah, Jesus!",
        "I believe in Your name, Jesus!",
        "I trust in Your name, Jesus!",
      ],
      prompt:
        "Lift your voice in praise, prayer, and faith. Call on the name of Jesus with boldness.",
      checkbox: "I prayed and responded in faith.",
    },
    weeklyChallenge: {
      items: [
        "Read one chapter from the Gospels each day",
        "Pray in the name of Jesus daily",
        "Share one truth about Jesus with someone",
      ],
      question: "What is one step you will take this week?",
    },
  },
];

export const activeLesson = lessons[0];
