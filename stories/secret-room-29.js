/* MysteryFate story: Room 29: Lost Property (drama) - the secret story, unlocked by finding 5 keepsakes */
(function () {
  'use strict';

  // ---- keepsakes: which you carry, which you gave back ----
  const IDS = ['biscuit', 'ring', 'microfilm', 'card', 'key', 'map-corner', 'letter', 'ticket'];
  const OWNER = {
    biscuit: 'The Narrator', ring: 'Teddy', microfilm: 'Frau Kranz', card: 'Theo',
    key: 'Tobias', 'map-corner': 'Needle', letter: 'Mum', ticket: 'The Extra',
  };
  const THING = {
    biscuit: 'one custard cream', ring: 'a gold wedding ring', microfilm: 'a microfilm canister',
    card: 'an appointment card', key: 'an iron lighthouse key', 'map-corner': 'a torn corner of vellum map',
    letter: 'a letter postmarked 2046', ticket: 'a drive-in ticket stub',
  };
  const held = (s) => IDS.filter((id) => s.keeps(id));
  const holding = (s) => IDS.filter((id) => s.keeps(id) && !s.has('ret_' + id));
  const returned = (s) => IDS.filter((id) => s.has('ret_' + id));
  const missing = (s) => IDS.filter((id) => !s.keeps(id));
  const list = (a) => (a.length <= 1 ? a[0] || '' : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
  const NUM = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];

  // True ending: (nearly) everything found, everything handed back, and you know who ran the office before you.
  const TRUE_READY = (s) => s.keepsakes() >= 7 && holding(s).length === 0 && s.get('before') === 'me';
  // Secret: gave The Extra his ticket, caught the blank tag that fell from the ceiling, and noticed the tag on his wrist.
  const SECRET_READY = (s) => s.has('ret_ticket') && s.has('caught_tag') && s.clue('extra_tag');
  const KNOWS_LATER = (s) => s.clue('handwriting') || s.clue('timestamp') || s.clue('first_entry');

  // ---- the owners: what they say at the counter ----
  const L = {
    biscuit: {
      intro: [
        "First in the queue is a tall man in a velvet smoking jacket, with a moustache so magnificent it probably has its own postcode. He holds a microphone. It is not plugged into anything.",
        { speaker: 'The Narrator', say: "Good evening. I am The Narrator. *The* Narrator. I have come to collect a biscuit. A custard cream, given to me in tribute by a squire, which simply *left* mid-crunch and turned up in some little story about *babysitting*, hidden from somebody called Gerald. I don't do babysitting. I do *epics.*" },
      ],
      have: ["In your left coat pocket, wrapped in its paper tag, is one custard cream. Unbroken. Slightly warm. The Narrator's nostrils flare from across the room."],
      lack: ["You pat your pockets. No biscuit. Whatever fell out of his story, it didn't fall to you."],
      give: [
        "You place the custard cream on the counter. The Narrator picks it up between finger and thumb, like a jeweller holding a diamond up to the light.",
        { speaker: 'The Narrator', say: "Oh, you *beautiful* clerk. And the clerk, who was tall and wise and had a *marvellous* face, returned the biscuit. See? I can be nice. It costs me almost nothing." },
        "He eats it in one bite. Crumbs fall on the counter like snow. You will be finding them for weeks.",
      ],
      handover: ["You slide the custard cream across. The Narrator inhales it with the noise of a small drain."],
      keep: [
        "You put the biscuit back in your pocket and pat it.",
        { speaker: 'The Narrator', say: "You... *thief.* You clerk-shaped *thief.* And the clerk, who smelled of old cardboard and had a forgettable face, was cursed to hear about this *forever.*" },
        "He does not leave. He sits on the bench by the door and narrates you, loudly, out of spite.",
      ],
      ask: [
        { speaker: 'The Narrator', say: "Lost? I didn't *lose* it. It was *taken.* One moment it was practically in my mouth, the next some grubby pair of fingers reached into the page and *plink.* Gone. Not a character. I know all my characters, I invented half of them. Those fingers came from *outside.*" },
      ],
      missing: [
        "You search under B, then C, then a shelf labelled *SNACKS (NARRATIVE)*. There is a gap the exact shape of a custard cream, and a tag with no biscuit on it.",
        { speaker: 'The Narrator', say: "Typical. *Typical.* And the clerk failed, as clerks so often do." },
      ],
      sorry: ["The Narrator gets nothing, and makes sure everyone knows it."],
    },
    ring: {
      intro: [
        "Behind him, a man in a slightly too-tight wedding suit hops from foot to foot. At his ankles sits a corgi in a tiny tuxedo, with perfect posture and absolutely no remorse.",
        { speaker: 'Teddy', say: "Hi! Hello. Sorry. Teddy. I'm the groom. Well, I *was* the groom. It's ongoing. We lost a ring. Clive hid them in a cake, long story, and when the cake came open there was a ring, a playing card and a *gap.* Someone said the other one turned up on a *spaceship.* How does a ring get to a spaceship?" },
        { speaker: 'The Narrator', say: "I'm still waiting for my *biscuit.*" },
        "The corgi's ears shoot straight up.",
        { speaker: 'Biscuit', say: "Wuff." },
        { speaker: 'Teddy', say: "Sorry, that's his name. Biscuit. Please don't say it again, he'll think it's dinner." },
      ],
      have: ["The ring is in your inside pocket. Plain gold, a tiny dent where something with very small teeth once tested it for flavour. It is the heaviest small thing you have ever carried."],
      lack: ["You do not have a ring. You have nothing that has ever been anywhere near a cake."],
      give: [
        "You slide the ring across the counter. Teddy stares at it, then at you, and bursts into tears so suddenly the corgi barks.",
        { speaker: 'Teddy', say: "It's got the dent! That's Biscuit's tooth! Oh my God. June's going to be... she'll be very calm about it, she's always calm, but on the *inside*..." },
        { speaker: 'Biscuit', say: "Wuff." },
        "He hugs you over the counter. It goes on for some time.",
      ],
      handover: ["You put the ring in Teddy's palm. He closes his hand on it like it might fly off to space again."],
      keep: [
        "You close your fist around the ring.",
        { speaker: 'Teddy', say: "Oh. Oh, okay. That's okay. Reverend Pettibone says the rings are a symbol and the promise is the thing. I'll use a ring pull. People do that. Probably." },
        "He goes. The corgi stays a moment longer to look at you with enormous, wounded eyes, then trots after him.",
      ],
      ask: [
        { speaker: 'Teddy', say: "Clive swears he only hid two, and he counted. He's a magician, counting is basically the whole act. He says someone reached right past him. Like a hand from the audience. Except there wasn't an audience." },
        "He looks around Room 29, at the shelves, at the dust, at you.",
        { speaker: 'Teddy', say: "Was there?" },
      ],
      missing: [
        "You search under R for *Ring*, W for *Wedding* and, out of desperation, C for *Clive*. Nothing, though the W shelf smells faintly of buttercream.",
        { speaker: 'Teddy', say: "That's fine! Ring pulls! It's fine!" },
      ],
      sorry: ["Teddy gets a sympathetic look, which is not a ring, though he thanks you for it anyway."],
    },
    microfilm: {
      intro: [
        "An old woman in a fur hat lights a cigarette directly under the NO SMOKING sign, without looking at it.",
        { speaker: 'Frau Kranz', say: "Kranz. I have come for a canister of film. Small, black, rattles like a pill box. In November 1983 it was in a matchbox in East Berlin. The next thing I hear, it is locked in a vault with a diamond, at some *party.* Film does not go to parties. Film goes into the dark, and then into the right hands. Or into the Spree." },
      ],
      have: ["The canister is in your pocket. You've been turning it over all night without noticing. It rattles softly, like teeth."],
      lack: ["You have no film. You have never, as far as you know, been to Berlin."],
      give: [
        "You set the canister on the counter. She doesn't snatch it. She covers it with her glove, slowly, the way you would shield a candle from a draught.",
        { speaker: 'Frau Kranz', say: "You did not open it." },
        "It is not a question. You shake your head anyway.",
        { speaker: 'Frau Kranz', say: "Good. It is better not to know what you are carrying. Most of the time. Not always." },
        "She leaves a cough sweet on the counter by way of payment. It is, as far as you can tell, a very old cough sweet.",
      ],
      handover: ["You hand her the canister. It vanishes into her coat so smoothly you wonder if you ever had it."],
      keep: [
        "You fold your hand over the canister.",
        { speaker: 'Frau Kranz', say: "Ah. So. You are one of those." },
        "She does not argue. She writes something in a tiny notebook, tears out the page and posts it into the pneumatic tube, and you have the cold, clear feeling of having been filed.",
      ],
      ask: [
        { speaker: 'Frau Kranz', say: "Lost? It was not lost. It was *carried.* There is a difference. I have carried things for thirty years. Whoever carried this one had soft hands and no papers and was in nobody's file. In my line of work, that is the most dangerous person in the world." },
      ],
      missing: [
        "The M shelf holds *Matchboxes (empty), Maps (folded wrong), Monocles.* No film.",
        { speaker: 'Frau Kranz', say: "Then it is still out there, in the dark. That is all right. Film is film, in the dark." },
      ],
      sorry: ["Frau Kranz gets an apology. She looks at it the way she looks at most things: as evidence."],
    },
    card: {
      intro: [
        "Next to her, a young man in a crisp grey uniform, with a name badge that says THEO and a smile that could light the building.",
        { speaker: 'Theo', say: "Hi! Welcome to... oh, sorry, habit. *You're* behind the desk. That's so weird. I'm usually the one behind the desk! I'm here about an appointment card? Déjà Vu, Inc.? One of our clients had it, and then it turned up on a café table in a totally different story, right between two phones." },
      ],
      have: ["In your pocket: a small stiff card in a friendly hand. **Déjà Vu, Inc. Your next session.** The number has been smudged by a thumb. Possibly yours."],
      lack: ["You have no appointment card. You check twice. You have never, you are fairly sure, forgotten anything important. You think."],
      give: [
        "You hand Theo the card. He reads it, and his smile goes soft at the edges.",
        { speaker: 'Theo', say: "Huh. You know, I keep one of these on my fridge at home. I don't know why. I don't remember who it's for. Thank you. Really. Welcome back! Sorry. I say that to everyone. It's a good thing to say to people." },
        "He tucks the card into his badge holder, right over his heart.",
      ],
      handover: ["You give Theo the card. He beams at it like it's an old friend."],
      keep: [
        { speaker: 'Theo', say: "Oh! You want to keep it? That's okay. Some people like a reminder. Some people like *not* having one. But if you ever get the feeling you've been somewhere before? You probably have. Come and see us." },
        "He waves the whole way to the door.",
      ],
      ask: [
        { speaker: 'Theo', say: "It wasn't lost, exactly. It was *picked up.* Our clinic remembers who comes back, and somebody comes back a *lot.* Every time, a little bit of the place sticks to them. A card. A cucumber water. A feeling." },
        "He looks at you a moment too long.",
        { speaker: 'Theo', say: "Have we met?" },
      ],
      missing: [
        "You find the D shelf: *Diaries, Dentures, Déjà Vu.* The last one is just a label. Under it, the dust holds the shape of a small rectangle.",
        { speaker: 'Theo', say: "That's okay! If it's forgotten, it's forgotten. We're kind of experts." },
      ],
      sorry: ["Theo gets nothing but a shrug, and smiles as if you've given him something."],
    },
    key: {
      intro: [
        "Wet footprints cross the floor before anyone knocks. Then a man in an oilskin, dripping, though it is not raining anywhere in Room 29. Salt in his beard. He looks like he has climbed a great many stairs.",
        { speaker: 'Tobias', say: "Evening. Tobias, keeper of Hollin Skerry. Or I was. I've come about a key. Iron, long as your hand, salt in the teeth. It locks the lamp room. It went missing in the fog and turned up, they tell me, in some kingdom with a crown. Opens no door there. Course it doesn't. There's only the one door it was made for." },
      ],
      have: ["The key is in your pocket. You had thought it was cold from the night. It is cold from the sea."],
      lack: ["You have no key. Your pockets are dry. His are not."],
      give: [
        "You lay the key on the counter. Tobias closes his hand round it, and for a moment, the dripping stops.",
        { speaker: 'Tobias', say: "Thank you, keeper. I can lock up now. Light's lit, door's locked, log's written. A man can go home after that." },
        "He touches two fingers to his brow. The puddle he leaves dries into a small white ring of salt.",
      ],
      handover: ["You give Tobias his key. He holds it as if it's warm."],
      keep: [
        { speaker: 'Tobias', say: "Aye. Well. I kept something I shouldn't have, once. Kept the light lit when I should've let it go. I'll not lecture you." },
        "He goes out the way he came. The footprints follow him, and the room smells of fog for an hour.",
      ],
      ask: [
        { speaker: 'Tobias', say: "I didn't lose it. I set it down on the log my third night and went out walking. When I came back for it, it was gone, and there was a new line in the log in a hand that wasn't mine and wasn't the sea's. *Picked up. Will return.*" },
        "He looks at your hands on the counter for a long moment.",
      ],
      missing: [
        "The K shelf: *Kettles, Keys (Car), Keys (Spare), Keys (Hearts, Metaphorical).* No lighthouse key.",
        { speaker: 'Tobias', say: "No matter. I've climbed nine days of stairs. I can climb a few more." },
      ],
      sorry: ["Tobias gets no key. He nods as if he expected nothing else of the night."],
    },
    'map-corner': {
      intro: [
        "Something small and golden whirrs along the counter on thirty-two pointed legs: a compass rose, prim as a governess, with a tiny pointing hand on top. Presently it is pointing at you.",
        { speaker: 'Needle', say: "Needle. Compass rose, of the Mappa Vera, *thank* you. I've come for a corner. Thumb-wide, vellum, a scrap of coastline and three of my *east* points. Some brute tore it and it went flying off to a plane crash in the snow. I have been pointing at everything except east for *weeks.* Do you know how humiliating that is? I *am* direction." },
      ],
      have: ["In your pocket, a stiff triangle of vellum, edged in frost that hasn't melted all night. On it: three tiny gilded points and a sliver of grey coast."],
      lack: ["You don't have a scrap of map. You check behind your ears, just in case."],
      give: [
        "You set the corner on the counter. Needle scuttles onto it and fits itself against the torn edge with a click, like a key in a lock.",
        { speaker: 'Needle', say: "East! *East!* Oh, there you are. Hello, east. I'm never letting go of you again." },
        "It spins on the spot three times for sheer joy, then catches itself and straightens its little hand.",
        { speaker: 'Needle', say: "Ahem. Thank you. That was very... thank you." },
      ],
      handover: ["You give Needle its corner. It clicks back into place with a sigh of pure geography."],
      keep: [
        { speaker: 'Needle', say: "You're keeping it? You're keeping my *east?* Well. *Well!* I'll know where you are. I'll *always* know where you are. It's my entire *personality.*" },
        "It points at you all the way out of the door.",
      ],
      ask: [
        { speaker: 'Needle', say: "Lost? Things on the Mappa Vera don't get *lost,* dear. Somebody lifted that corner clean off the page. Not a character: characters are ink. This was a *hand.* A warm one. I'm a compass. I notice which way the warmth comes from." },
        { speaker: 'Needle', say: "It came from *your* side of the page." },
      ],
      missing: [
        "Under M: *Maps (folded wrong).* None of them are torn. None of them, oddly, have any east on them at all.",
        { speaker: 'Needle', say: "Hmph. I'll point north until it turns up. I'm *very* good at north." },
      ],
      sorry: ["Needle gets no corner, and spins once, sadly, in the wrong direction."],
    },
    letter: {
      intro: [
        "A woman in a postwoman's jacket, a bag over one shoulder, reading glasses pushed up into grey hair. She wipes her feet carefully on a mat that isn't there.",
        { speaker: 'Mum', say: "Evening, love. Post. Well, the other way round. Collecting. There's a letter gone astray, postmarked 2046, Millbrook sorting office. Ended up in a pigeonhole on a floor that doesn't exist, which isn't even the oddest place I've found one. Thirty years on the round, I've never lost a letter. I'm not starting now." },
      ],
      have: ["The letter is in your inside pocket, where you would keep something you meant to answer. The stamp is a face you don't recognise. Nobody has opened it."],
      lack: ["You have no letter. You check every pocket and come up with lint and a very old bus ticket."],
      give: [
        "You hand her the letter. She holds it up to the bulb, turns it over, and smiles at the stamp as if she knows the face.",
        { speaker: 'Mum', say: "There. Wasn't so hard. Not mine, before you ask. I deliver the post, love. I don't write it." },
        "She tucks it into her bag between two bundles held with red elastic bands. Then she looks at you over her glasses, the way people's mums do.",
      ],
      handover: ["You give her the letter. She files it in her bag without looking, the way you'd put a cup back in its own cupboard."],
      keep: [
        { speaker: 'Mum', say: "Keeping it? Well. It's not addressed to you, love, but I've seen people keep worse things for better reasons. Put the kettle on and decide after. That's what I always say." },
        "She leaves the door open behind her. It lets in the smell of rain on a pavement you don't recognise.",
      ],
      ask: [
        { speaker: 'Mum', say: "Lost? Letters don't get lost, love, they get *carried.* Somebody picked it up and kept walking. Happens on every round. Somebody's always carrying something that isn't theirs, because they're going that way anyway." },
        { speaker: 'Mum', say: "Doesn't make them a thief. Makes them a postie." },
      ],
      missing: [
        "The L shelf: *Lanterns, Lunchboxes, Letters (Unsent).* A great many letters. None from 2046.",
        { speaker: 'Mum', say: "It'll turn up. They always do. Usually on the wrong mat, at the right time." },
      ],
      sorry: ["Mum gets nothing, and pats your hand anyway, as if you've done your best. Maybe you have."],
    },
    ticket: {
      intro: [
        "The last one in the queue has to stoop under the doorframe. He is very tall and very thin and his face stays in shadow, even under the bulb. Round one long grey wrist there is [[a paper tag on a loop of cotton|extra_tag]], soft with age. You can just make out *Lost property.* The rest has worn away.",
        { speaker: 'The Extra', say: "Ticket. Starlite Drive-In. Admit one. Final night, October '87. It was mine. I came up with a friend. Bought two. Hers got used. Mine fell out of my pocket the night I stayed for the last showing. Been a bookmark in a dead man's book ever since." },
      ],
      have: ["The stub is in your shirt pocket, yellowed, soft as cloth at the edges. **STARLITE DRIVE-IN · ADMIT ONE · FINAL NIGHT · OCT 31 1987.**"],
      lack: ["You have no ticket. You have never been to a drive-in. You suspect, from the way he looks at you, that you would remember."],
      give: [
        "You put the ticket in his long grey hand. He holds it so close to his face you hear him breathe in, as if it still smells of popcorn and exhaust.",
        { speaker: 'The Extra', say: "Admit one. Huh. Forgot it said that. I was somebody who bought a ticket, once. Before I was something in the trees." },
        "For a second, under the bulb, he isn't so tall. He's a young man in a jacket from 1987, a little scared of the dark.",
      ],
      handover: ["You give him the ticket. His fingers close round it very slowly, as if it might be a trick."],
      keep: [
        { speaker: 'The Extra', say: "Keep it. Somebody should. I'll still be in the trees. Somebody has to walk in the trees." },
        "He ducks out under the frame. The ticket stays warm in your pocket for the rest of the night, like a hand you didn't hold.",
      ],
      ask: [
        { speaker: 'The Extra', say: "It didn't fall. Nothing falls out of that story. It *keeps* things." },
        { speaker: 'The Extra', say: "Somebody walked through every ending it has and came out the other side with my ticket in their pocket. Never seen anyone do that. Not in forty years. Not until..." },
        "He stops, and looks at you, and doesn't finish.",
      ],
      missing: [
        "You search under S: *Scarves, Spectacles, Stubs (Cinema), Stubs (Pencil).* Plenty of cinema stubs. None from the Starlite.",
        { speaker: 'The Extra', say: "S'alright. I'll find it under a seat one day. You always find things under the seats." },
      ],
      sorry: ["The Extra gets nothing. He's used to that. It's the worst thing about him."],
    },
  };

  // ---- a turn at the counter: two owners at a time ----
  function counter(cfg) {
    const [a, b] = cfg.pair;
    const any = (s) => s.keeps(a) || s.keeps(b);
    const giveBack = (s) => [a, b].forEach((id) => { if (s.keeps(id)) s.set('ret_' + id); });
    const each = (s, fn) => [a, b].flatMap(fn);
    return {
      title: cfg.title,
      stamp: cfg.stamp,
      scene: 'lobby',
      mood: cfg.mood,
      art: cfg.art,
      weather: cfg.weather,
      text: [
        ...cfg.pre,
        ...L[a].intro,
        { if: (s) => s.keeps(a), text: L[a].have, else: L[a].lack },
        ...L[b].intro,
        { if: (s) => s.keeps(b), text: L[b].have, else: L[b].lack },
        ...(cfg.post || []),
      ],
      choices: [
        {
          text: 'Hand back what you have',
          hint: 'That is the job. That is the whole job.',
          if: any,
          art: '🤲',
          effect: giveBack,
          outcome: (s) => each(s, (id) => (s.keeps(id) ? L[id].give : L[id].sorry)),
          next: cfg.next,
        },
        {
          text: 'Ask how they lost it',
          hint: 'Things do not just fall out of stories. Do they?',
          art: '❓',
          set: ['asked'],
          effect: giveBack,
          outcome: (s) => [
            ...each(s, (id) => L[id].ask),
            ...each(s, (id) => (s.keeps(id) ? L[id].handover : L[id].sorry)),
          ],
          next: cfg.next,
        },
        {
          text: 'Keep it. Finders keepers.',
          hint: 'You carried it all this way.',
          if: any,
          art: '✊',

          outcome: (s) => [
            "Something stubborn in you closes like a fist. You found it. You carried it through a whole other story. Surely that counts for something.",
            ...each(s, (id) => (s.keeps(id) ? L[id].keep : L[id].sorry)),
          ],
          next: cfg.next,
        },
        {
          text: 'Search the shelves for what is missing',
          hint: 'Somebody here is leaving empty-handed unless you look.',
          if: (s) => !s.keeps(a) || !s.keeps(b),
          art: '🔦',
          effect: giveBack,
          outcome: (s) => [
            ...each(s, (id) => (s.keeps(id) ? L[id].handover : [])),
            ...each(s, (id) => (s.keeps(id) ? [] : L[id].missing)),
          ],
          next: cfg.next,
        },
      ],
    };
  }

  // ---- how each owner says goodbye in the endings ----
  const FAREWELL = {
    biscuit: 'The Narrator, brushing crumbs off his jacket, announces you as *the finest clerk in literature* and then, quieter, means it.',
    ring: 'Teddy waves with the hand that has the ring in it. Biscuit the corgi sneezes, which in corgi means *goodbye.*',
    microfilm: 'Frau Kranz nods once, which from her is a medal.',
    card: 'Theo calls *welcome back!* as he goes, which is the wrong thing to say at a door, and somehow exactly right.',
    key: 'Tobias leaves no puddle this time. Just a smell of clean, cold air, like the morning after a gale.',
    'map-corner': 'Needle points east, triumphantly, all the way out.',
    letter: 'Mum tells you to wrap up warm. You do not know whose mum she is. It does not seem to matter.',
    ticket: 'The Extra has to stoop under the door. At the last moment, he turns and lifts the ticket, like a toast.',
  };
  const farewells = (s) => returned(s).map((id) => FAREWELL[id]);

  registerStory({
    id: 'room-29',
    title: 'Room 29: Lost Property',
    category: 'drama',
    tagline: 'Every story you walked through lost something. Tonight, the owners have come to collect.',
    lockedTagline: 'Things keep going missing from the other stories.',
    description:
      "You are the new night clerk at Room 29, the Lost Property Office between the stories, where things fall when somebody picks them up and keeps walking. Tonight the owners queue at your counter: a lying narrator, a drowned keeper, a postwoman, a compass rose, a tall thing from the trees. Your pockets are full of what they lost, and every tag is written in a hand that looks like yours.",
    cover: '🏷️',
    accent: '#d9a441',
    ambient: 'drama',
    scene: 'library',
    unlock: { keepsakes: 5 },
    remembers: true,
    warning: 'Contains: mild eeriness, drowned and dead characters (gently), grief, very petty narration.',
    flags: [],
    clues: {
      handwriting: { name: 'The handwriting on the tags', icon: '✍️', desc: 'Every tag on every shelf is in the same slanting hand. It looks like yours.' },
      cardigan: { name: 'Name tape: M. DUNMORE', icon: '🧶', desc: 'Sewn into the collar of the cardigan on the clerk\'s chair.' },
      timestamp: { name: 'A message from tomorrow', icon: '📟', desc: 'Head Office\'s first message was sent at 4:12 AM tomorrow.' },
      mug: { name: 'A warm mug', icon: '☕', desc: 'WORLD\'S OKAYEST CLERK. The tea ring inside is still damp.' },
      first_entry: { name: 'The ledger\'s first entry', icon: '📒', desc: 'No date. Item: the first one. Picked up by: the reader. Returned: not yet.' },
      extra_tag: { name: 'The tag on his wrist', icon: '🏷️', desc: 'The Extra wears an old Lost Property tag. Whatever it said after that has worn away.' },
    },
    voices: {
      narrator: { gender: 'female', pitch: 0.95, rate: 0.95, accent: 'en-IE', note: 'night-shift storyteller: dry, fond, a little uncanny, like a librarian after hours' },
      'Head Office': { gender: 'neutral', pitch: 0.7, rate: 0.9, accent: 'en-GB', note: 'clipped pager voice, all capitals, secretly tender' },
      'You': { gender: 'neutral', pitch: 1, rate: 1, accent: 'en-US', note: 'the new night clerk: polite, curious, tired' },
      'The Narrator': { gender: 'male', pitch: 0.85, rate: 1.1, accent: 'en-GB', note: 'pompous, vain, theatrical, sulks loudly' },
      'Teddy': { gender: 'male', pitch: 1.35, rate: 1.35, accent: 'en-GB', note: 'the groom: sweet, sweaty, talks at the speed of panic' },
      'Biscuit': { gender: 'neutral', pitch: 1.9, rate: 1.4, note: 'a corgi in a tuxedo; one word only' },
      'Frau Kranz': { gender: 'female', pitch: 0.72, rate: 0.85, accent: 'en-GB', note: 'old sleeper agent, gravelly smoker, unflappable gallows humour' },
      'Theo': { gender: 'male', pitch: 1.12, rate: 1.12, accent: 'en-US', note: 'sunny receptionist, eager, younger-brother energy' },
      'Tobias': { gender: 'male', pitch: 1.05, rate: 0.85, accent: 'en-IE', volume: 0.65, note: 'drowned keeper, gentle, tired, kind' },
      'Needle': { gender: 'neutral', pitch: 1.6, rate: 1.3, accent: 'en-GB', note: 'living compass rose: prim, fussy, talks too fast' },
      'Mum': { gender: 'female', pitch: 0.85, rate: 0.9, accent: 'en-GB', note: 'postwoman, unhurried, says more with a kettle than most people do with words' },
      'The Extra': { gender: 'male', pitch: 0.6, rate: 0.8, volume: 0.6, accent: 'en-IE', note: 'the tall thing from the trees: hoarse whisper, tired, sad' },
    },
    start: 'intro',
    scenes: {
      /* ------------------------------------------------------------------ ARRIVAL */
      intro: {
        title: '11:58 PM — The Corridor Between',
        stamp: (s) => `Room 29 · Night Shift ${s.found() + 1}`,
        jump: 'page',
        scene: 'corridor',
        art: '🚪🏷️',
        mood: 'candle',
        weather: 'dust',
        text: [
          "There is a corridor that runs behind the stories, the way a service passage runs behind a theatre. You have walked past it a hundred times, between one ending and the next, without seeing it.",
          "Tonight you see it. Brown lino. A bulb in a wire cage. And at the far end, a door with a frosted-glass window and two gold-painted numbers, flaking: **29.**",
          "A card in a brass holder reads: *LOST PROPERTY. NIGHT CLERK WANTED. APPLY WITHIN.* Underneath, in smaller letters: *You already have.*",
          (s) => (held(s).length
            ? `Your pockets clink when you move. You turn them out on your palm under the bulb: ${list(held(s).map((id) => THING[id]))}. ${NUM[held(s).length][0].toUpperCase() + NUM[held(s).length].slice(1)} things that don't belong to you, picked up in stories that weren't yours to take from. Each has a small paper tag tied on with cotton: *Lost property. Return to Room 29.*`
            : "Your pockets are empty. The door is open anyway, which feels like a clerical error."),
          { if: (s) => s.found() >= 1, text: "And you have been here before. The lino remembers your shoes. The bulb flickers twice, like a wink." },
        ],
        choices: [
          {
            text: 'Step in and put the kettle on',
            hint: 'Whatever this is, it will go better with tea.',
            art: '🫖',

            outcome: [
              "Inside, Room 29 is long and narrow and brown, like the inside of a very old wardrobe. A counter with a shutter. A brass bell. Shelves running back into the dark, further than the building can possibly go.",
              "There is a kettle on a filing cabinet, exactly where you'd have put it. You fill it from a tap that coughs, and switch it on, and the room seems to relax, as if it has been waiting for someone to do that for a long time.",
              "Then, on the desk, something starts to beep.",
            ],
            next: 'pager',
          },
          {
            text: 'Read the job card properly first',
            hint: 'Nobody ever reads the small print.',
            art: '🔎',
            outcome: [
              "You crouch to the brass holder. The small print goes on for a while.",
              "*Duties: return everything to its owner. Hours: midnight to dawn. Pay: you will be told. Uniform: cardigan provided. Previous clerk: see ledger. Note: this post does not open to applicants with empty hands.*",
              "You look at your hands. Then you push the door open. Inside, on the desk, something starts to beep.",
            ],
            next: 'pager',
          },
          {
            text: 'Knock, even though it is open',
            hint: 'It seems polite.',
            art: '✊',
            outcome: [
              "You knock on the frosted glass. Three times, softly, the way you'd knock on a room where somebody might be sleeping.",
              "Nobody answers. But somewhere inside, a machine wakes, and starts to beep, insistently, the way a phone rings when it knows you're standing right next to it.",
            ],
            next: 'pager',
          },
        ],
      },

      pager: {
        title: '12:00 AM — The Desk',
        stamp: 'Room 29 · Midnight',
        chat: 'Head Office 📟',
        scene: 'office',
        art: '📟',
        mood: 'candle',
        text: [
          "On the clerk's desk sits a pager the size of a house brick, wired into a brass pneumatic tube that disappears into the ceiling. Its little green screen is glowing.",
          { from: 'Head Office', msg: 'NEW CLERK. GOOD. YOU FOUND IT.', time: '12:00 AM' },
          { if: (s) => s.found() >= 1, text: { from: 'Head Office', msg: 'WELCOME BACK. YOU ALWAYS COME BACK.', time: '12:00 AM' } },
          { from: 'Head Office', msg: 'RULES. 1 RETURN EVERYTHING. 2 DO NOT READ THE TAGS ALOUD. 3 NOBODY BEHIND THE COUNTER. 4 LOCK UP AT DAWN.', time: '12:00 AM' },
          { from: 'Head Office', msg: 'QUEUE STARTS AT MIDNIGHT. IT IS MIDNIGHT.', time: '12:01 AM' },
          { msg: 'Delivered · [[sent tomorrow, 4:12 AM|timestamp]]' },
          "Beyond the shutter, you hear feet. Quite a lot of feet. Some of them are not feet.",
        ],
        choices: [
          {
            text: 'who is this?', reply: true,
            art: '📟',
            outcome: [
              { from: 'You', msg: 'who is this?' },
              { from: 'Head Office', msg: 'HEAD OFFICE.' },
              { from: 'You', msg: 'where is head office?' },
              { from: 'Head Office', msg: 'LATER.' },
              { msg: 'Read 12:02 AM' },
              "You wait. Nothing else comes. The pager hums to itself, pleased, like someone who has just told a joke only they understand.",
            ],
            next: 'shelves',
          },
          {
            text: 'who had this job before me?', reply: true,
            art: '🪪',
            outcome: [
              { from: 'You', msg: 'who had this job before me?' },
              { from: 'Head Office', msg: 'SOMEONE WHO KEPT TOO MUCH.' },
              { from: 'Head Office', msg: 'SORRY. UNKIND. SOMEONE WHO COULD NOT STOP READING.' },
              { from: 'Head Office', msg: 'YOU WILL LIKE THEM. EVENTUALLY.' },
              "The cursor blinks. You get the strong impression Head Office is smiling at a private joke.",
            ],
            next: 'shelves',
          },
          {
            text: 'why are these things from MY stories?', reply: true,
            art: '🗂️',

            outcome: [
              { from: 'You', msg: 'why is everything here from stories I have been in?' },
              { from: 'Head Office', msg: 'BECAUSE YOU HAVE BEEN IN THEM.' },
              { from: 'Head Office', msg: 'NOBODY ELSE HAS BEEN IN ALL OF THEM. THINK ABOUT THAT. LATER. BELL FIRST.' },
              "You read it twice. Then three times. It doesn't get less strange.",
            ],
            next: 'shelves',
          },
        ],
      },

      shelves: {
        title: '12:03 AM — The Stacks',
        scene: 'library',
        art: '🗄️',
        mood: 'candle',
        weather: 'dust',
        text: [
          "You have a minute before the shutter. You take it among the shelves.",
          "They are labelled the way a library is labelled, except the labels are stories. *Floor 13. Page 47. The Whiteout. The Ember Crown. Two Phones.* Every story you have ever walked into has a shelf here. You stop counting at twenty.",
          "And every shelf holds something small. A squire's dented visor. A paper crane with a name written on its wing. A brass frog. A tin of antihistamines labelled *FOR EMERGENCIES, I.E. WEDDINGS.* Things you picked up and put down again without noticing, the way you pick up a pen in a bank.",
          { if: (s) => s.found() >= 1, text: "There is a new shelf since last time. Its label just says *ROOM 29.* On it are things from your last shift here, neatly tagged." },
          "Each object has a paper tag on cotton. Every tag is written in [[the same small, slanting hand|handwriting]], and the longer you look, the more it looks like the way you write when you're in a hurry.",
          "Over the back of the clerk's chair hangs a moss-green cardigan, elbows worn thin, with a [[name tape in the collar: M. DUNMORE|cardigan]].",
          "Out front, the brass bell goes *ting.* Then again. *Ting ting ting.* Somebody very impatient.",
        ],
        choices: [
          {
            text: 'Read one of the tags properly',
            hint: 'Rule 2 says not aloud. It says nothing about quietly.',
            art: '🏷️',

            outcome: [
              "You turn over the tag on the paper crane. *Lost property. From: Déjà Vu, Inc. Picked up by:* and then a smudge, as if whoever wrote it started a name and couldn't decide what to call you. *Return to Room 29.*",
              "Your lips move, nearly reading it out. The bulb above you dims, warningly, as if the room is holding its breath. You close your mouth. The bulb brightens.",
              "*Ting. TING.*",
            ],
            next: 'queue1',
          },
          {
            text: 'Put on the cardigan',
            hint: 'Uniform provided.',
            art: '🧶',

            outcome: [
              "It fits. Not roughly. *Exactly.* Like it was knitted around your shoulders while you slept. The cuffs are pushed up the way you push your cuffs up.",
              "In the pocket you find a stub of pencil, chewed at the end. You chew your pencils at the end. Lots of people do. You tell yourself that lots of people do.",
              "*Ting. TING.*",
            ],
            next: 'queue1',
          },
          {
            text: 'Go and open the shutter',
            hint: 'They have been waiting a long time.',
            art: '🛎️',
            outcome: [
              "You leave the shelves to their dust and go to the counter. The shutter is heavy and painted brown and has the word CLOSED stencilled on it backwards, for the benefit of whoever is on this side.",
              "You haul it up. It rattles like a train going over points.",
            ],
            next: 'queue1',
          },
        ],
      },

      /* ------------------------------------------------------------------ THE QUEUE */
      queue1: counter({
        pair: ['biscuit', 'ring'],
        title: '12:05 AM — The Counter',
        stamp: 'Now serving: 001 & 002',
        mood: 'candle',
        art: '🛎️🍪💍',
        pre: [
          "Beyond the counter the queue stretches out of the door and down the corridor and, somewhere past the bend, into weather. You can't see the end of it.",
        ],
        post: ["Two faces look at you over the counter. One furious, one damp with hope. The corgi's face is unreadable."],
        next: 'rush',
      }),

      rush: {
        title: '12:31 AM — The Hatch',
        scene: 'library',
        art: '📜⬇️',
        mood: 'storm',
        fx: 'shake',
        timer: 8,
        text: [
          { if: (s) => s.has('ret_biscuit'), text: "The Narrator has not left. He is leaning on the counter, licking custard off his thumb, narrating the queue to itself for practice.",
            else: "The Narrator has not left. He is leaning on the counter, glowering, narrating your every movement in a voice like a wasp in a tuba." },
          "Then the ceiling hatch above the shelves bangs open. Something comes fluttering down out of the dark, spinning like a sycamore seed. It is falling out of a story *right now.* You can hear the story above, faintly, a page turning, someone gasping.",
          "And in the very same instant, The Narrator sees his chance, and puts one shiny boot up on the counter.",
          { speaker: 'The Narrator', say: "And the narrator, at long last, went *behind the counter,* where all the *good* lines are kept—" },
          "Rule 3. *Nobody behind the counter.* The thing from the ceiling spins lower. You have one pair of hands.",
        ],
        timeout: {
          text: 'You froze.',
          set: ['narrated'],
          art: '😶',
          outcome: [
            "You stand between the two, swaying, like a goalkeeper facing two penalties at once.",
            "The falling thing lands somewhere behind the shelving with a soft *pap* and slides into the dark. And The Narrator lands on your side of the counter, dusts off his jacket and sits in your chair.",
            { speaker: 'The Narrator', say: "And the clerk, who was slow, and frankly a bit of a disappointment, was relieved of narrative duties. Splendid. Next!" },
          ],
          next: 'queue2',
        },
        choices: [
          {
            text: 'Dive for the falling thing',
            hint: 'It came from a story. Somebody will want it.',
            set: ['caught_tag', 'narrated'],
            art: '🤾',
            fx: 'flash',
            outcome: [
              "You dive. You catch it a hand's breadth from the floor, and lie there with your chin on the lino, breathing.",
              "It is a tag. Only a tag. A paper luggage tag on a loop of cotton, with no object attached to it at all. The printed words say *Lost property. Return to:* and then a blank line, waiting.",
              "When you get up, The Narrator is sitting in your chair with his feet on your desk.",
              { speaker: 'The Narrator', say: "And the clerk, who was athletic but not *clever,* lost the counter to a superior storyteller. Next!" },
            ],
            next: 'queue2',
          },
          {
            text: 'Shove The Narrator back over the counter',
            hint: 'Rules are rules.',

            art: '🙅',
            outcome: [
              "You plant a hand on his velvet chest and push. He topples back over the counter with a noise like a dropped trombone.",
              { speaker: 'The Narrator', say: "Assault! The clerk, who was *violent*—" },
              "Behind you, the falling thing lands somewhere among the shelves with a soft *pap*, and slides into the dark where you'll never find it.",
            ],
            next: 'queue2',
          },
          {
            text: 'Throw the custard cream across the room',
            hint: 'You never gave it back. Make it count.',
            if: (s) => s.keeps('biscuit') && !s.has('ret_biscuit'),
            set: ['caught_tag', 'ret_biscuit'],
            art: '🍪',
            outcome: [
              "You fling the custard cream towards the door like a frisbee. The Narrator's head snaps round. So does the corgi's, out in the queue.",
              "Man and dog go after it together, in a tangle of velvet and tuxedo. The man wins. Just.",
              "That gives you both hands and one second. You catch the falling thing a hand's breadth from the floor. A tag. Only a paper tag on cotton, no object at all: *Lost property. Return to:* and a blank line, waiting.",
              { speaker: 'The Narrator', say: "...And the clerk, who was *cunning,* was forgiven. Mmf. This time." },
            ],
            next: 'queue2',
          },
        ],
      },

      queue2: counter({
        pair: ['microfilm', 'card'],
        title: '1:10 AM — The Counter',
        stamp: 'Now serving: 003 & 004',
        mood: 'night',
        art: '🛎️🎞️📇',
        pre: [
          { if: 'narrated', text: { speaker: 'The Narrator', say: "And now, from behind the counter where he so richly belongs, The Narrator presents... the next customers! Thrilling. Less thrilling than me, but—" } },
          { if: 'narrated', text: "An old woman at the front of the queue looks at him. Just looks. He gets out of your chair without another word and goes and stands by the door with his hands folded, like a schoolboy." },
          { if: '!narrated', text: "The queue shuffles forward. It has started, quietly, to snow out there, past the bend in the corridor. Nobody in the queue seems surprised." },
        ],
        post: ["The pager on the desk gives one small beep, as though it is listening."],
        next: 'lights_out',
      }),

      lights_out: {
        title: '2:00 AM — Closing Time',
        jump: 'glitch',
        scene: 'library',
        art: '💡🌙',
        mood: 'night',
        fakeEnding: { title: 'Closing Time', type: 'good', note: 'Shift complete' },
        text: [
          "And then: quiet. The corridor beyond the counter is empty. The queue, which went on forever, has simply ended, the way queues do the moment you stop looking at them.",
          "The shutter rattles down by itself. The bulb dims to a thread of gold. On the desk, the pager glows: **SHIFT COMPLETE. THANK YOU, CLERK.**",
          (s) => (returned(s).length
            ? `You did good work tonight. ${returned(s).map((id) => OWNER[id]).join(', ')} went home with what they came for. The shelves sigh and settle.`
            : "It was a strange night's work. Nobody got what they came for, but everybody was seen. That counts too. The shelves sigh and settle."),
          "You hang the cardigan on the back of the chair. You switch off the kettle. You take one last look at Room 29, warm and brown and quiet, and you reach for the door.",
        ],
        choices: [
          {
            text: 'Feel your way to the back room',
            hint: 'There was a bead curtain behind the shelves.',
            art: '🕯️',
            outcome: [
              "The card hangs in the air a moment too long. Then a drop of seawater lands on it, *plip*, and the word *Closing* runs like wet ink, and the gold light goes out like a pinched wick.",
              { from: 'Head Office', msg: 'NOT YET. THE QUEUE IS NOT EMPTY.' },
              "In the dark, a bead curtain clicks behind the last shelf. You put your hands out and go towards the sound.",
            ],
            next: 'backroom',
          },
          {
            text: 'Answer the pager in the dark',
            hint: 'It is the only light left.',
            art: '📟',
            outcome: [
              "The card hangs in the air a moment too long. Then it cracks down the middle, neat as a torn ticket, and the gold light goes out.",
              "Only the pager is still lit, a small green square on the desk, like a cat's eye.",
            ],
            next: 'pager2',
          },
        ],
      },

      backroom: {
        title: '2:04 AM — Behind the Bead Curtain',
        scene: 'basement',
        art: '📒☕',
        mood: 'candle',
        text: [
          "A cupboard of a room, lit by one bare bulb that comes on when you find the string. A desk. A lamp with a green shade. A filing cabinet with every drawer labelled *MISC.*",
          "On the desk: a mug that says [[WORLD'S OKAYEST CLERK, the tea ring inside still damp|mug]]. And the ledger, a book as thick as a doorstep, bound in brown cloth gone shiny at the corners from hands.",
          "You open it at the beginning. Columns, ruled in red: *ITEM · FROM · FOUND IN · PICKED UP BY · RETURNED.*",
          "[[The first entry has no date at all|first_entry]]. Just: *Item: the first one. From: wherever it started. Picked up by: the reader. Returned: not yet.*",
        ],
        choices: [
          {
            text: 'Read the ledger from the back',
            hint: 'The newest entries will be at the end.',
            art: '📒',

            outcome: [
              "You flip to the last pages. Tonight's date. And underneath, entries in the slanting hand: *Custard cream: returned. Ring: returned. Microfilm:*",
              "The ink is wet. The entries go on past where you are now, into the rest of tonight. *Key. Corner. Letter. Ticket.* Some say *returned.* Some say *kept.* Some are blank, the pen lifted mid-word, as if whoever was writing them was still deciding.",
              "You shut the book very gently, the way you'd close a door on someone sleeping.",
            ],
            next: 'queue3',
          },
          {
            text: 'Drink the tea in the mug',
            hint: 'It is still warm. Somebody just left.',
            art: '☕',
            outcome: [
              "It is still warm. Milk, no sugar, stewed slightly too long, which is exactly how you make it when you forget it on the side.",
              "Which is exactly how you made it, when you switched the kettle on at midnight, and then forgot.",
              "You put the mug down. Out front, something is dripping on the step.",
            ],
            next: 'queue3',
          },
        ],
      },

      pager2: {
        title: '2:04 AM — In the Dark',
        chat: 'Head Office 📟',
        scene: 'office',
        art: '📟🌑',
        mood: 'night',
        text: [
          { from: 'Head Office', msg: 'THE LIGHTS WERE A TEST.', time: '2:04 AM' },
          { from: 'Head Office', msg: 'YOU PASSED. MOST CLERKS GO HOME AT THE FIRST ENDING THAT LOOKS LIKE ONE.', time: '2:04 AM' },
          { from: 'Head Office', msg: 'FOUR MORE IN THE QUEUE. THEN DAWN.', time: '2:05 AM' },
          "You hold the pager in both hands. It is warm, as if someone has only just put it down.",
        ],
        choices: [
          {
            text: 'are you me?', reply: true,
            art: '🪞',

            outcome: [
              { from: 'You', msg: 'are you me?' },
              { msg: 'Head Office is typing...' },
              { msg: 'Head Office stopped typing.' },
              { from: 'Head Office', msg: 'OPEN THE SHUTTER. HE IS DRIPPING ON THE STEP.' },
              "Which is not a no.",
            ],
            next: 'queue3',
          },
          {
            text: 'what happens at dawn?', reply: true,
            art: '🌅',
            outcome: [
              { from: 'You', msg: 'what happens at dawn?' },
              { from: 'Head Office', msg: 'EVERYTHING GOES BACK WHERE IT BELONGS.' },
              { from: 'Head Office', msg: 'INCLUDING YOU.' },
              { from: 'Head Office', msg: 'DON\'T WORRY. YOU BELONG SOMEWHERE NICE.' },
              "Under the shutter, a line of water is spreading across the lino.",
            ],
            next: 'queue3',
          },
        ],
      },

      queue3: counter({
        pair: ['key', 'map-corner'],
        title: '2:40 AM — The Counter',
        stamp: 'Now serving: 005 & 006',
        mood: 'sea',
        art: '🛎️🗝️🗺️',
        weather: 'rain',
        pre: [
          "The bulb comes back on, grudgingly. The corridor beyond the counter is full again, and it smells now of salt and old paper and wet stone.",
        ],
        post: ["The salt man and the compass rose regard each other. Needle points at him, then at the sea he brought in on his boots, and sniffs."],
        next: 'queue4',
      }),

      queue4: counter({
        pair: ['letter', 'ticket'],
        title: '3:50 AM — The Counter',
        stamp: 'Now serving: 007 & 008',
        mood: 'fog',
        art: '🛎️✉️🎟️',
        weather: 'dust',
        pre: [
          "The last two. The corridor behind them is empty now, all the way back to the bend, and the light there has gone the colour of a bruise healing. It is nearly morning.",
          { if: 'asked', text: "You keep hearing the same thing from the owners you ask. *Not lost. Carried. By someone from outside.* You are starting to feel it like a draught on the back of your neck." },
        ],
        post: ["Neither of them is in a hurry. Somehow that is worse."],
        next: 'dawn',
      }),

      /* ------------------------------------------------------------------ DAWN */
      dawn: {
        title: '4:12 AM — Lock Up at Dawn',
        stamp: 'Rule 4',
        jump: 'forward',
        scene: 'library',
        art: '🌅🚪',
        mood: 'dawn',
        fx: 'heartbeat',
        timer: 10,
        text: [
          "Grey-gold light comes under door 29 like water under a gate. And Room 29 starts, very calmly, to fold up.",
          "The far shelves close towards each other like the covers of a book. The corridor shortens, foot by foot. The pneumatic tube sucks in its breath. The pager says one word: **NOW.**",
          (s) => (returned(s).some((id) => id === 'letter' || id === 'ticket')
            ? "At the door, the last of tonight's owners are still on the threshold, looking back at you. The door is swinging shut on them."
            : "The door is swinging shut. Out in the shrinking corridor, someone from the queue is still walking away, not quite fast enough."),
          "And on the desk, the ledger is sliding towards the gap between two closing shelves.",
          { if: 'asked', text: `The owners you asked all told you the same thing tonight. Not lost. *Carried.* By someone with warm hands, from outside the page, who walked through every story and kept walking.` },
        ],
        timeout: {
          text: 'You froze.',

          art: '💥',
          outcome: [
            "The door slams. The bulb pops. The shelves close with a sound like a great book shutting, and for a moment the dark is total.",
            "When the pager lights up again, you are alone in a room the size of a cupboard, with dust in your hair and paperwork to do.",
          ],
          next: 'report',
        },
        choices: [
          {
            text: 'Hold the door for the last of them',
            hint: 'Nobody should get shut between the stories.',
            set: ['held_door'],
            art: '🚪',
            outcome: [
              "You throw your shoulder into the door. It is like holding back the cover of an enormous book. Your arms shake.",
              "Behind you, the shelves fold, and the ledger is lost in the gap. You don't look round. Past your shoulder they go, one after another, out into wherever their stories begin: everyone who was still in the corridor, safe across the line.",
              "When the last one is through, you let go. The door closes, gently this time, with a click like a promise kept.",
            ],
            next: 'report',
          },
          {
            text: 'Grab the ledger before the shelves close',
            hint: 'Everything that happened tonight is written in it.',

            art: '📒',
            outcome: [
              "You lunge and catch the ledger by its spine as the shelves bang shut a finger's width from your knuckles.",
              "It falls open in your arms at the very first page. [[The first entry, with no date at all|first_entry]]: *Item: the first one. Picked up by: the reader. Returned: not yet.* The ink is the colour of your pen.",
              "Behind you, the door slams on the shrinking corridor. Whoever was still out there will have to find their own way.",
            ],
            next: 'report',
          },
          {
            text: 'Let it close. Dawn is dawn.',
            hint: 'Rule 4. Some things you can\'t hold back.',
            art: '🌫️',
            outcome: [
              "You stand in the middle of the room and let it happen. The shelves fold. The corridor shrinks to a cupboard. The door eases shut.",
              "It is, you find, a peaceful thing to watch, a room putting itself away for the day, like a cat curling up. Somewhere a kettle clicks off.",
            ],
            next: 'report',
          },
        ],
      },

      report: {
        title: '4:30 AM — The Incident Report',
        enter: { unset: ['asked'] },
        scene: 'office',
        art: '📝📟',
        mood: 'dawn',
        text: [
          { from: 'Head Office', msg: 'INCIDENT REPORT. TWO QUESTIONS. THEN YOU MAY LOCK UP.', time: '4:30 AM' },
          (s) => `You sit at the desk in the moss-green cardigan, because it is cold, and because it fits. Tonight you handed back ${NUM[returned(s).length]} ${returned(s).length === 1 ? 'thing' : 'things'}${holding(s).length ? `, and you are still carrying ${list(holding(s).map((id) => THING[id]))}` : ''}.`,
          { if: (s) => missing(s).length > 0, text: (s) => `And ${list(missing(s).map((id) => OWNER[id]))} went away with nothing, because what they lost never reached your pockets.` },
          { if: (s) => s.clue('first_entry'), text: "The ledger is open on the desk at its first page. *Picked up by: the reader.*" },
          "The pencil in your hand is chewed at the end. The form wants two answers.",
        ],
        deduce: {
          title: '📝 Form 29: Incident Report',
          questions: [
            {
              id: 'who',
              ask: 'Who carried the lost things out of their stories?',
              options: [
                { id: 'narrator', text: 'The Narrator. He is a known liar.', icon: '🎙️' },
                { id: 'draught', text: 'A draught between the pages', icon: '🌬️' },
                { id: 'me', text: 'Me. I carried them.', icon: '🫴' },
              ],
            },
            {
              id: 'before',
              ask: 'Who ran Room 29 before you?',
              options: [
                { id: 'dunmore', text: 'M. Dunmore, whose name is in the cardigan', icon: '🧶' },
                { id: 'nobody', text: 'Nobody. The office is new.', icon: '🚪' },
                { id: 'me', text: 'Me. Some later night.', icon: '🕰️', if: KNOWS_LATER },
              ],
            },
          ],
          confirm: 'File the report',
          outcome: (s) => {
            const who = s.get('who');
            if (who === 'narrator') return [
              "You write it in capitals. *THE NARRATOR.* It feels good. It feels *very* good. He is, after all, a known liar.",
              "Out in the corridor that no longer exists, someone gasps with pure delight.",
            ];
            if (who === 'draught' || who === 'office') return [
              who === 'draught'
                ? "You write: *A draught between the pages.* It sounds official. It sounds like the kind of thing that goes in a form."
                : "You write: *Head Office.* You underline it twice. If anything in this room has been hiding something, it is the beeping brick on the desk.",
              "You fold the form, post it into the brass tube, and it goes up with a *thwump.*",
            ];
            return [
              "You write it plainly: *Me.*",
              "It's true, isn't it. You read every story. You walked into a lighthouse and a wedding and a cold city and a clinic and a map. You picked things up the way readers always do, and you carried them out with you when you turned the last page, because nobody ever told you that things can fall out of a story when you close it.",
              s.get('before') === 'me'
                ? "Then the second answer, in the same slanting hand as every tag on every shelf. *Me, later.* Your pen doesn't shake. It's been writing this for a long time."
                : s.get('before') === 'nobody'
                  ? "Then the second answer: *Nobody.* It feels nearly right. Like a word you've only half remembered."
                  : "Then the second answer: *M. Dunmore.* You glance at the collar of the cardigan. The label, you notice for the first time, says *Dunmore's of Millbrook, Fine Knitwear.* It's a shop. Ah.",
              "You fold the form and post it into the brass tube. It goes up with a *thwump.*",
            ];
          },
          next: (s) => (s.get('who') === 'narrator' ? 'end_management' : s.get('who') === 'me' ? 'last_call' : 'end_filed'),
        },
      },

      last_call: {
        title: '4:44 AM — Last Call',
        enter: { unset: ['narrated'] },
        scene: 'library',
        art: '🏷️🚪',
        mood: 'dawn',
        weather: 'dust',
        text: [
          "The pager's screen fills, slowly, one letter at a time, the way you type when you're tired.",
          { from: 'Head Office', msg: 'FILED. CORRECT. HELLO.', time: '4:44 AM' },
          (s) => (s.get('before') === 'me'
            ? { from: 'Head Office', msg: 'YES. IT IS ME. IT IS YOU. ONE OF US HAS TO SIT HERE AND WRITE THE TAGS, OR EVERYTHING YOU PICK UP WOULD JUST BE GONE.', time: '4:45 AM' }
            : { from: 'Head Office', msg: 'THE REST YOU WILL WORK OUT. YOU ALWAYS DO, IN THE END.', time: '4:45 AM' }),
          { from: 'Head Office', msg: 'NOW. WHAT WILL YOU DO WITH THE DOOR.', time: '4:46 AM' },
          { if: 'held_door', text: "Through the frosted glass you can see shapes: the ones you held the door for, waiting on the far side to see you off." },
          { if: (s) => holding(s).length > 0, text: (s) => `In your pocket, ${list(holding(s).map((id) => THING[id]))}. Still tagged. Still not yours.` },
          { if: (s) => holding(s).length === 0 && held(s).length > 0, text: "Your pockets are empty. They feel lighter than pockets have ever felt." },
          { if: 'caught_tag', text: "And on the desk, the blank tag you caught at half past twelve. *Lost property. Return to:* and a line, waiting for someone to fill it in." },
          { if: (s) => s.has('caught_tag') && s.clue('extra_tag') && s.has('ret_ticket'), text: "You think of the tall man in the doorway with a worn-out tag on his wrist, and the ticket in his hand, and the friend whose ticket got used." },
        ],
        choices: [
          {
            text: 'Lock up and go home',
            hint: 'Rule 4.',
            art: '🔑',
            outcome: (s) => [
              "You take the cardigan off and hang it on the chair for whoever comes next. You switch off the bulb. You take the big brass key from its hook by the door.",
              TRUE_READY(s)
                ? "And as you turn it, the pager gives one last, soft beep. You don't need to look. You know what it says. You wrote it."
                : "And as you turn it, the pager gives one last, soft beep, like someone saying goodnight from another room.",
            ],
            next: (s) => (TRUE_READY(s) ? 'end_true' : 'end_returned'),
          },
          {
            text: 'Stay. Be the night clerk.',
            hint: 'Somebody has to write the tags.',
            art: '🧶',
            outcome: [
              "You put the cardigan back on. You sit down in the chair, and it creaks in exactly the place you knew it would.",
              "You put the kettle on.",
            ],
            next: 'end_clerk',
          },
          {
            text: 'Keep something for yourself',
            hint: 'Just one thing. You carried all of it.',
            art: '✊',

            outcome: (s) => [
              holding(s).length
                ? `You close your hand around ${THING[holding(s)[0]]} in your pocket. You found it. You carried it. It's yours now.`
                : "Your pockets are empty, so you take something from the shelves instead. Just a small thing. A brass frog. Nobody will miss a brass frog.",
              "The tag on it flutters, though there's no draught.",
            ],
            next: 'end_kept',
          },
          {
            text: 'Write on the blank tag, and tie it to the tall man\'s wrist',
            hint: 'Lost property. Return to...',
            if: SECRET_READY,
            art: '✍️',
            outcome: [
              "You pick up the blank tag and the chewed pencil, and you open door 29. He is there, on the threshold, stooping, as if he knew.",
              "You don't ask. You write: *Return to: Starlite Drive-In. October 31st, 1987. Row four. The seat next to hers.*",
              "Then you tie it on, over the old worn one, and you break Rule 2. You read it aloud.",
            ],
            next: 'end_secret',
          },
        ],
      },

      /* ------------------------------------------------------------------ ENDINGS */
      end_true: {
        scene: 'dawn',
        art: '🌅🏷️',
        mood: 'dawn',
        weather: 'sparkles',
        ending: { id: 'everything-in-its-place', title: 'Everything In Its Place', type: 'true' },
        text: [
          "You lock the door of Room 29, and when you turn round the corridor has gone. There's only a long, bright morning, and all of them, waiting.",
          (s) => farewells(s),
          "You walk them home, one at a time, though there's no distance to walk. A lighthouse. A wedding with a dented ring. A sorting office in Millbrook. A drive-in screen in the trees, showing nothing at all, just clean white light. A map with all its east. You don't stay long anywhere. You're not in these stories. You only carried things through them.",
          (s) => (s.keepsakes() < 8 ? "There's one owner you never met tonight. Their thing is still out there in some story, waiting to be picked up. You know now who'll pick it up. You know who'll bring it back." : "And there's nothing left. Not one thing in all the stories lost. The shelves of Room 29 are empty for the first time since the first one."),
          "Last of all, you take out your own tag. It was in your pocket all along, you realise. It's been there since the first story you ever opened. *Lost property: the reader. Return to:* and, in your own slanting hand, a single word.",
          "*Home.*",
          "You read it aloud. You're allowed, this once.",
          "Somewhere, the pager writes its final ledger line, and you don't need to see it to know what it says: *Item: the reader. Returned.*",
        ],
      },

      end_returned: {
        scene: 'street',
        art: '🏠🌤️',
        mood: 'dawn',
        ending: { id: 'returned-with-thanks', title: 'Returned With Thanks', type: 'good' },
        text: [
          "You lock up. The corridor folds itself away behind you like a map, and you step out onto an ordinary street, early, with the milk floats humming and the birds trying out the first lines of the day.",
          (s) => (returned(s).length ? farewells(s) : "Nobody waves you off. You didn't give anything back tonight. But you came, and you saw them, and you'll know them next time."),
          { if: (s) => holding(s).length > 0, text: (s) => `Your pocket is still heavy: ${list(holding(s).map((id) => THING[id]))}. You'll bring ${holding(s).length === 1 ? 'it' : 'them'} back. Tomorrow. Probably. The tag flutters, sceptically.` },
          { if: (s) => missing(s).length > 0, text: (s) => `You think of ${list(missing(s).map((id) => OWNER[id]))}, who went home with nothing. Whatever they lost is still out there, between the pages of some other story, waiting for a reader to notice it.` },
          { if: (s) => s.get('before') !== 'me', text: "And you think of the slanting hand on all those tags. Familiar. Infuriatingly familiar. One day, you think, you'll work out whose it is." },
          "In your coat pocket there's one last tag, blank but for four printed words. *Return to Room 29.* You smile. You'll be back. You always come back.",
        ],
      },

      end_clerk: {
        scene: 'library',
        art: '🧶📟',
        mood: 'candle',
        weather: 'dust',
        ending: { id: 'the-night-clerk', title: 'The Night Clerk', type: 'neutral' },
        text: [
          "You stay. The kettle boils. The bulb in its cage warms up the brown room like a hand round a cup.",
          "Nights pass, though nobody counts them. The queue comes and goes. You learn which owners like to talk and which like to be quick. Tobias brings sea glass. The Narrator brings complaints. Mum brings the post, though none of it is ever addressed to you.",
          "And you write the tags. Hundreds of them, in your small slanting hand. *Lost property. Return to Room 29.* You tie them on things deep in the stories, ahead of time, so that whoever picks them up will know where to bring them.",
          (s) => (s.get('before') === 'me'
            ? "You always knew it would be you. That was the strange comfort of it."
            : "It's a long time before you notice the handwriting is the same as the handwriting that was here when you arrived. You laugh, out loud, alone in the stacks."),
          "Then one night, at two minutes to midnight, you hear the door at the far end of the corridor. Someone new, with full pockets, standing under the caged bulb, reading the job card.",
          "You pick up the pager. You type slowly, one letter at a time.",
          { from: 'Head Office', msg: 'NEW CLERK. GOOD. YOU FOUND IT.', time: '12:00 AM' },
          { msg: 'Delivered · sent tomorrow, 4:12 AM' },
        ],
      },

      end_kept: {
        scene: 'library',
        art: '🏷️🫥',
        mood: 'void',
        fx: 'glitch',
        ending: { id: 'finders-keepers', title: 'Finders Keepers', type: 'bad' },
        text: [
          "You keep it. Of course you keep it. You found it fair and square.",
          "The door won't open. You try the brass key. It turns, and nothing happens, the way nothing happens when you push on a painted door.",
          { from: 'Head Office', msg: 'RULE 1.', time: '4:51 AM' },
          { from: 'Head Office', msg: 'NOTHING LEAVES ROOM 29 STILL CARRYING SOMETHING THAT ISN\'T ITS OWN.', time: '4:51 AM' },
          "You sit down to wait for the door to change its mind. It doesn't. The light under it goes gold, and white, and then nothing.",
          "When the next clerk comes, years from now or tomorrow, they find you on a high shelf near the back, between a brass frog and a dented visor, very still, with a paper tag tied round your wrist on a loop of cotton.",
          "*Lost property. Return to:*",
          "The rest is blank. Nobody knows where you came from. You've forgotten too.",
        ],
      },

      end_management: {
        scene: 'library',
        art: '🎙️🧶',
        mood: 'castle',
        ending: { id: 'under-new-management', title: 'Under New Management', type: 'bad' },
        text: [
          (s) => (s.has('narrated')
            ? "The Narrator is in your chair before the tube has finished going *thwump.* He was behind the counter all night. To him, that's practically a confession, and he is thrilled."
            : "The door bursts open. The Narrator sweeps in, waving the incident report, which has somehow come back down the tube straight into his hands."),
          { speaker: 'The Narrator', say: "*Me?* The great thief of the stories? The mastermind? Oh, this is the best review I've ever had. Guilty! *Terribly* guilty! And as the villain, I am obviously now in charge." },
          "He puts on the cardigan. It does not fit him. He wears it anyway, like a cape.",
          { speaker: 'The Narrator', say: "And the clerk, who was a small, beige sort of person, was gently rewritten into a hatstand, and stood in the corner of Room 29 forever, holding coats. The end. Rather a good one, I think." },
          "You have time to think *hey* before you are a hatstand. You are not a bad hatstand. People hang lovely things on you. But you can't help feeling the story got away from you somewhere.",
          { if: (s) => s.has('ret_biscuit'), text: "Occasionally he leaves a custard cream on your top hook. It's the closest thing to an apology you'll ever get." },
        ],
      },

      end_filed: {
        scene: 'office',
        art: '🗃️📎',
        mood: 'office',
        ending: { id: 'filed-under-misc', title: 'Filed Under Miscellaneous', type: 'neutral' },
        text: [
          "The tube goes *thwump.* A pause. Then it goes *thwump* again and spits your form back out, stamped in red: **INCORRECT. BUT NEATLY WRITTEN.**",
          { from: 'Head Office', msg: 'NOT A DRAUGHT. NOT ME. TRY AGAIN.', time: '4:40 AM' },
          { from: 'Head Office', msg: 'YOU HAVE UNTIL YOU GET IT RIGHT.', time: '4:40 AM' },
          "So you try again. And again. The dawn never quite arrives; it waits politely outside the door, like a taxi with the meter running. You fill in Form 29 in triplicate, then Form 29b, then a form about why you needed Form 29b.",
          "The filing cabinet with every drawer labelled *MISC* fills up with your attempts. You start to suspect that this is where all the wrong answers in all the stories end up. You start to suspect you will be here a while.",
          "Late in the endless morning, the pager buzzes, one last time, kindly.",
          { from: 'Head Office', msg: 'HINT. WHOSE HANDS ARE THESE.', time: '??:??' },
          "You look down at your own hands, the ones holding the pen. And you very nearly get it.",
        ],
      },

      end_secret: {
        scene: 'void',
        art: '🎟️🍿',
        mood: 'night',
        weather: 'stars',
        ending: { id: 'return-to-sender', title: 'Return to Sender', type: 'secret' },
        text: [
          "*Lost property. Return to: Starlite Drive-In. October 31st, 1987. Row four. The seat next to hers.*",
          "The words are barely out of your mouth before the room smells of popcorn and exhaust fumes and cold October.",
          "He shrinks. Not much. Just enough. His face comes out of the shadow, and he's a young man, twenty, maybe, in a jacket with the cuffs pushed up, holding a ticket that has never been torn.",
          { speaker: 'The Extra', say: "She'll be wondering where I got to." },
          "Behind him, where the corridor was, there's a car park full of cars with their headlights off, and a huge white screen in the trees, and the first flicker of a film starting. Somebody in a car in row four leans across and pushes the passenger door open.",
          { speaker: 'The Extra', say: "Hey. Clerk. Thanks for carrying it." },
          "He goes. He doesn't look back. That's the right way to leave a cinema.",
          "The tag on your desk, the old worn-out one that slipped off his wrist, now reads in full, for the first time: *Lost property. Return to Room 29. Returned.*",
          "The pager beeps once. Then, for the first time all night, it has nothing to say.",
        ],
      },
    },
  });
})();
