/* ═══════════════════════════════════════════════════════════════════════
   ✏️  CONTENT.JS — THE ONLY FILE YOU NEED TO EDIT
   ═══════════════════════════════════════════════════════════════════════

   Every word, link, colour, project, blog post and interest on the site
   comes from this file. Change something here, save, refresh the browser.

   You never need to touch index.html, work.html, blog.html,
   interests.html, post.html, project.html, site.js or styles.css.

   ── QUICK FORMATTING GUIDE ─────────────────────────────────────────────
   • Text goes between quotes:            "like this"
   • Every item in a list ends with a comma:  { ... },
   • To use a quote mark inside text, use the curly ones: ’ “ ”
   • *word*      → shows the word in the italic serif font (headings only)
   • [[word]]    → shows the word in your accent colour (about statement)
   • Colours are hex codes, e.g. "#c6ff3d". Pick some at https://coolors.co
   • Dates are written "YYYY-MM-DD", e.g. "2026-11-30"
   • Images: put the file in this folder and write its name, e.g. "me.jpg".
     Leave it "" (empty) to show a coloured card instead.

   ── FILL IN ONCE, USED EVERYWHERE ──────────────────────────────────────
   Section 1 holds your details. Anywhere else in this file, write one of
   these inside the quotes and the site swaps in the real thing:

     {name}       your full name            {email}      your email
     {firstName}  first word of your name   {linkedin}   your LinkedIn link
     {handle}     your name, lowercase      {github}     your GitHub link
                  with no spaces            {resume}     your resume link
     {role}       your role                 {blogIntro}  your blog intro
     {location}   your location

   Colours work the same way, from section 2:
     {accent}  {accent2}  {accent3}  {textColor}

   So to change your name on the whole site, change the "name" line only.
   You can use these in blog posts too: "Hi, I’m {firstName}."

   If the page goes blank after an edit, you probably deleted a comma,
   quote or bracket. Undo your last change and try again.
   ═══════════════════════════════════════════════════════════════════════ */

const SITE = {

  /* ─────────────────────────────────────────────────────────────────────
     1. YOUR DETAILS — fill these in once; they appear everywhere
     ───────────────────────────────────────────────────────────────────── */
  name: "Shivank Ahuja",
  role: "Builder · Designer · Student",
  location: "Austin, Texas",
  email: "shivank.ahuja3@gmail.com",
  linkedin: "",                              // e.g. "https://linkedin.com/in/yourname"
  github: "https://github.com/ShivankA3",
  resume: "",                                // a link, or a file in this folder like "resume.pdf"
  blogIntro: "Notes, essays and things I’ve figured out along the way.",  // home page + Blog page

  // Anything left as "" is hidden: no button shows up until you fill it in.

  // These build themselves from the details above. Change them only if you want different wording.
  logo: "{handle}",                          // small text in the top-left corner
  description: "Personal portfolio of {name} — things I’ve built and what I learned.", // shows in Google results
  timeZone: "auto",                          // "auto" = visitor’s clock, or e.g. "America/Chicago"


  /* ─────────────────────────────────────────────────────────────────────
     2. LOOK & FEEL
     ───────────────────────────────────────────────────────────────────── */
  theme: {
    accent: "#c6ff3d",       // main highlight colour (buttons, menu, links)
    accent2: "#ff6b3d",      // second colour, used in the home-page blob
    accent3: "#3dd6ff",      // third colour, used in the home-page blob
    background: "#0b0b0c",   // page background
    text: "#f2efe9",         // main text colour
    grain: true,             // subtle film-grain texture: true or false
    customCursor: true,      // glowing dot cursor: true or false
  },


  /* ─────────────────────────────────────────────────────────────────────
     3. INDEX MENU — the full-screen menu behind the "Index" button
        Reorder the lines to reorder the menu. Set show: false to hide a page.
        Hidden pages keep all their content; set show: true to bring them back.
        Interests also stays hidden until section 7 has something in it.
        (Counts like "(05)" next to Work/Blog/Interests are added automatically.)
     ───────────────────────────────────────────────────────────────────── */
  menu: [
    { page: "home",      label: "Home",      hint: "start here",          show: true },
    { page: "work",      label: "Work",      hint: "things I’ve built",   show: true },
    { page: "teams",     label: "Teams & Clubs", hint: "what I’m part of", show: true },
    { page: "blog",      label: "Blog",      hint: "things I’ve written", show: false },   // ← blog is off; change to true to turn it on
    { page: "interests", label: "Interests", hint: "what I’m into",       show: true },
    { page: "contact",   label: "Contact",   hint: "say hello",           show: true },
  ],


  /* ─────────────────────────────────────────────────────────────────────
     4. HOME PAGE
     ───────────────────────────────────────────────────────────────────── */
  home: {
    heroLines: ["hey,", "i’m *{name}.*"],   // the big animated greeting; each "..." is a new line
    photo: "me.jpeg",                         // your portrait. Add a file with this exact name next to content.js; until then nothing shows
    sticker: "",                              // little tag on the corner of your photo, e.g. "currently: building ✦"

    // Your intro paragraph. It lights up word by word as visitors scroll.
    statement: "I’m a student in Austin who builds things for [[real people]]. Apps of mine include CareLoop, which makes life easier for [[caregivers]], and CardKave, which helps [[Pokémon collectors]] find their community.",

    // Numbers that count up. Keep it to 3 (or 2/4). Empty = hidden. Example line:
    //   { number: 2, suffix: "+", label: "Apps built" },
    stats: [],

    workIntro: "Building things is how I think out loud. Hover a row to peek.",
    interestsBand: "Off the clock",           // label on the scrolling band of interests
    blogHighlights: 3,                        // how many posts to show on the home page
  },


  /* ─────────────────────────────────────────────────────────────────────
     5. WORK — your projects
        featured: true  → also shown on the home page
        url             → where clicking the row goes ("#" = nowhere yet)
        image           → screenshot shown when hovering ("" = coloured card)
        tags            → used for the filter buttons on the Work page

        Want a full page for a project, like CareLoop below? Also add:
        slug            → short id for its web address: letters, numbers, dashes
        video           → a Vimeo or YouTube link, or a file like "demo.mp4"
        body            → the write-up, between ` backticks (same formatting
                          as blog posts, see section 6)
        linkLabel       → words on the button that opens the url
        Clicking the row then opens that page instead of the url.
     ───────────────────────────────────────────────────────────────────── */
  workPage: {
    title: "Work*.*",
    subtitle: "Building things is how I think out loud. Filter by topic, or hover a row to peek.",
  },
  projects: [
    {
      name: "CareLoop",
      slug: "careloop",
      year: 2025,
      blurb: "an app that lightens the load for caregivers",
      tags: ["Mobile", "Health", "Award"],
      color: "{accent}",
      image: "",
      featured: true,
      url: "https://www.congressionalappchallenge.us/25-TX37/",
      linkLabel: "See the announcement",
      video: "https://vimeo.com/1131555481",
      body: `CareLoop is a mobile app that helps caregivers manage and monitor several patients in one place. It aims to cut down their workload and stress, and points them to emotional support and financial resources when they need it.

**Winner of the 2025 Congressional App Challenge** in Texas’s 37th District, selected by Rep. Lloyd Doggett.

## How it started

We first set out to help dementia patients keep track of their schedules and stay safe. Talking to caregivers, social workers and doctors showed us another problem: the stress and burnout of the people looking after them. So we built the app around caregivers.

![Presenting CareLoop to the Broadcom Foundation’s CFO and Broadcom’s Vice President of Global Marketing. Photo: [Broadcom Foundation](https://broadcomfoundation.org/programs/congressional-app-challenge/)](careloop-capitol.jpg)

## What I did and learned

- For the 2025 Congressional App Award Cycle, 3 of my friends and I made CareLoop, an app that helps the caregivers of elderly patients with terminal illnesses, such as dementia. The app helps them organize their day-to-day lives, through a variety of useful features.
- Went in-person to interview real caregivers, collect survey data, and feedback on our app from the target consumer.
- A photo of me presenting our app to the Broadcom Foundation’s CFO and Broadcom’s Vice President of Global Marketing got featured on the Broadcom Foundation’s website.
- Developed the app, created a presentation board, and presented the app to senators, house representatives, and professionals in the field in the U.S. Capitol in Washington D.C.
- Went through the engineering process, by identifying a problem, testing prototypes, getting feedback, and coming up with a functional solution to the problem.`,
    },
    {
      name: "CardKave",
      slug: "cardkave",
      year: 2026,
      blurb: "a local home for Pokémon card collectors",
      tags: ["Web", "Community", "Startup"],
      color: "#f55b43",
      image: "cardkave-home.jpg",
      featured: true,
      url: "https://cardkave.com",
      linkLabel: "Visit CardKave",
      video: "",
      body: `CardKave is a community platform for Pokémon Trading Card Game collectors, organized by city and starting in Austin. It helps you find nearby collectors, set up trades and discover local events, all in one place. I’m the founder and sole developer.

![The CardKave homepage](cardkave-home.jpg)

## The problem

Collectors are scattered across Discord servers, Facebook groups and marketplaces, and few of those are organized by city. That makes three things harder than they should be:

- **Trading safely.** Online, you can’t inspect a card before you trade for it.
- **Finding a good trade.** Both people need to have a card the other one wants. When no match turns up, most of the collectors I asked sell the card instead, usually for less than it’s worth.
- **Joining in.** Walking into a room full of strangers is a tough way to start.

I surveyed 19 collectors through an Austin Pokémon Discord. 16 had received a fake card or been scammed online, and 14 said finding their local community was hard.

> 12 of the 19 said they’d use a free app that matches local trades. Another 6 said maybe.

## How it works

- **Add your cards.** Build a collection of what you own and a wishlist of what you’re hunting for.
- **Get matched.** CardKave compares collections and wishlists in your city, then suggests trades where both sides get something they want.
- **Make the deal.** Propose a trade and work out the details in messages attached to it, so there’s a record of what was agreed.
- **Meet up.** Trade in person at a local store or event, where you can check the card first.

There are also local groups, a community feed, deck building, and events you can RSVP to.

![An event page on CardKave](cardkave-event.png)

## Built with privacy in mind

Your location is only ever shown as a city, RSVP lists are hidden from other users, and CardKave doesn’t sell user data.

## What I did

- Designed and built the web app myself.
- Surveyed local collectors to test whether the problem was real.
- Compared CardKave with the marketplaces, collection apps and group chats that collectors use today.
- Wrote a full business plan covering customers, pricing, costs, risks and a three-year financial model.

## What’s next

The plan is to launch in Austin in January 2027, then expand to Houston, San Antonio and Dallas and release a mobile app in 2028.`,
    },
    {
      name: "Robotics Camp",
      slug: "robotics-camp",
      year: 2026,
      blurb: "teaching kids to build robots that dodge obstacles",
      tags: ["Robotics", "Arduino", "Teaching"],
      color: "#ec6fc4",
      image: "robotics-camp-flyer.jpg",
      featured: true,
      url: "#",
      video: "",
      body: `I led a robotics camp for kids in the nearby area, teaching the basics of robotics using Arduinos and sensors. It ended with a capstone project, where students put together everything they learned to build a functioning obstacle-avoiding robot.

## What I taught

An Arduino is a small, programmable circuit board, and it makes a great first robot brain. You write a few lines of code, upload them, and something in the real world moves. The camp was built around three ideas that show up in almost every robot:

- **Sense:** sensors tell the robot what’s around it.
- **Think:** code running on the Arduino decides what to do about it.
- **Act:** motors carry out that decision.

## The capstone

The obstacle-avoiding robot brings all three together. It drives forward, notices when something is in the way, and steers around it without anyone touching a remote. When it doesn’t work the first time, you have to figure out whether the problem is in the wiring, the code or the build, which is what real engineering feels like.

Every student took their robot home.

## What I did

- Designed the curriculum, capstone project, and marketing campaign, and completed every step from start to finish.
- Gained hands-on experience explaining complex topics to people unaware of the field.
- Received 5-star reviews from the parents of all 5 kids who attended.

## What I learned

**The hardest thing to explain** was how the sensors on our robot functioned. So I made an interactive diagram and used Snap Circuits to show how they worked, which let the kids see the idea in action instead of just hearing about it.

**Next time,** I’d make the robot a bit more complicated so the kids could learn even more. Some parts were pretty easy to build this time.

## Try it: how a robot senses distance

@[Interactive diagram of a distance sensor](distance-sensor.html)

## What parents said

> “Shivank did a fabulous job at conducting this camp, instilling interest in the boys and keeping them well engaged! [Student] thoroughly enjoyed it, thanks to Shivank! He will miss them all”

> “Thank you so much! [Student] has been enjoying camp so much this week! He’s even showing to his brother the scripting and coding he’s been doing too!”

## The cohorts

The camp ran twice in summer 2026, Monday to Friday from 10 am to 12:30 pm, with all supplies included.

![Cohort 1 · May 25–29](camp-may.jpeg)
![Cohort 2 · July 20–24](camp-july.jpeg)

## The flyer

![The flyer I made for the camp](robotics-camp-flyer-public.jpg)`,
    },
  ],


  /* ─────────────────────────────────────────────────────────────────────
     6. BLOG — currently OFF (turn it on in section 3). Add posts below
        before you do. Newest first is done for you.
        slug      → short id used in the web address: letters, numbers, dashes
        featured  → pinned to the top of the Blog page and the home page
        excerpt   → one-line teaser shown in lists
        body      → the post itself, between the ` backticks. Inside it:
                      blank line  = new paragraph
                      ## Heading  = section heading
                      > text      = big pull quote
                      - item      = bullet point
                      **bold**  *italic*  `code`  [link text](https://...)
                      ![caption](photo.jpg) on its own line = a photo
                        (two photo lines in a row sit side by side; a photo that isn’t
                        uploaded yet shows a “Photo coming soon” box)
                      @[title](page.html) on its own line = an interactive page
     ───────────────────────────────────────────────────────────────────── */
  blogPage: {
    title: "Blog*.*",
    subtitle: "{blogIntro}",
  },
  // Example post to copy between the [ ]:
  //   { slug: "my-post", title: "Title", date: "2026-12-30", tags: ["Notes"], color: "{accent}", featured: true,
  //     excerpt: "One-line teaser.", body: `Your post goes here.` },
  posts: [],


  /* ─────────────────────────────────────────────────────────────────────
     7. INTERESTS
     ───────────────────────────────────────────────────────────────────── */
  interestsPage: {
    title: "Interests*.*",
    subtitle: "The things I do when I’m not building — and the things that end up inspiring what I build.",
    cardsHeading: "Things I’m into",
    nowHeading: "Right now",
    stickersHeading: "Little things I love",
    stickersHint: "(drag them around)",
  },

  // Big cards. Hover (or tap on a phone) to flip and see the back.
  //   size: "wide" makes a card twice as wide, "tall" twice as tall, "" normal
  // Empty = hidden. Example line:
  //   { emoji: "🎧", title: "Music", text: "What you like about it.", back: "Text on the back.", color: "{accent3}", size: "" },
  interests: [],

  // "Right now" list. Change these whenever you like.
  // Empty = hidden. Example line:
  //   { label: "Reading", item: "A book title", note: "by the author" },
  now: [],

  // Small draggable stickers: short words or emoji + word.
  // Empty = hidden. Example:  stickers: ["☕ coffee", "🧩 puzzles"],
  stickers: [],


  /* ─────────────────────────────────────────────────────────────────────
     8. TEAMS & CLUBS — a section on the home page, below your projects
        Copy a { ... }, block to add another. Anything left as "" or [] is hidden.
        roles       → e.g. ["Programmer", "Driver"]
        years       → e.g. "2025 – now"
        text        → a sentence or two
        highlights  → bullet points: ["First thing", "Second thing"]
        url         → e.g. your team’s website; linkLabel = words on that link
        slug        → gives the team its own page, like FTC and DECA below; body = the writing on it
     ───────────────────────────────────────────────────────────────────── */
  teamsSection: {
    title: "Teams & *Clubs.*",
    subtitle: "What I’m part of outside of class.",
  },
  teams: [
    {
      name: "FTC",
      fullName: "FIRST Tech Challenge · Team 18886 Atlatl",
      roles: ["Hardware lead", "Software lead", "CAD design"],
      years: "2026–27 · rookie year",
      text: "My first year in FTC. I helped design and build our current robot, and I wrote all of its code.",
      highlights: ["In the top 40% of our league so far"],
      url: "",
      linkLabel: "",
      color: "#ff8fb1",   // pink, used on FTC’s card and page

      // TEAM LOGO: ftc-logo.png has a see-through background and light lettering, so it reads on the dark page.
      logo: "ftc-logo.png",
      logoAlt: "Team 18886 Atlatl",

      // ── FTC’s own page ──
      slug: "ftc",
      pageLabel: "See what I do on the team",
      body: `This is my rookie year in FTC, and my first year on **Team 18886 Atlatl**. I’m the hardware lead and the software lead, and I’m also part of the CAD design team.

## What I do

- **Design:** I helped design our current robot in CAD.
- **Build:** I built part of the robot.
- **Code:** I wrote all of the code that runs it.

## The season so far

We’re in the top 40% of our league, and the season is still going.`,

      // PORTFOLIO: add your PDF to this folder with this exact name and a button appears. Until then it’s hidden.
      portfolio: "ftc-portfolio.pdf",
      portfolioLabel: "Read our portfolio",

      // ROBOT DESIGN STAGES, oldest first. A stage stays hidden until you write its problem, change or
      // result, or upload its photo. Upload photos as ftc-stage-1.jpeg, ftc-stage-2.jpeg and so on
      // (.jpg and .png work too). Change the titles to fit, and copy a line to add more stages.
      // The whole section is switched off for now: change false to true to bring it back.
      showStages: false,
      stagesHeading: "How our robot evolved",
      stages: [
        { title: "The design",        problem: "", change: "", result: "", photo: "ftc-stage-1" },
        { title: "The first build",   problem: "", change: "", result: "", photo: "ftc-stage-2" },
        { title: "Fixing a problem",  problem: "", change: "", result: "", photo: "ftc-stage-3" },
        { title: "Our current robot", problem: "", change: "", result: "", photo: "ftc-stage-4" },
      ],
    },
    {
      name: "DECA",
      fullName: "Independent Business Plan (EIB)",
      roles: ["Competitor"],
      years: "2026–27 · first year",
      text: "My first year in DECA. I compete with my business plan for CardKave, the Pokémon card trading platform I’m building.",
      highlights: ["Advanced from Texas District 5 to the state competition", "Next up: state, in February 2027"],
      url: "",
      linkLabel: "",
      color: "{accent2}",

      // ── DECA’s own page ──
      slug: "deca",
      pageLabel: "See my DECA season",
      body: `This is my first year in DECA. I compete in **Independent Business Plan (EIB)**, where you write a full plan for starting a new business and present it to a judge. Mine is for [CardKave](project.html?p=cardkave), the platform I’m building to help Pokémon card collectors trade and meet up in their own city.

## The problem I started with

Collectors are spread across group chats, forums and marketplaces, and few of those are organized by city. To see whether that really bothered people, I surveyed 19 collectors through an Austin Pokémon Discord:

- **16 of 19** had received a fake card or been scammed online.
- **15 of 19** look for trades online first.
- **14 of 19** said finding their local community was hard.

> 12 of the 19 said they’d use a free app that matches local trades. Another 6 said maybe.

## My plan

- **The idea:** match collectors in the same city, so they can trade in person and check a card before they accept it.
- **The gap:** none of the platforms I reviewed combined local matching, in-person trading and local events.
- **Finding users:** partner with local game stores, go to card shows, post short videos and let friends invite friends.
- **Making money:** the main app stays free. Income comes from an optional premium plan, then from paid tools for stores and card shows.
- **Growing:** start in Austin in 2027, move to Houston, San Antonio and Dallas in 2028, then go beyond Texas.

## What went into it

- Surveying collectors and researching the size of the Austin market.
- Comparing CardKave with the marketplaces, collection apps and group chats people use now.
- Setting the assumptions behind a three-year financial model, then planning for what happens if growth is slower than expected.
- Designing and building the web app itself.

## The season so far

- **Districts:** I competed in Texas District 5 and advanced to state.
- **State:** Next up, in February 2027.`,
    },
  ],


  /* ─────────────────────────────────────────────────────────────────────
     9. CONTACT — shown at the bottom of every page
        primary: true  → the bright highlighted button
        copy           → clicking also copies this text (handy for email)
     ───────────────────────────────────────────────────────────────────── */
  contact: {
    heading: ["Let’s make", "something *good.*"],
    copiedMessage: "Email copied ✓",
    links: [
      { label: "Email",    href: "mailto:{email}", primary: true, copy: "{email}" },
      { label: "LinkedIn", href: "{linkedin}" },
      { label: "GitHub",   href: "{github}" },
      { label: "Resume",   href: "{resume}" },
    ],
  },

};
/* ═══════════════════════ end of the file you edit ═══════════════════════ */
