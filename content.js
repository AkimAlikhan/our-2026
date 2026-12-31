/* ─────────────────────────────────────────────────────────────
   EVERYTHING YOU NEED TO EDIT IS IN THIS FILE.

   Photos: put them in the "photos" folder and write the file name in
   the slide. JPG, PNG and WEBP work, iPhone HEIC does not.
   "focus" picks which part of the photo stays visible when it is
   cropped: "left-right% top-bottom%". "50% 0%" keeps the top.

   Change any text between the "quotes". To remove a slide, delete
   its { ... }, block. To reorder slides, move the blocks.
   Numbers marked JOKE are invented. Change them to whatever is funnier.
   ───────────────────────────────────────────────────────────── */
const CONTENT = {
  year: 2026,
  her: "Zhibek",
  me: "Alikhan",                  // how you sign the letter
  togetherSince: "",              // "2026-02-14" if you got together this year, else leave ""
  music: "",                      // e.g. "song.mp3" next to index.html. Empty = music box

  /* YOUR LETTER. Write or paste it between the two ` marks.
     Leave an empty line between paragraphs. "Zhibek," at the top and
     "Alikhan" at the bottom are added for you. */
  letter: `

“You make me want to be a better man.”

Jack Nicholson says it in As Good as It Gets. I mean it about you.

`,

  slides: [
    { type: "cover", motif: "tree", color: "raspberry",
      title: "Our year, in very serious statistics",
      text: "Tap to go on. Hold anywhere to stop and read." },

    // counts the days by itself
    { type: "days", motif: "heart", color: "powder",
      title: "days with you",
      text: "That is {hours} hours. Refunds requested: 0." },

    { type: "versus", color: "snow",                                       // JOKE
      title: "A very healthy balance",
      left:  { name: "Argued", value: 47 },
      right: { name: "Made up", value: 47 },
      text: "Exactly the same number. I counted twice." },

    { type: "photo", photo: { src: "5310204282839704764.jpg", focus: "50% 45%" }, color: "raspberry",
      title: "How making up usually goes",
      text: "Kiss first. Remove the evidence later." },

    { type: "versus", color: "wine",                                       // JOKE
      title: "Who said sorry",
      left:  { name: "You", value: 3 },
      right: { name: "Me",  value: 212 },
      text: "Two of your three were sarcastic. For most of mine, I still don't know what I did." },

    { type: "bars", color: "snow",                                         // JOKE
      title: "How to read your \"ok\"",
      bars: [["okkk", 8, "Safe"], ["okay", 32, "Careful"], ["ok", 62, "Call now"], ["ok.", 100, "Buy flowers"]],
      text: "One dot. That's all it takes." },

    { type: "top", color: "peony",                                         // JOKE
      title: "Your top hits this year",
      items: [
        ["I'm not hungry", "and then ate my food"],
        ["I'm fine", "you were not fine"],
        ["Do whatever you want", "I did not do whatever I wanted"],
        ["Five more minutes", "source: every single time"],
        ["Delete that photo", "never"],
      ] },

    { type: "pie", color: "powder",                                        // JOKE: should add up to 100
      title: "Why we were late",
      slices: [["\"I have nothing to wear\"", 46], ["Changing back into the first outfit", 31], ["One last mirror photo", 21], ["Me", 2]],
      text: "I would like it noted that I am the 2%." },

    { type: "photo", wide: true, photo: { src: "5310204282839704765.jpg", focus: "78% 50%" }, color: "raspberry",
      title: "You, choosing what to eat",
      text: "I had already grown a beard by the time you decided." },

    { type: "forecast", color: "powder",                                   // JOKE. icons: fog sun storm clear wind
      title: "Zhibek, today's forecast",
      rows: [
        ["07:00", "fog",   "Fog. Do not approach."],
        ["12:00", "sun",   "Sunny, for no known reason."],
        ["18:00", "storm", "Storm. Cause: hunger."],
        ["18:20", "clear", "Clear skies. Cause: food."],
        ["23:00", "wind",  "Strong winds moving my blanket to your side."],
      ],
      text: "Always carry snacks." },

    { type: "number", value: 5, motif: "star", color: "snow",              // JOKE
      title: "minutes until you're ready",
      text: "That's what you said. The real average was 52." },

    { type: "photo", photo: { src: "5310204282839704737.jpg", focus: "50% 54%" }, color: "wine",
      title: "Your entire card strategy",
      text: "It worked. I forgot which game we were playing." },

    { type: "number", value: 2, motif: "heart", color: "peony",            // JOKE
      title: "times I admitted you were right",
      text: "You were right 214 times. I'm working on it." },

    // waits until she taps an answer
    { type: "quiz", color: "snow",
      title: "Quick quiz: who is right in this relationship?",
      answers: ["Zhibek", "Also Zhibek"],
      text: "Correct. You're learning, and so am I." },

    { type: "photo", photo: { src: "5310204282839704736.jpg", focus: "50% 12%" }, color: "raspberry",
      title: "My dignity, last seen here",
      text: "One pink bow. No resistance at all." },

    { type: "pie", color: "powder",                                        // JOKE: should add up to 100
      title: "Our plans this year",
      slices: [["\"We should go there!\"", 94], ["Went there", 6]],
      text: "Our list of saved places is doing great, though." },

    { type: "bars", color: "wine",                                         // JOKE
      title: "My heart rate",
      bars: [["Asleep", 58], ["Running", 142], ["Seeing you", 155], ["\"We need to talk\"", 240]],
      text: "You wanted to talk about dinner." },

    // A door can also show a photo: add  photo: "file.jpg"
    { type: "months", color: "powder", title: "The year, month by month",
      months: [                                                            // JOKE
        { name: "Jan", word: "New year, new us" },
        { name: "Feb", word: "Same us" },
        { name: "Mar", word: "Hungry" },
        { name: "Apr", word: "Still hungry" },
        { name: "May", word: "Let's join a gym" },
        { name: "Jun", word: "We did not" },
        { name: "Jul", word: "Ice cream" },
        { name: "Aug", word: "More ice cream" },
        { name: "Sep", word: "Healthy food" },
        { name: "Oct", word: "Never mind" },
        { name: "Nov", word: "Blanket season" },
        { name: "Dec", word: "Still you" },
      ] },

    { type: "number", value: 1, motif: "star", color: "peony",             // JOKE
      title: "brain cell we share",
      text: "It was your turn with it most of the year." },

    { type: "line", color: "snow",                                         // JOKE: 12 numbers, one per month, 0 to 100
      title: "How much I love you",
      points: [34, 38, 43, 47, 52, 58, 63, 26, 66, 74, 86, 104],
      text: "August is when you watched the next episode without me. After that, I ran out of wool." },

    { type: "award", color: "raspberry",                                   // JOKE
      title: "Blanket Thief of the Year",
      text: "The jury was unanimous. The jury was also freezing." },

    { type: "baubles", color: "wine",
      photos: [{ src: "5310204282839704763.jpg", focus: "50% 38%" }, { src: "5310204282839704742.jpg", focus: "62% 50%" }, { src: "5310204282839704743.jpg", focus: "50% 82%" }],
      title: "Okay, serious for a second",
      text: "These are the ones I keep going back to." },

    { type: "photo", photo: { src: "5310204282839704732.jpg", focus: "40% 50%" }, color: "powder",
      title: "I would do all of it again",
      text: "All 47 arguments too. Mostly for the 47 after." },

    // waits until she taps the button
    { type: "terms", color: "raspberry",
      title: "Terms and conditions for 2027",
      clauses: [
        "Fries ordered by one of us belong to both of us.",
        "At least one hoodie must be returned. We both know it won't be.",
        "\"I'm fine\" must come with subtitles.",
        "The boyfriend cannot be returned, exchanged or refunded.",
      ],
      button: "I agree",
      text: "Signed by Zhibek. No lawyer can help you now." },

    // Counts down to midnight live, then knits the new year.
    { type: "finale", motif: "heart", color: "wine",
      before: "Until our next year",
      after: "Happy New Year, {her}",
      text: "Same person next year, please." },

    /* Your song. Fill it in and move it above the finale to use it:
    { type: "song", photo: "5310204282839704763.jpg", color: "wine",
      title: "Song name", text: "Artist. Played until the neighbours knew the words." },
    */
  ],
};
