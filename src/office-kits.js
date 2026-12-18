  // 🧰 kits for every event on the year calendar (International Women's Day is written out in full above)
  //    P(social post, why line for the team email, welcome words) makes the ready-to-post words
  const P = (social, why, speech) => e => [
    ["📱 Social media post", social],
    ["✉️ Team email", `Subject: ${e.name}\n\nHi everyone,\n\nWe'd love for you to join us for ${e.name}${e.when ? " on " + e.when : ""}${e.time ? " at " + e.time : ""}${e.venue ? " in " + e.venue : ""}.\n\n${why}\n\nPlease reply by the end of the week so we can plan.\n\nThank you,\n${e.org || "[Your name]"}`],
    ["🎤 Welcome words", speech]
  ];
  const THANKS_SPOT = (title, line) => ({ title, line, ph: "What we're thankful for" });
  Object.assign(OY_KITS, {
    // ---------- 🎉 office fun ----------
    kickoff: {
      acts: [["goalwall", "🎯 Goals wall", "Add your goal to the goals wall", [[3, "Set up a goals board or flip chart with markers"]]],
        ["lookback", "📸 Year-in-pictures slideshow", "Last year in pictures", [[10, "Ask the team for last year's best photos"], [2, "Put the slideshow together"]]],
        ["predict", "🔮 Predictions jar", "Predictions for the year ahead", [[2, "Print prediction slips and find a jar"]]],
        ["wordyear", "✨ Word of the year", "Everyone shares one word for the year", [[1, "Bring sticky notes for everyone's word"]]]],
      posts: P("New year, fresh start! 🎉 Our team kicked off the year together with lunch, big goals and a lot of laughs. Here's to a great year ahead!",
        "It's a fresh start, and a chance to look back on last year, share our goals and enjoy a meal together.",
        "Welcome, everyone, and happy New Year! Thank you for everything you did last year. Today is about a fresh start: let's share our goals, cheer each other on and enjoy a good lunch together."),
      card: "💌 For the invitation, pick ✨ Classic Gold or 🥂 Midnight Champagne."
    },
    kindness: {
      acts: [["kindjar", "🫙 Kindness jar", "Read the kind acts from the jar", [[7, "Set up a kindness jar and slips"]]],
        ["notes", "💌 Thank-you notes station", "Write a thank-you note to a co-worker", [[5, "Buy blank cards and pens"]]],
        ["secretpal", "🤫 Secret kindness pals", "Reveal the secret kindness pals", [[10, "Draw names for secret kindness pals"]]],
        ["paycoffee", "☕ Pay-it-forward coffee", "Pay-it-forward coffee run", [[3, "Arrange a tab at a local coffee shop"]]]],
      posts: P("This week is Random Acts of Kindness week 💛 Our team is leaving notes, sharing coffee and finding small ways to make someone's day. Kindness is contagious!",
        "All week we'll be doing small kind things for each other and our community. Every kind act counts, big or small.",
        "Welcome to kindness week! The idea is simple: do one kind thing each day and tell us about it. Small things make a big difference."),
      fund: 1, card: "💌 Send kindness with the 🌼 Thank You card. For the invitation, pick 🌼 Thank You Bouquet."
    },
    appreciation: {
      acts: [["thankwall", "🌟 Thank-you wall", "Read the thank-you wall", [[7, "Put up a wall or board for thank-you notes"]]],
        ["shoutouts", "📣 Shout-outs from managers", "Shout-outs from the managers", [[10, "Ask each manager for two or three shout-outs"]]],
        ["treatcart", "🧁 Treat cart", "The treat cart comes around", [[5, "Order treats for the cart"]]],
        ["swag", "🎁 Small thank-you gifts", "Hand out the thank-you gifts", [[21, "Choose and order a small gift for everyone"]]]],
      posts: P("Happy Employee Appreciation Day! 🌟 Our team is the heart of everything we do. Thank you for your hard work, your ideas and your kindness.",
        "It's our chance to say a big thank you to every person on the team.",
        "Welcome, everyone. Today is all about you. Thank you for the work you do every day, the problems you solve and the way you look after each other. Enjoy today: you've earned it."),
      spot: THANKS_SPOT("Thank You", "With thanks for everything you do,"), card: "💌 Pick the 🌼 Thank You card. For the invitation, pick 🌼 Thank You Bouquet."
    },
    adminpros: {
      acts: [["flowers", "💐 Flowers or a plant", "Present the flowers", [[7, "Order flowers or a desk plant"]]],
        ["lunchout", "🍽️ Thank-you lunch", "Thank-you lunch", [[14, "Book the restaurant or order lunch"]]],
        ["cardsign", "✍️ Card signed by the team", "Present the signed card", [[5, "Pass a card around the team to sign"]]]],
      posts: P("Happy Administrative Professionals Week! 💐 A huge thank you to the people who keep everything running. We couldn't do it without you.",
        "We want to say thank you to the administrative professionals who keep everything running smoothly.",
        "Thank you for everything you do, from the calendars and the phones to the thousand things nobody sees. This week is for you."),
      spot: THANKS_SPOT("Thank You", "With gratitude for keeping everything running,"), card: "💌 Pick the 🌼 Thank You card."
    },
    earth: {
      acts: [["cleanup", "🧤 Park or street clean-up", "Clean-up time", [[14, "Choose a park or street and get permission"], [7, "Borrow gloves, bags and grabbers"]]],
        ["plant", "🌱 Tree or garden planting", "Planting time", [[14, "Buy plants or seedlings"]]],
        ["swapshop", "♻️ Swap or e-waste drive", "Swap table and e-waste drop-off", [[10, "Find out where to drop off e-waste"]]],
        ["greenlunch", "🥗 Zero-waste lunch", "Zero-waste lunch", [[7, "Ask everyone to bring reusable dishes"]]]],
      posts: P("Happy Earth Day! 🌍 Our team spent the day cleaning up our neighbourhood. Small hands, big difference.",
        "We'll be giving back to the planet together. Please wear comfy clothes and shoes you don't mind getting dirty.",
        "Happy Earth Day, everyone. Thank you for giving your time today. Let's look after the place we all share."),
      card: "💌 For the invitation, pick 🌸 Spring Garden."
    },
    easter: {
      acts: [["egghunt", "🥚 Egg hunt", "Office egg hunt", [[7, "Buy plastic eggs and treats"], [1, "Hide the eggs"]]],
        ["bonnet", "👒 Spring hat contest", "Spring hat contest and voting", [[7, "Announce the hat contest"]]],
        ["springbrunch", "🥐 Spring brunch", "Brunch is served", [[10, "Order the brunch"]]]],
      posts: P("Happy spring from our team! 🌷 Eggs were hunted, treats were shared and everyone had a great time.",
        "We'll celebrate the season with good food and a little spring fun.",
        "Happy spring, everyone! Grab a plate, find an egg and enjoy a break together."),
      card: "💌 Pick the 🐣 Easter or 🌸 Spring card. For the invitation, pick 🌸 Spring Garden."
    },
    wellness: {
      acts: [["steps", "👟 Step challenge", "Step challenge check-in", [[14, "Set up teams and a way to log steps"]]],
        ["walkgroup", "🚶 Lunchtime walk group", "Group walk", [[7, "Plan a safe walking route"]]],
        ["stretch", "🧘 Stretch or yoga break", "Stretch break", [[10, "Book an instructor or find a video"]]],
        ["healthysnack", "🍎 Healthy snack bar", "Healthy snack bar", [[3, "Order fruit, nuts and water"]]]],
      posts: P("Our team is stepping up for wellness this month 👟 Walks, stretches and a little friendly competition.",
        "We'll take a break together to move, stretch and look after ourselves. Everyone is welcome, at any pace.",
        "Thanks for joining us. This isn't about being the fastest. It's about taking a break and looking after yourself."),
      card: "💌 For the invitation, pick 🌸 Spring Garden or ☀️ Sunny Summer."
    },
    pizza: {
      acts: [["vote", "🗳️ Vote on the toppings", "Vote for the best pizza", [[10, "Send a topping survey"]]],
        ["pizzatrivia", "🎲 Lunchtime trivia", "Lunchtime trivia", [[3, "Write 10 fun trivia questions"]]]],
      posts: P("Pizza party! 🍕 Nothing brings a team together like a good slice.",
        "Lunch is on us. Please tell us about any allergies or dietary needs.",
        "Thanks for all your hard work, everyone. Grab a slice and enjoy!"),
      card: "💌 For the invitation, pick 🎉 Fun Festive or ☀️ Sunny Summer."
    },
    bbq: {
      acts: [["lawngames", "🥏 Lawn games", "Lawn games: bean bags, frisbee, ladder toss", [[7, "Borrow or buy lawn games"]]],
        ["grill", "🔥 Grill master", "The grill is on", [[7, "Choose the grill master and check the propane"]]],
        ["raindate", "☔ Rain plan", "", [[7, "Book an indoor backup space"]]],
        ["sunscreen", "🧴 Shade and sunscreen", "", [[3, "Bring a tent, sunscreen and water"]]]],
      posts: P("Summer BBQ day! ☀️🍔 Our team traded desks for lawn chairs. Thanks to everyone who came out!",
        "Join us for burgers, games and sunshine. Bring a hat and sunscreen.",
        "Welcome to the summer BBQ! Grab a plate, find some shade and enjoy the afternoon together."),
      card: "💌 For the invitation, pick ☀️ Sunny Summer."
    },
    icecream: {
      acts: [["sundaebar", "🍨 Build-your-own sundae bar", "Sundae bar opens", [[3, "Buy ice cream, toppings, bowls and spoons"]]],
        ["truck", "🚚 Ice cream truck", "The ice cream truck arrives", [[21, "Book a local ice cream truck"]]]],
      posts: P("Ice cream social 🍦 The sweetest break of the summer!",
        "Take a break and cool off with us. There will be dairy-free options too.",
        "Grab a bowl and pile on the toppings. Thanks for all your hard work!"),
      card: "💌 For the invitation, pick ☀️ Sunny Summer."
    },
    learning: {
      acts: [["speaker", "🎤 Guest speaker", "Guest speaker", [[21, "Invite a speaker and agree on the topic"]]],
        ["skillswap", "🔄 Skill swap", "Skill swap: teach each other", [[10, "Ask who would like to teach a 10-minute skill"]]],
        ["qa", "❓ Questions and answers", "Questions and answers", [[2, "Collect questions ahead of time"]]]],
      posts: P("Lunch and learn today 📚 Our team is always learning, and lunch makes it even better.",
        "Bring your questions and your appetite. Lunch is provided.",
        "Welcome, everyone, and thank you to our speaker for being here. Grab your lunch and let's learn something new."),
      card: "💌 For the invitation, pick ✨ Classic Gold."
    },
    boss: {
      acts: [["bosscard", "✍️ Card signed by the team", "Present the card", [[5, "Pass a card around to sign"]]],
        ["bosstreat", "🧁 Coffee and treats", "Coffee and treats", [[3, "Order coffee and treats"]]]],
      posts: P("Happy Boss's Day to a leader who makes our team better every day. Thank you! 🙌",
        "We'd like to say thank you to our leaders with a short get-together.",
        "We just wanted to take a moment to say thank you for leading us, backing us and making this a great place to work."),
      spot: THANKS_SPOT("Thank You", "With thanks for your leadership,"), card: "💌 Pick the 🌼 Thank You card."
    },
    costume: {
      acts: [["costumes", "🎭 Costume parade and voting", "Costume parade and voting", [[7, "Make voting slips and a ballot box"]]],
        ["pumpkins", "🎃 Pumpkin carving or decorating", "Pumpkin contest judging", [[7, "Buy pumpkins, markers and carving kits"]]],
        ["treats", "🍬 Trick-or-treat at desks", "Trick-or-treat at the desks", [[3, "Buy candy, including nut-free treats"]]],
        ["spookydecor", "🕸️ Spooky decorations", "", [[5, "Buy decorations"]]]],
      posts: P("Happy Halloween from our team! 🎃 The costumes were amazing and the candy didn't last long.",
        "Wear a costume (or not) and join the fun. There will be prizes for the best costume and pumpkin.",
        "Happy Halloween, everyone! Great costumes. Vote for your favourite, grab some treats and have fun."),
      card: "💌 Pick the 🎃 Halloween card. For the invitation, pick 🎃 Spooky Halloween."
    },
    thanksgiving: {
      acts: [["gratwall", "🍂 Gratitude wall", "Read the gratitude wall", [[7, "Put up a gratitude wall with leaf cut-outs"]]],
        ["foodshare", "🥫 Food bank donation box", "Food bank donation update", [[14, "Set up a food bank donation box"]]],
        ["piecontest", "🥧 Pie contest", "Pie tasting and voting", [[7, "Ask for pie bakers"]]]],
      posts: P("Happy Thanksgiving from our team 🍂 We're thankful for each other, our clients and our community.",
        "Bring a dish to share if you can. We'll share what we're thankful for.",
        "Happy Thanksgiving, everyone. Thank you for being such a great team. Let's eat, and share one thing we're thankful for."),
      fund: 1, card: "💌 Pick the 🍂 Thanksgiving card. For the invitation, pick 🍂 Autumn Harvest."
    },
    drive: {
      acts: [["dropbox", "📦 Donation drop-off box", "Donation update", [[21, "Choose the charity and ask what they need"], [14, "Set up the drop-off box and a sign"]]],
        ["teamchallenge", "🏆 Team challenge", "Announce the winning team", [[14, "Split into teams with a friendly goal"]]],
        ["delivery", "🚚 Drop off together", "Drop off the donations", [[3, "Book a time to drop off the donations"]]]],
      posts: P("Our team's food and toy drive is on! 🎁 Every item helps a family in our community. Thank you to everyone who has given.",
        "We're collecting donations for a local charity. Every item makes a difference.",
        "Thank you, everyone. Look at this pile! Your kindness is going straight to families in our community."),
      fund: 1, card: "💌 For the invitation, pick 🌼 Thank You Bouquet or 🎉 Fun Festive."
    },
    holiday: {
      keep: 1, acts: [],
      posts: P("Happy holidays from our team! ✨ Thank you for a wonderful year together.",
        "It's time to celebrate the year together with good food, a few games and a lot of fun.",
        "Welcome, everyone, and happy holidays! Thank you for all your hard work this year. Tonight is about celebrating you."),
      card: "💌 Pick any Christmas or New Year card. For the invitation, pick ✨ Classic Gold, 🌲 Cozy Pine Cone or 🎉 Fun Festive."
    },
    // ---------- 🤝 non-profit dates ----------
    donor: {
      acts: [["impact", "📊 One-page impact report", "", [[14, "Make a one-page impact report"]]],
        ["calls", "📞 Thank-you calls", "", [[7, "Split the donor list for thank-you calls"]]],
        ["story", "📖 One real story", "", [[14, "Write one real story of someone you helped (with permission)"]]]],
      posts: P("Thank you to every donor who made last year possible 💛 Because of you, we helped more people than ever. Here's what you made happen…",
        "We'll be calling and writing to our donors to say thank you and share what their gifts did.",
        "Thank you for helping us say thank you. Every call and every note reminds our donors that their gift mattered."),
      spot: THANKS_SPOT("Thank You", "With deep gratitude for your support,"), card: "💌 Pick the 🌼 Thank You card."
    },
    ngoday: {
      acts: [["behind", "📸 Behind-the-scenes posts", "", [[7, "Take photos of the team at work"]]],
        ["open", "🚪 Open house", "Open house tours", [[14, "Invite supporters to visit"]]]],
      posts: P("Happy World NGO Day! 🌍 Today we celebrate the people and organizations working every day for a better community. Thank you for being part of ours.",
        "World NGO Day is a chance to celebrate our work and the people who make it possible.",
        "Happy World NGO Day. Thank you to our staff, volunteers and supporters. None of this happens without you."),
      fund: 1, card: "💌 Pick the 🌼 Thank You card."
    },
    springappeal: {
      acts: [["appealletter", "✉️ Appeal letter and email", "", [[28, "Write the letter, email and posts"]]],
        ["matching", "🤝 Matching gift", "", [[42, "Ask a business or donor to match gifts"]]],
        ["update", "📣 Mid-appeal update", "", [[7, "Post an update on progress"]]]],
      posts: P("Our spring appeal is here 🌷 Your gift today helps us [what you do]. Every dollar counts. Donate at [link].",
        "Our spring appeal is underway. Please share it with your friends and family.",
        "Thank you for helping with the appeal. Every share and every gift brings us closer to our goal."),
      fund: 1, card: "💌 For thank-yous, pick the 🌸 Spring or 🌼 Thank You card."
    },
    volweek: {
      acts: [["volstories", "📖 Volunteer stories", "Read the volunteer stories", [[14, "Collect a few volunteer stories"]]],
        ["volawards", "🏅 Volunteer awards", "Volunteer awards", [[14, "Choose award winners"]]],
        ["volphoto", "📸 Group photo", "Group photo", [[1, "Bring a camera or phone tripod"]]]],
      posts: P("Thank you to our amazing volunteers 💛 You give your time, your energy and your hearts, and our community is better for it.",
        "We're celebrating our volunteers with food, stories and a big thank you.",
        "Thank you for everything you give. Our work simply wouldn't happen without you."),
      spot: THANKS_SPOT("Volunteer of the Year", "With thanks for your time and your heart,"), card: "💌 Pick the 🌼 Thank You card. For the invitation, pick 🌼 Thank You Bouquet."
    },
    access: {
      acts: [["acctour", "♿ Accessibility walk-through", "Accessibility walk-through", [[14, "Walk the space with the checklist below"]]],
        ["accspeaker", "🎤 Guest speaker", "Guest speaker", [[21, "Invite a speaker with lived experience (and pay them)"]]]],
      posts: P("It's National Accessibility Week ♿ We're looking at how to make our spaces, events and services welcoming for everyone.",
        "We'll learn together and look at how we can make our work more accessible.",
        "Thank you for being here. Accessibility helps all of us. Let's listen, learn and make one real change this week."),
      fairTitle: "♿ Accessibility check", fair: ["Step-free entrance and a clear path", "Accessible washroom nearby", "Captions on videos and slides", "Large, clear print on signs and handouts", "A quiet space to step away", "Ask about needs on the invitation"],
      card: "💌 For the invitation, pick 🌸 Spring Garden."
    },
    indigenous: {
      acts: [["localevent", "🪶 Go to a local event together", "", [[14, "Find a local National Indigenous Peoples Day event"]]],
        ["indspeaker", "🎤 Invite a speaker or Elder", "Guest speaker", [[28, "Invite a local speaker or Elder and offer an honorarium"]]],
        ["indbuy", "🛍️ Support Indigenous businesses", "", [[10, "Order food or gifts from an Indigenous-owned business"]]]],
      posts: P("Today is National Indigenous Peoples Day. We honour the heritage, cultures and contributions of First Nations, Inuit and Métis Peoples, and we're committed to keep learning.",
        "We'll take time to learn, listen and take part in local events.",
        "Thank you for being here. Today we listen and learn, and we thank our guest for sharing with us."),
      card: "💌 No card needed. Share the post above."
    },
    gala: {
      acts: [["auction", "🔨 Silent auction", "Silent auction closes", [[30, "Gather auction items"], [3, "Print bid sheets"]]],
        ["paddle", "🙋 Paddle raise", "Paddle raise", [[14, "Choose what the paddle raise funds"]]],
        ["sponsors", "🤝 Sponsor thank-yous", "Thank the sponsors", [[120, "Ask sponsors"], [7, "Print sponsor signs"]]],
        ["gstory", "🎤 Impact story", "Impact story", [[21, "Choose a speaker to share a real story"]]]],
      posts: P("What a night! ✨ Thank you to everyone who came to our gala. Together we raised [amount] for [cause].",
        "Join us for an evening of food, fun and giving. Every ticket supports our work.",
        "Good evening, and welcome. Thank you for being here and for supporting our work. Tonight, every bid and every gift changes lives."),
      fund: 1, spot: THANKS_SPOT("Thank You", "With thanks for your generous support,"), card: "💌 For the invitation, pick ✨ Classic Gold or 🥂 Midnight Champagne."
    },
    fiscal: {
      acts: [["numbers", "📊 Numbers review", "", [[21, "Gather income, spending and donations"]]],
        ["board", "🗂️ Board report", "", [[7, "Write a short board report"]]]],
      posts: P("Another year done! Thank you to everyone who supported our work this year. Watch for our impact report soon.",
        "We'll review the year's numbers and set goals for next year.",
        "Thank you all. Let's look at where we've been and where we're going."),
      card: ""
    },
    npday: {
      acts: [["staffthanks", "🌟 Staff and volunteer thank-you", "Thank-you moment", [[7, "Plan a small thank-you"]]],
        ["sharestory", "📸 Share your story", "", [[3, "Post photos of your team at work"]]]],
      posts: P("Happy National Nonprofit Day! 💛 Thank you to our staff, volunteers and donors who make our work possible.",
        "Today we celebrate the people who make our work happen.",
        "Happy National Nonprofit Day. Thank you for showing up for our community every day."),
      spot: THANKS_SPOT("Thank You", "With gratitude for all you do,"), card: "💌 Pick the 🌼 Thank You card."
    },
    charityday: {
      acts: [["vday", "🧤 Team volunteer day", "Volunteer together", [[21, "Choose a charity and book a time"]]],
        ["donmatch", "🤝 Gift matching", "", [[14, "Ask the company to match staff gifts"]]]],
      posts: P("Happy International Day of Charity! 🤝 Our team is giving back today. Small acts, big impact.",
        "We'll give back together as a team.",
        "Thank you for giving your time today. Let's make a difference together."),
      fund: 1, card: "💌 Pick the 🌼 Thank You card."
    },
    orange: {
      acts: [["wearorange", "🧡 Wear orange", "Group photo in orange", [[14, "Order orange shirts from an Indigenous-owned or approved seller"]]],
        ["orlearn", "📚 Learn together", "Watch or listen together", [[7, "Choose a video, book or talk to share"]]],
        ["ordonate", "💛 Donate", "", [[7, "Choose a survivors' or Indigenous-led charity"]]]],
      posts: P("Today we wear orange 🧡 for the National Day for Truth and Reconciliation. We honour residential school survivors, their families and the children who never came home. Every Child Matters.",
        "Please wear orange. We'll take some time to learn and reflect together.",
        "Thank you for wearing orange. Today we listen, learn and remember. Every Child Matters."),
      fund: 1, card: "💌 No card needed. Share the post above."
    },
    mentalhealth: {
      acts: [["mhtalk", "🧠 Wellness talk", "Wellness talk", [[21, "Invite a speaker or share your support program"]]],
        ["quiet", "🌿 Quiet room", "", [[3, "Set up a quiet room with tea and calm music"]]],
        ["mhwalk", "🚶 Walk and talk", "Walk and talk", [[3, "Plan a short walking route"]]]],
      posts: P("Today is World Mental Health Day 💚 It's okay to not be okay. Check in on each other, take a breath and look after yourself.",
        "We'll take some time to look after ourselves and each other. Support resources will be shared.",
        "Thank you for being here. Your mental health matters. Please take what you need today, and remember you're not alone."),
      card: "💌 Pick the 🌼 Thank You or 🌸 Spring card for a kind note."
    },
    givingtuesday: {
      acts: [["gtpost", "📱 Posts through the day", "", [[7, "Schedule posts for morning, noon and evening"]]],
        ["gtmatch", "🤝 Matching sponsor", "", [[42, "Ask a local business to match gifts"]]],
        ["gtlive", "🎥 Live total updates", "", [[1, "Choose who will post the live total"]]]],
      posts: P("It's GivingTuesday! 💛 Today your gift goes twice as far thanks to [sponsor]. Help us reach [goal]: [link]",
        "GivingTuesday is our biggest giving day of the year. Please share our posts all day long.",
        "Thank you for sharing, giving and cheering today. Let's reach our goal together!"),
      fund: 1, card: "💌 Pick the 🌼 Thank You card for donor thank-yous."
    },
    volday: {
      acts: [["voltreat", "☕ Volunteer coffee break", "Coffee and treats", [[3, "Order coffee and treats"]]],
        ["volnotes", "💌 Handwritten notes", "", [[7, "Write a note to each volunteer"]]]],
      posts: P("Happy International Volunteer Day! 💛 Thank you to every volunteer who gives their time to our community.",
        "We're saying thank you to our volunteers.",
        "Thank you, volunteers. You give the most precious thing there is: your time."),
      spot: THANKS_SPOT("Thank You", "With thanks for your time and your heart,"), card: "💌 Pick the 🌼 Thank You card."
    },
    yearend: {
      acts: [["yeletter", "✉️ Year-end letter", "", [[42, "Write the year-end letter and posts"]]],
        ["yeremind", "⏰ Last-chance reminder", "", [[3, "Send the December 31 reminder"]]],
        ["yereceipts", "🧾 Tax receipts ready", "", [[14, "Check the tax receipt process"]]]],
      posts: P("There's still time to make a difference this year 💛 Gifts made by December 31 get a tax receipt. Thank you for your support: [link]",
        "Our year-end appeal is on. Please share it with your friends and family.",
        "Thank you for a wonderful year. Every gift this month helps us start next year strong."),
      fund: 1, card: "💌 Pick the 🌼 Thank You card or a Christmas card for donor thank-yous."
    },
    // ---------- 🇨🇦 Canada ----------
    canadaday: {
      acts: [["redwhite", "🍁 Red-and-white dress day", "Group photo in red and white", [[7, "Announce red-and-white dress day"]]],
        ["catrivia", "🎲 Canada trivia", "Canada trivia", [[3, "Write 10 Canada trivia questions"]]],
        ["cake", "🎂 Canada Day cake", "Cake time", [[5, "Order a Canada Day cake"]]]],
      posts: P("Happy Canada Day from our team! 🍁 Wishing everyone a safe and happy long weekend.",
        "Wear red and white and celebrate Canada with us.",
        "Happy Canada Day, everyone! Grab a slice of cake and enjoy the long weekend."),
      card: "💌 Pick the 🍁 Canada Day card. For the invitation, pick 🍁 Canada Day Maple."
    },
    familyday: {
      acts: [["fdtreat", "🍪 Treat table", "Treats are out", [[3, "Order treats"]]], ["fdearly", "🕒 Early start to the weekend", "", [[7, "Get approval to leave a little early"]]]],
      posts: P("Happy Family Day! 💛 Wishing everyone a cozy long weekend with the people they love.",
        "A small treat to send you off into the long weekend.",
        "Thanks for a great week, everyone. Enjoy the long weekend with your families!"),
      card: "💌 For the invitation, pick ✨ Classic Gold or 🌼 Thank You Bouquet."
    },
    victoria: {
      acts: [["vdpatio", "☀️ Patio lunch", "Patio lunch", [[7, "Book a patio or set up outside"]]], ["vdplants", "🌱 Plant giveaway", "", [[5, "Buy small plants to give away"]]]],
      posts: P("Happy May long weekend! ☀️ Wishing everyone sunshine and a well-earned break.",
        "Let's kick off the long weekend together.",
        "Thanks, everyone! Enjoy the long weekend and the first taste of summer."),
      card: "💌 For the invitation, pick ☀️ Sunny Summer or 🌸 Spring Garden."
    },
    labourca: {
      acts: [["ldtreat", "🍦 Summer send-off treat", "Treat time", [[3, "Order treats"]]], ["ldthanks", "🙌 Team thank-you", "Thank the team", [[3, "Prepare a few words of thanks"]]]],
      posts: P("Happy Labour Day! Thank you to every worker who keeps our community running. Enjoy the long weekend!",
        "A small send-off before the last long weekend of summer.",
        "Thank you for your hard work this summer. Enjoy the long weekend!"),
      card: "💌 For the invitation, pick ☀️ Sunny Summer."
    },
    thanksgivingca: null,
    remembrance: {
      acts: [["silence", "🕊️ Two minutes of silence", "Two minutes of silence at 11 a.m.", [[1, "Set an alarm for 10:55 a.m."]]],
        ["poppies", "🌺 Poppies for the team", "", [[14, "Pick up poppies and donate to the Poppy Fund"]]],
        ["poem", "📜 Reading of In Flanders Fields", "Reading of In Flanders Fields", [[3, "Choose who will read"]]]],
      posts: P("Lest we forget. 🌺 Today we pause to remember and honour all who served, and those who gave their lives.",
        "We'll gather for two minutes of silence at 11 a.m. Please join us.",
        "Thank you for joining us. At 11 o'clock we'll pause for two minutes of silence to remember. Lest we forget."),
      fund: 1, card: "💌 Pick the 🌺 Poppies card."
    },
    // ---------- 🇺🇸 United States ----------
    mlk: {
      acts: [["service", "🧤 Service project", "Service project", [[21, "Choose a local service project"]]], ["mlkread", "📚 Read or listen together", "Reading together", [[7, "Choose a speech or reading to share"]]]],
      posts: P("Today we honour Dr. Martin Luther King Jr. with a day of service. A day on, not a day off. 💛",
        "We'll spend the morning giving back in our community.",
        "Thank you for giving your time today. Let's honour Dr. King's legacy with service."),
      fund: 1, card: "💌 Pick the 🌼 Thank You card for volunteers."
    },
    presidents: {
      acts: [["pdtreat", "🍪 Treat table", "Treats are out", [[3, "Order treats"]]], ["pdearly", "🕒 Early start to the weekend", "", [[7, "Get approval to leave a little early"]]]],
      posts: P("Happy Presidents' Day weekend! Wishing everyone a restful long weekend.",
        "A small treat to send you off into the long weekend.",
        "Thanks for a great week, everyone. Enjoy the long weekend!"),
      card: "💌 For the invitation, pick 🇺🇸 Stars and Stripes."
    },
    memorial: {
      acts: [["mdmoment", "🕊️ Moment of remembrance", "Moment of remembrance", [[3, "Choose who will say a few words"]]], ["mdflags", "🇺🇸 Flags and decorations", "", [[5, "Buy small flags and decorations"]]]],
      posts: P("This Memorial Day, we remember and honour those who gave their lives in service. 🇺🇸",
        "We'll take a moment to remember, then share a meal together.",
        "Thank you for being here. Let's take a moment to remember those who gave everything."),
      card: "💌 Pick the 🌺 Poppies card. For the invitation, pick 🇺🇸 Stars and Stripes."
    },
    juneteenth: {
      acts: [["jtlearn", "📚 Learn the history", "Learning moment", [[7, "Choose a video, book or speaker"]]], ["jtbuy", "🛍️ Support Black-owned businesses", "", [[10, "Order food from a Black-owned business"]]], ["jtspeaker", "🎤 Guest speaker", "Guest speaker", [[21, "Invite a speaker and offer an honorarium"]]]],
      posts: P("Happy Juneteenth! Today we celebrate freedom, reflect on history and commit to a more just future. ✊🏾",
        "We'll celebrate, learn and enjoy food from a local Black-owned business.",
        "Happy Juneteenth, everyone. Thank you to our guest for being here. Let's celebrate and learn together."),
      card: "💌 For the invitation, pick ☀️ Sunny Summer."
    },
    july4: {
      acts: [["rwb", "🇺🇸 Red, white and blue day", "Group photo", [[7, "Announce red, white and blue dress day"]]], ["ustrivia", "🎲 USA trivia", "USA trivia", [[3, "Write 10 trivia questions"]]], ["uspie", "🥧 Apple pie contest", "Pie tasting", [[7, "Ask for pie bakers"]]]],
      posts: P("Happy Fourth of July from our team! 🇺🇸🎆 Have a safe and happy holiday!",
        "Wear red, white and blue and celebrate with us.",
        "Happy Fourth of July, everyone! Grab a plate and enjoy the holiday."),
      card: "💌 Pick the 🇺🇸 Fourth of July card. For the invitation, pick 🇺🇸 Stars and Stripes."
    },
    laborus: null,
    veterans: {
      acts: [["vetthanks", "🎖️ Thank our veterans", "Thank-you moment", [[14, "Find out who on the team served"]]], ["vetdonate", "💙 Donate to a veterans' charity", "", [[7, "Choose a veterans' charity"]]]],
      posts: P("Happy Veterans Day. 🇺🇸 Thank you to all who served, and to their families.",
        "We'll take a short moment to thank the veterans on our team and in our community.",
        "Thank you for your service. We are grateful, today and every day."),
      fund: 1, spot: THANKS_SPOT("Thank You", "With gratitude for your service,"), card: "💌 Pick the 🌺 Poppies card."
    }
  });
  OY_KITS.thanksgivingca = OY_KITS.thanksgiving;
  OY_KITS.laborus = Object.assign({}, OY_KITS.labourca, { posts: P("Happy Labor Day! Thank you to every worker who keeps our community running. Enjoy the long weekend!", "A small send-off before the last long weekend of summer.", "Thank you for your hard work this summer. Enjoy the long weekend!") });
  // 🛒 what to look for in a store near you (ideas with nothing to buy get no cart)
  const KIT_SHOP = {
    potluck: "disposable plates and cutlery", catered: "catering", games: "party games", booth: "photo booth props", music: "bluetooth speaker rental",
    spotlight: "photo printing", hightea: "tea party supplies", filmclub: "bookstore", wtrivia: "party prizes",
    goalwall: "flip chart and markers", predict: "glass jar and party supplies", wordyear: "sticky notes", kindjar: "glass jar", notes: "blank thank you cards", paycoffee: "coffee shop",
    thankwall: "cork board", treatcart: "bakery", swag: "corporate gifts", flowers: "florist", lunchout: "restaurant", cardsign: "greeting cards", bosscard: "greeting cards", bosstreat: "bakery",
    cleanup: "work gloves and garbage bags", plant: "garden centre", swapshop: "electronics recycling", greenlunch: "reusable containers",
    egghunt: "plastic easter eggs", bonnet: "craft store", springbrunch: "bakery", steps: "pedometer", stretch: "yoga studio", healthysnack: "fruit platter",
    vote: "pizza", pizzatrivia: "party prizes", lawngames: "lawn games", grill: "propane refill", sunscreen: "sunscreen and pop-up tent",
    sundaebar: "ice cream and toppings", truck: "ice cream truck rental", costumes: "costume store", pumpkins: "pumpkins", treats: "halloween candy", spookydecor: "halloween decorations",
    gratwall: "craft paper leaves", foodshare: "food bank", piecontest: "pie", dropbox: "cardboard donation box", delivery: "food bank",
    impact: "print shop", volphoto: "phone tripod", volawards: "award plaques", voltreat: "bakery", volnotes: "thank you cards",
    auction: "silent auction bid sheets", sponsors: "sign printing", gala: "event venue",
    wearorange: "orange shirt every child matters", indbuy: "indigenous owned business", jtbuy: "black owned restaurant",
    redwhite: "canada day decorations", catrivia: "party prizes", cake: "bakery", fdtreat: "bakery", vdpatio: "patio restaurant", vdplants: "garden centre", ldtreat: "ice cream",
    poppies: "poppies", mdflags: "small american flags", rwb: "fourth of july decorations", ustrivia: "party prizes", uspie: "apple pie", pdtreat: "bakery", quiet: "calming tea"
  };
