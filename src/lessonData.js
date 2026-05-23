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
        scriptures: [
          {
            reference: "Matthew 9:9",
            supportText: "Jesus calls Matthew to follow Him.",
          },
          {
            reference: "Matthew 10:2-4",
            supportText: "Matthew is named among the twelve apostles.",
          },
        ],
        accent: "gold",
      },
      {
        name: "Mark",
        witness: "Connected to Peter's testimony",
        scriptures: [
          {
            reference: "Mark 3:16",
            supportText: "Peter is named among Jesus' chosen apostles.",
          },
          {
            reference: "Acts 2:14",
            supportText: "Peter stands with the apostles to preach.",
          },
          {
            reference: "Galatians 2:8",
            supportText: "God works through Peter's apostleship.",
          },
        ],
        accent: "teal",
      },
      {
        name: "Luke",
        witness: "Careful apostolic historian",
        scriptures: [
          {
            reference: "Luke 1:1-4",
            supportText: "Luke writes an orderly account from eyewitness testimony.",
          },
          {
            reference: "Acts 1:1-3",
            supportText: "Luke records Jesus' ministry and resurrection proofs.",
          },
        ],
        accent: "rose",
      },
      {
        name: "John",
        witness: "Beloved apostle and eyewitness",
        scriptures: [
          {
            reference: "John 21:24",
            supportText: "John testifies that his witness is true.",
          },
        ],
        accent: "blue",
      },
    ],
    whyWritten: {
      sectionTitle: "Believing Who Jesus Is",
      teaching:
        "To believe in the name of Jesus means more than believing facts about Him. We believe that Jesus is the one true God revealed in flesh, that He died for our sins, and that He made the way of salvation. Because Jesus is the one true God and Savior, His name carries saving authority.",
      declaration: [
        "Jesus is the one true God revealed in flesh.",
        "Jesus died for my sins.",
        "Jesus made the way of salvation.",
        "His name carries saving authority.",
      ],
      scriptureGroups: [
        {
          title: "Jesus as God revealed in flesh",
          references: [
            {
              reference: "John 1:1",
              supportText: "Jesus is the eternal Word who is God.",
            },
            {
              reference: "John 1:14",
              supportText: "The Word became flesh and dwelt among us.",
            },
            {
              reference: "John 10:30",
              supportText: "Jesus reveals oneness with the Father.",
            },
            {
              reference: "John 20:28",
              supportText: "Thomas confesses Jesus as Lord and God.",
            },
            {
              reference: "1 Timothy 3:16",
              supportText: "God was manifested in the flesh.",
            },
          ],
        },
        {
          title: "His death and salvation",
          references: [
            {
              reference: "John 3:16",
              supportText: "God gave His Son so we can have everlasting life.",
            },
            {
              reference: "Romans 5:8",
              supportText: "Christ died for us while we were sinners.",
            },
            {
              reference: "1 Corinthians 15:3-4",
              supportText: "Jesus died, was buried, and rose again.",
            },
            {
              reference: "Acts 4:12",
              supportText: "Salvation is found in the name of Jesus.",
            },
          ],
        },
      ],
      guidedAnswer:
        "I believe Jesus is the one true God revealed in flesh. I believe He died for my sins and made the way of salvation. I trust that His name carries saving authority.",
      question: "What truth about who Jesus is helps you trust His saving name?",
    },
    nameOfJesus: {
      heading: "The Power to Save",
      teaching:
        "Faith in the name of Jesus is faith in who He is: God in flesh. His name gives believers boldness in prayer and life.",
      scriptures: [
        {
          reference: "John 14:13-14",
          supportText: "Jesus teaches us to ask in His name.",
        },
        {
          reference: "John 15:7",
          supportText: "Abiding in Jesus shapes faithful prayer.",
        },
        {
          reference: "John 16:23-24",
          supportText: "Prayer in His name brings full joy.",
        },
        {
          reference: "Matthew 18:19-20",
          supportText: "Jesus is present when believers gather in His name.",
        },
      ],
      question: "How does knowing Jesus' saving authority shape the way you pray in His name?",
    },
    coreThemes: [
      {
        id: "matthew",
        name: "Matthew",
        title: "Jesus, The Promised Messiah",
        scriptures: [
          {
            reference: "Matthew 1:23",
            supportText: "Jesus is Immanuel — God with us.",
          },
          {
            reference: "Matthew 16:16",
            supportText: "Peter recognizes Jesus as the Christ.",
          },
          {
            reference: "Matthew 28:18-20",
            supportText: "Jesus sends His followers with all authority.",
          },
        ],
        fillPrompt: "Immanuel means ________ with us.",
        fillAnswer: "God",
        reflection: "How does Jesus fulfilling prophecy strengthen your faith in Him?",
        accent: "gold",
      },
      {
        id: "mark",
        name: "Mark",
        title: "Jesus, The Miracle-Working Son of God",
        scriptures: [
          {
            reference: "Mark 1:27",
            supportText: "Jesus has authority over unclean spirits.",
          },
          {
            reference: "Mark 2:10-12",
            supportText: "Jesus has power to forgive sins.",
          },
        ],
        fillPrompt: "Jesus has authority over spirits and power to forgive ________.",
        fillAnswer: "sins",
        reflection: "Where do you need the Mighty God to show His authority and power in your life?",
        accent: "teal",
      },
      {
        id: "luke",
        name: "Luke",
        title: "Jesus, The Compassionate Savior",
        scriptures: [
          {
            reference: "Luke 4:18-21",
            supportText: "Jesus brings good news, healing, and liberty.",
          },
          {
            reference: "Luke 19:10",
            supportText: "Jesus came to seek and save the lost.",
          },
        ],
        fillPrompt: "Jesus came to seek and save the ________.",
        fillAnswer: "lost",
        reflection: "Where do you need to receive or show the compassion of Jesus this week?",
        accent: "rose",
      },
      {
        id: "john",
        name: "John",
        title: "Jesus, The Word Made Flesh",
        scriptures: [
          {
            reference: "John 1:1",
            supportText: "Jesus is the eternal Word who is God.",
          },
          {
            reference: "John 1:14",
            supportText: "The Word became flesh and dwelt among us.",
          },
          {
            reference: "John 10:30",
            supportText: "Jesus reveals oneness with the Father.",
          },
          {
            reference: "John 20:31",
            supportText: "John writes so we believe and have life in Jesus' name.",
          },
        ],
        fillPrompt: "The Word became ________.",
        fillAnswer: "flesh",
        reflection: "How does knowing Jesus is the Word made flesh change the way you see God?",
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
      question: "After seeing these four Gospel revelations, which revelation of Jesus do you need most right now, and why?",
    },
    respondingToName: {
      heading: "Responding to His Name",
      teaching:
        "Now that we have seen who Jesus is — Messiah, Mighty God, Compassionate Savior, and Father Revealed — we respond to His saving name through the gospel message. Faith in His name is not only mental agreement. We put our faith in His name through obedience to the gospel: repentance, baptism in the name of Jesus Christ, and receiving the gift of the Holy Ghost.",
      declaration: [
        "I believe who Jesus is.",
        "I trust His saving name.",
        "I repent.",
        "I am baptized in the name of Jesus Christ.",
        "I receive the gift of the Holy Ghost.",
      ],
      scriptureGroups: [
        {
          title: "Repentance, Baptism, and the Holy Ghost",
          references: [
            {
              reference: "Acts 2:38",
              supportText: "The gospel response: repent, be baptized, receive the Holy Ghost.",
            },
            {
              reference: "Acts 8:12-16",
              supportText: "Samaria believes and is baptized in Jesus' name.",
            },
            {
              reference: "Acts 10:47-48",
              supportText: "Gentile believers are commanded to be baptized.",
            },
            {
              reference: "Acts 19:5",
              supportText: "Disciples are baptized in the name of the Lord Jesus.",
            },
            {
              reference: "Romans 6:3-4",
              supportText: "Baptism joins us to Christ's death and new life.",
            },
            {
              reference: "Galatians 3:27",
              supportText: "In baptism, we put on Christ.",
            },
            {
              reference: "Colossians 2:12",
              supportText: "We are buried and raised with Christ through baptism.",
            },
          ],
        },
      ],
      baptismNote:
        "In baptism, we put our faith in His saving name, are buried with Christ, and put on Christ.",
      question: "What step of obedience do you need to take as you respond to His saving name?",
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
      question: "What is one step you will take this week to keep trusting and obeying Jesus?",
    },
  },
];

export const activeLesson = lessons[0];
