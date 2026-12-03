/*
 * Last Seen Online — MysteryFate story.
 *
 * SOLUTION (for authors): Ten years ago, on graduation night, Owen Mallory drowned when a car went off
 * Saltmarsh Quay. The inquest said Owen was driving, drunk, alone. He wasn't: Tom Harker was driving. Tom
 * swam out and left him. Callum Reid gave Tom an alibi ("with me at the flat all night") and has been
 * billing Tom £1,500 a month for his silence ever since, as "consultancy".
 * This year Priya recovered Owen's last voicemail from an old phone backup: "Tom's driving, he's fine."
 * She organised the reunion to break Tom in front of everyone. Her plan: a toast to Owen, then at 10:30 she
 * "vanishes" to the boathouse at the foot of the cliff with a sleeping bag, while messages she SCHEDULED in
 * advance post to the group chat on the quarter hour, saying things only she could know. Jess is her safety
 * net: Priya must check in by 1 AM.
 * Callum saw her slip out, followed her, and found her. She threw the alibi in his face. He hit her, locked
 * her in the boathouse, took her phone and the key, and started posting his OWN messages (lowercase, signed
 * x, not on the quarter hour) to build an accident story: "walking out to the point". At dawn she would be
 * "found" at the bottom of the cliff. He didn't know about the scheduled messages, so they keep firing.
 *
 * Clues: quarter (scheduled), lowercase (someone else is typing), voicemail, alibi, jesstext, key, coat,
 * transfers. Red herrings: boots (Tom went out to his car to call his lawyer), draft (Tom's angry unsent text).
 * Board: who / what / why. True = Callum + staged + (money or alibi). Secret = Callum + staged + money,
 * plus clues lowercase + key and the trap question (flag 'trap') sent at 12:22.
 */
(function () {
  'use strict';

  const say = (speaker, text, cond) => (cond === undefined ? { speaker, say: text } : { speaker, say: text, if: cond });
  const m = (from, msg, time) => ({ from, msg, time });
  const st = (msg) => ({ msg });
  const afterSearch = (s) => (s.has('phaseB') ? 'powercut' : 'chat_1222');

  registerStory({
    id: 'last-seen-online',
    title: 'Last Seen Online',
    category: 'mystery',
    tagline: 'Priya vanished at ten. Her phone is still posting in the group chat.',
    description: 'Five old friends, one cliffside house, a storm that has taken the road. The friend who organised the reunion is gone, and her phone keeps posting to the group chat, saying things it shouldn\'t know. Find her before the tide does, and work out which of your friends is typing.',
    cover: '📲',
    accent: '#3fb8af',
    ambient: 'mystery',
    scene: 'house',
    warning: 'Contains: a drowning in the past, violence (mostly off-page), a cliff fall.',
    clues: {
      quarter: { name: 'On the quarter hour', icon: '⏱️', desc: 'Priya\'s messages land at exactly :00, :15, :30 or :45, to the second. Nobody types that punctually. Scheduled sends?' },
      lowercase: { name: 'No capitals, no full stops', icon: '🔡', desc: 'Priya has punctuated every text since 2012. The 12:22 message is all lowercase, signed with an x, and it is not on the quarter hour.' },
      voicemail: { name: 'Owen\'s last voicemail', icon: '📼', desc: 'Saltmarsh Quay, June 2016, laughing: "Tom\'s driving, he\'s fine, he\'s fine, we\'re coming to get you." The inquest said Owen was driving.' },
      alibi: { name: 'Callum\'s statement', icon: '📄', desc: 'Police statement, June 2016: "Tom was with me at the flat all night." Priya has highlighted it and written LIE in the margin.' },
      jesstext: { name: 'Text to Jess, 10:02 PM', icon: '🌙', desc: 'From Priya: "Going dark at 10:30. If I\'m not back by 1, it isn\'t part of the plan any more."' },
      key: { name: 'Empty hook: BOATHOUSE', icon: '🗝️', desc: 'The boathouse key is missing from the boot room. The boathouse is 212 steps down the cliff, at the waterline.' },
      coat: { name: 'Dripping yellow jacket', icon: '🧥', desc: 'Callum\'s rain jacket, soaked through, wet sand in the pocket. He says he hasn\'t been outside all night.' },
      transfers: { name: '£1,500 from T HARKER', icon: '💷', desc: 'Banking alert on Callum\'s phone: a monthly payment from Tom, reference "consultancy". Callum has never consulted on anything.' },
      boots: { name: 'Tom\'s muddy boots', icon: '🥾', desc: 'Caked in red cliff mud, still wet. Tom has been outside tonight, and he didn\'t mention it.' },
      draft: { name: 'Tom\'s unsent draft', icon: '✉️', desc: 'To Priya, never sent, typed at 9:41 PM: "If you say one more word about it this weekend I swear to God."' },
    },
    voices: {
      narrator: { gender: 'female', pitch: 0.95, rate: 0.97, accent: 'en-GB', note: 'low, close, storm-night storyteller' },
      'Priya': { gender: 'female', pitch: 1.05, rate: 0.98, accent: 'en-GB', note: 'precise, warm, steel underneath' },
      'Tom': { gender: 'male', pitch: 0.85, rate: 1.04, accent: 'en-GB', note: 'posh, charming, coming apart at the seams' },
      'Jess': { gender: 'female', pitch: 0.98, rate: 1.08, accent: 'en-IE', note: 'blunt A&E nurse, dry as a bone' },
      'Callum': { gender: 'male', pitch: 1.1, rate: 1.12, accent: 'en-AU', note: 'the joker, quick and friendly, five years in Melbourne' },
      'Owen': { gender: 'male', pitch: 1.15, rate: 1.12, accent: 'en-IE', volume: 0.7, note: 'a ghost on a voicemail, young, laughing, tipsy' },
      'Dispatcher': { gender: 'female', pitch: 0.9, rate: 0.95, accent: 'en-US', note: 'calm emergency operator, breaking up' },
      'You': { gender: 'neutral', pitch: 1, rate: 1 },
    },
    flags: [],
    start: 'intro',
    scenes: {
      // ------------------------------------------------------------------ 11:52 PM
      intro: {
        title: '11:52 PM — The Landing',
        chat: 'Lake House 🏡',
        art: '📲',
        mood: 'storm',
        weather: 'rain',
        scene: 'stairwell',
        fx: 'shake',
        text: [
          'Priya has been missing for eighty-two minutes, and she just texted the group chat.',
          'You are standing on the upstairs landing of Gull Point House, pressed against the round window, because this is the only place in the house with one bar of signal. Outside, the storm is trying to take the cliff apart. The road down to the village washed out at nine. Nobody is coming and nobody is leaving.',
          'Five of you came for the reunion. You, Tom, Jess, Callum, and Priya, who organised everything: the house, the rota, the playlist, the toast at dinner. *To Owen,* she said, glass raised, looking at nobody in particular. Ten years since he drowned. Then at half ten she went to "get some air", and she never came back.',
          'The group chat is still called what it was called at uni, after the student house with the flooded cellar.',
          m('Priya', 'Is everyone settled in? Dinner at 8. Dress code: honest. 🏡', '6:30 PM'),
          m('Callum', 'honest?? I only packed lies and a hoodie', '6:31 PM'),
          m('Priya', 'Still looking for me? Look closer to home. One of you has been lying for ten years, and tonight you are going to stop.', '11:45 PM'),
          'You tap the message for details. Sent **11:45:00**. You scroll up to the one before it, the one that made Jess drop a plate: *Did everyone enjoy the toast? One of you didn\'t.* Sent **11:30:00**. Both of them [[land on the quarter hour, to the second|quarter]].',
          'Downstairs, someone is laughing too loudly. The landing light flickers. Under the message, the little grey word changes from *Delivered* to *Read*.',
        ],
        choices: [
          {
            text: 'Reply in the chat',
            reply: true,
            hint: 'If she\'s reading, she can answer.',
            art: '⌨️',
            outcome: [
              m('You', 'Priya where ARE you. This isn\'t funny. The road\'s gone, it\'s a storm, just tell us you\'re ok', '11:53 PM'),
              st('Delivered'),
              st('Read 11:53 PM'),
              'Read. Instantly. Somebody is holding that phone, right now, looking at your words.',
              'Three dots appear. *Typing...* Your heart slams. The dots stop. They don\'t come back.',
            ],
            next: 'kitchen',
          },
          {
            text: 'Call her phone',
            hint: 'One bar. It might just connect.',
            art: '📞',
            outcome: [
              'The call connects. It rings. Your own pulse is louder than the tone.',
              'It rings twice. Then it stops, mid-ring, and you get the flat robot voice of voicemail. Not *unavailable*. Not *switched off*. **Declined.**',
              'Somebody looked at your name on that screen and pressed the red button.',
              'Downstairs, the laughing stops.',
            ],
            next: 'kitchen',
          },
          {
            text: 'Go down and get everyone together',
            hint: 'Nobody goes anywhere alone any more.',
            art: '🏃',
            outcome: [
              'You take the stairs two at a time, phone still lit in your hand, the house creaking around you like a ship.',
              'Halfway down, you hear a phone buzz. Just once. A short, flat vibration, the sound of a phone on silent in somebody\'s pocket. By the time you reach the hall, you can\'t tell where it came from.',
            ],
            next: 'kitchen',
          },
        ],
      },

      // ------------------------------------------------------------------ 12:05 AM
      kitchen: {
        title: '12:05 AM — The Kitchen',
        art: '🫖',
        mood: 'candle',
        weather: 'rain',
        scene: 'kitchen',
        text: [
          'The kitchen is the warmest room in the house and the only one where everyone can see everyone else. It doesn\'t feel warm.',
          '**Tom** is pacing in front of the Aga in a cashmere jumper that cost more than your rent, reading the chat over and over. Tom Harker, golden boy, property developer, engaged to someone with a hyphenated surname. He hasn\'t sat down since the toast.',
          '**Jess** is at the table with her phone face up in front of her, checking the time every thirty seconds like she\'s on a night shift. A&E nurse. The calmest person you know. She is not calm.',
          '**Callum** is making tea nobody asked for. Hoodie sleeves pulled down over his hands. He was "in the loo" when you came down. He has made eleven jokes in five minutes and every one of them landed like a dropped tray.',
          say('Callum', 'Right. Options. One: she\'s pranking us. Two: she\'s pranking us. Three, and hear me out, she\'s pranking us. It\'s Priya. She once faked her own engagement to win a pub quiz.'),
          say('Tom', 'She knows something. *One of you has been lying for ten years.* What does that even mean?'),
          say('Jess', 'It means what it says, Tom.'),
          'Nobody speaks for a second. The rain hammers the skylight. Then they all look at you, because you\'re the one who stood on the landing and read it first.',
        ],
        choices: [
          {
            text: 'Search Priya\'s room',
            hint: 'Whatever she was planning, she planned it in there.',
            art: '🚪',
            outcome: [
              'You take the big torch from the drawer and go back up. Nobody follows you. You notice that.',
              'Priya\'s door isn\'t locked. Of course it isn\'t. She wanted it found.',
            ],
            next: 'room',
          },
          {
            text: 'Take Jess aside',
            hint: 'She keeps checking the time. Like she\'s waiting for something.',
            art: '👩‍⚕️',
            outcome: [
              'You touch Jess\'s elbow and nod at the utility room. She comes, but she brings her phone, and she holds it screen-down against her chest.',
              'You shut the door. The washing machine smells of other people\'s holidays.',
            ],
            next: 'jess_talk',
          },
          {
            text: 'Check the boot room by the back door',
            hint: 'If she went outside, she went out that way.',
            art: '🥾',
            outcome: [
              say('Callum', 'Where are you going? There\'s nothing out there but weather.'),
              'You don\'t answer. The boot room is a cold stone corridor between the kitchen and the back door, full of coats and wellies and the smell of wet dog, though there is no dog.',
            ],
            next: 'bootroom',
          },
        ],
      },

      // ------------------------------------------------------------------ SEARCH: PRIYA'S ROOM
      room: {
        title: 'Priya\'s Room',
        art: '🛏️',
        mood: 'night',
        weather: 'rain',
        scene: 'bedroom',
        enter: { set: ['v_room'] },
        text: [
          'Priya\'s room is the tidiest room in the house, which is how you know something is wrong. The bed is made with hospital corners. Her suitcase is open on the rack, clothes folded by colour.',
          'Her phone charger is still in the wall, the cable lying on the pillow like something that let go.',
          'On the bedside table, a framed photo you haven\'t seen in years: the six of you on the steps of the old Lake House. Owen in the middle, mid-laugh, his arm around Priya. You were all twenty-one. Two months later, Owen\'s car went off Saltmarsh Quay at two in the morning. Drunk, the inquest said. Alone.',
          'Her laptop is on the desk, lid closed. A wardrobe door hangs open an inch. Beside the bin there is a little drift of torn paper.',
        ],
        choices: [
          {
            text: 'Open her laptop',
            hint: 'You know her password. Everyone does. It\'s Owen\'s birthday.',
            art: '💻',
            outcome: [
              'Zero six eleven nine five. It opens first time. Of course it does. She has used Owen\'s birthday for everything since he died.',
              'One document open on the screen, titled **SALTMARSH**. A timeline. Dates, names, a scan of the inquest report with whole paragraphs struck through in red.',
              'At the bottom, an audio file, recovered from a phone backup this February. Under it, Priya has typed out what it says, word for word:',
              say('Owen', 'Pree! We\'re coming to get you, stay at the station. [[Tom\'s driving, he\'s fine, he\'s fine, he\'s had like two|voicemail]]. Tom, watch the... Tom!'),
              'Then nothing. The recording ends at 1:58 AM. The car went into the water at two.',
              'Owen wasn\'t driving. Your mouth goes dry. Downstairs, a kettle starts to scream.',
            ],
            next: afterSearch,
          },
          {
            text: 'Search the wardrobe',
            hint: 'Something is missing. You can feel it.',
            art: '🧳',
            outcome: [
              'Her good waterproof is gone. Her walking boots are gone. The spare sleeping bag from the landing cupboard, which you noticed yesterday because it smelled of mothballs, is gone too.',
              'You don\'t pack a sleeping bag to get some air. You pack a sleeping bag to stay somewhere.',
              'On the wardrobe floor, a clear plastic folder. Inside: a photocopy of an old police statement, dated June 2016, signed **Callum Reid**. One line is highlighted in yellow: [[Tom was with me at the flat all night. We never left|alibi]]. In the margin, in Priya\'s neat capitals: **LIE.**',
            ],
            next: afterSearch,
          },
          {
            text: 'Piece together the torn paper by the bin',
            hint: 'Priya tears up her lists when she\'s done with them.',
            art: '🧩',
            outcome: [
              'You kneel and slide the scraps together on the carpet, torch in your teeth. Priya\'s handwriting. A list, the way she plans everything.',
              '*10:30 GO. 11:30 toast msg. 11:45 lying msg. 12:15 Tom. 12:45 the water. 1:15 if not back...*',
              'Times. Every one of them [[on the quarter hour, each one ticked off as scheduled|quarter]]. The bottom of the page is missing.',
              'She wrote the messages before she left. She is not typing them. Which means, for all you know, she isn\'t typing anything at all.',
            ],
            next: afterSearch,
          },
        ],
      },

      // ------------------------------------------------------------------ SEARCH: JESS
      jess_talk: {
        title: 'The Utility Room',
        art: '🧺',
        mood: 'night',
        weather: 'rain',
        scene: 'basement',
        enter: { set: ['v_jess'] },
        text: [
          'Jess leans against the tumble dryer and folds her arms around her phone.',
          say('Jess', 'Go on, then. Ask.'),
          'Up close, she looks wrecked. Mascara at the corners. A thumbnail bitten down to the quick, which you have never once seen Jess do, not in finals, not when her dad was ill.',
          say('Jess', 'She\'s fine. Priya is always fine. She plans things. She\'s probably sitting somewhere dry laughing at us. That\'s what I\'d bet on.'),
          'The way she says *bet* sounds like someone who has already lost.',
          'Her phone buzzes against her chest. She flinches so hard she nearly drops it, checks it, and her face falls. Just a weather alert.',
        ],
        choices: [
          {
            text: 'Ask what the toast to Owen meant',
            hint: 'Jess and Priya were close. Closer than anyone.',
            art: '🥂',
            outcome: [
              say('Jess', 'You really want to know?'),
              'She thumbs through her phone and turns it to you. A photo of a document. An old police statement, signed **Callum Reid**, with one line highlighted in yellow: [[Tom was with me at the flat all night. We never left|alibi]].',
              say('Jess', 'Priya sent me that in March. She said if anything ever happened to her, I was to give it to the police. I told her she was being dramatic.'),
              say('Jess', 'Owen\'s car went off the quay at two in the morning, and Tom was "at the flat all night", and Callum swore to it. That\'s all I know. That\'s all I\'m saying.'),
            ],
            next: afterSearch,
          },
          {
            text: 'Grab her phone',
            hint: 'Whoever she\'s waiting to hear from, you want to know too.',
            art: '📱',
            outcome: [
              'You\'re faster than she expects. You twist the phone out of her hand and it lights up in yours, already open on a thread.',
              'From **Priya**, 10:02 PM: [[Going dark at 10:30. If I\'m not back by 1, it isn\'t part of the plan any more|jesstext]].',
              say('Jess', 'Give that back. *Give it back.*'),
              'She snatches it. Her hands are shaking. She holds your eyes for a long second and then says, very quietly:',
              say('Jess', 'It\'s a plan. It\'s her plan. Don\'t ruin it. And don\'t you dare tell Tom.'),
            ],
            next: afterSearch,
          },
          {
            text: 'Ask where everyone was at eleven',
            hint: 'Somebody wasn\'t where they said.',
            art: '🕚',
            outcome: [
              say('Jess', 'In the bath. Then in bed with a book, not reading it. Tom went out to his car around eleven, I heard the front door. Callum...'),
              'She stops. Frowns at the floor like it has the answer written on it.',
              say('Jess', 'Callum said he was in his room all night. But somebody came in the back door at about half eleven. I heard it bang. I thought it was Priya coming back. I nearly cried, I was so relieved.'),
              say('Jess', 'Then nobody came upstairs.'),
            ],
            next: afterSearch,
          },
        ],
      },

      // ------------------------------------------------------------------ SEARCH: BOOT ROOM
      bootroom: {
        title: 'The Boot Room',
        art: '🧥',
        mood: 'fog',
        weather: 'rain',
        scene: 'corridor',
        enter: { set: ['v_back'] },
        text: [
          'The boot room smells of salt and rubber. The back door rattles in its frame with every gust, like someone outside is trying the handle.',
          'A row of coats on pegs. Callum\'s yellow rain jacket hangs at the end, [[still dripping onto the flagstones|coat]], though he has told you twice tonight that he hasn\'t set foot outside.',
          'Under the bench, Tom\'s expensive boots, [[caked to the ankle in red cliff mud|boots]]. Still wet.',
          'By the door, a wooden board of key hooks, each with a little brass tag: FRONT, SHED, GATE. One hook is empty. Its tag reads [[BOATHOUSE|key]].',
          'The boathouse is at the very bottom of the cliff, two hundred and twelve steps down, where the sea comes in.',
        ],
        choices: [
          {
            text: 'Go through the pockets of the wet jacket',
            hint: 'Callum would never notice. Probably.',
            art: '🔦',
            outcome: [
              'Cold water runs up your sleeve. Left pocket: a lighter, a bus ticket from Melbourne, a dog-eared tenner.',
              'Right pocket: wet sand. A whole fistful of it, packed into the seams. There\'s no sand on the cliff path. Sand is at the bottom. Sand is where the boathouse is.',
              'Behind you, the kitchen door opens. Callum leans in, smiling, holding two mugs.',
              say('Callum', 'You lost? Tea\'s up.'),
              'You take your hand out of his pocket very slowly. He looks at your wet sleeve. He keeps smiling.',
            ],
            next: afterSearch,
          },
          {
            text: 'Open the back door and look down the cliff',
            hint: 'If there\'s a light down there, you\'ll see it.',
            art: '🌊',
            fx: 'shake',
            outcome: [
              'The wind rips the door out of your hand and slams it against the wall. Rain like thrown gravel. You squint down into the dark.',
              'The steps zigzag down the cliff face to a black smudge at the waterline: the boathouse. For one second you think there\'s a glow in its little window, orange, like a torch through a sleeping bag.',
              'Then a wave hits the slipway, white and enormous, and when the spray clears there is nothing but dark. You fight the door shut. Your hands won\'t stop shaking.',
            ],
            next: afterSearch,
          },
          {
            text: 'Ask Tom about his boots',
            hint: 'He said he hadn\'t been outside either.',
            art: '🥾',
            outcome: [
              'You carry the boots into the kitchen and put them on the table between the mugs. Mud slides onto the wood.',
              say('Tom', 'Fine. Fine! I went out to the car. There\'s signal at the top of the drive if you stand on the bonnet. I called my lawyer, all right? At eleven o\'clock at night. Because of a *toast.*'),
              say('Callum', 'Why would you need a lawyer for a toast, mate?'),
              'Tom looks at Callum. Callum looks at his tea. Something passes between them, quick and old and ugly, and then it\'s gone.',
            ],
            next: afterSearch,
          },
        ],
      },

      // ------------------------------------------------------------------ 12:22 AM BOTTLENECK
      chat_1222: {
        title: '12:22 AM — Lake House 🏡',
        chat: 'Lake House 🏡',
        art: '💬',
        mood: 'storm',
        weather: 'rain',
        scene: 'house',
        text: [
          'Everyone\'s phone buzzes at once. Four people jerk like they\'ve been touched with a wire.',
          m('Priya', 'Tom. Do you still dream about the water? I do. Every night.', '12:15 AM'),
          'Tom makes a sound like he has been punched. He walks out of the room and you hear him being sick in the downstairs loo.',
          'Seven minutes later, while Tom is still gone, the chat moves again.',
          m('Priya', 'sorry everyone. needed air. walking out to the point to clear my head. dont wait up x', '12:22 AM'),
          'You read it three times. Something snags. Priya writes in full sentences, with capital letters, like a solicitor. She once corrected a *their* in a breakup text. This one has [[no capitals, no full stops, and a kiss at the end|lowercase]]. And it came at 12:22, nowhere near the quarter hour.',
          say('Callum', 'There you go. She\'s out at the point having a moment. Classic Priya. Panic over.'),
          say('Jess', 'The point is a cliff, Callum. In a storm.'),
          'The point is a bench on a bare headland with a hundred-foot drop. If she really is walking out there right now...',
        ],
        choices: [
          {
            text: 'Text her a question only Priya could answer',
            reply: true,
            hint: 'If it\'s really her, she\'ll know. If it isn\'t...',
            art: '❓',
            set: ['trap'],
            outcome: [
              'You think of something nobody outside the old Lake House could know. The thing you all named. The thing Priya loved most and Owen once set on fire.',
              m('You', 'If that\'s really you: what was the haunted toaster called', '12:24 AM'),
              st('Read 12:24 AM'),
              'Typing. Stopping. Typing. A long, long pause, the kind of pause where somebody is scrolling back through years of messages, searching for a word.',
              m('Priya', 'lol what toaster. go to bed x', '12:27 AM'),
              'The toaster was called **Gordon**. Priya gave it a eulogy. She cried at it, laughing, with Owen holding the fire extinguisher.',
              'Whoever has Priya\'s phone doesn\'t know Gordon. You look around the kitchen. Tom is in the loo. Jess is staring at her screen. Callum has his hands in his hoodie pocket, and he is looking at you.',
            ],
            next: 'split',
          },
          {
            text: 'Run for the point',
            hint: 'If she\'s out on that headland, minutes matter.',
            art: '🌬️',
            outcome: [
              'You grab the big torch and a coat that isn\'t yours. Tom comes out of the loo grey-faced and follows you without a word. Nobody tries to stop you. Callum says, "Be careful," and it sounds almost real.',
            ],
            next: 'cliffpath',
          },
          {
            text: 'Climb to the landing and call 999',
            hint: 'One bar. Maybe enough for a voice call.',
            art: '🆘',
            outcome: [
              'You take the stairs at a run. The round window on the landing isn\'t enough; the bar keeps flickering out. There\'s a tiny balcony off the end of the landing, barely a ledge with a railing, hanging over the drop.',
              'You open the door. The storm comes in to meet you.',
            ],
            next: 'balcony',
          },
        ],
      },

      // ------------------------------------------------------------------ TIMED: THE POINT
      cliffpath: {
        title: '12:31 AM — The Point',
        art: '🌊',
        mood: 'storm',
        weather: 'rain',
        scene: 'mountains',
        fx: 'shake',
        timer: 9,
        timeout: {
          art: '🌊',
          fx: 'redflash',
          outcome: [
            'You hesitate a second too long, staring at the scarf, and the sea decides for you.',
            'A wave hits the base of the cliff and comes straight up it, a white wall of spray that knocks you flat. You slide. Grass, mud, nothing. A hand clamps on your collar: Tom, flat on his belly, hauling you back from the edge with a sound like a sob.',
            'When you can stand, the scarf is gone. Torn off the bench and into the dark.',
            say('Tom', 'Inside. *Inside.* She\'s not out here. Nobody could be out here.'),
          ],
          next: 'split',
        },
        text: [
          'The path to the point is a strip of mud between gorse and nothing. The wind doesn\'t blow so much as shove, a huge flat hand trying to push you off the world.',
          'The bench is there, black and soaked, at the end of the headland. And tied to its arm, snapping like a flag, is Priya\'s red scarf.',
          'Tied. Neatly. In a bow.',
          say('Tom', 'She\'s not here. She\'s not... where is she? *PRIYA!*'),
          'The edge is three steps past the bench. Below it, the sea is a roaring white throat. Another big wave is coming; you can hear it gathering in the dark.',
        ],
        choices: [
          {
            text: 'Grab the scarf and drag Tom back',
            hint: 'It\'s evidence. And this is no place to stand.',
            art: '🧣',
            outcome: [
              'You rip the bow loose and stuff the scarf inside your coat, then take Tom by the arm and pull. He comes like a sleepwalker.',
              'Halfway back, it hits you. Priya ties knots like a sailor. Her dad taught her. That bow was the kind you tie on a present. Somebody else tied it, somebody who wanted it found.',
            ],
            next: 'split',
          },
          {
            text: 'Ask Tom what Owen has to do with this',
            hint: 'He\'s about to break. Let him.',
            art: '🗣️',
            outcome: [
              'You have to shout it, mouth almost against his ear. *What did you do, Tom?*',
              say('Tom', 'She sent me a recording last month. No message. Just the file. Owen, laughing: [[Tom\'s driving, he\'s fine, he\'s fine|voicemail]]. Ten years. Ten years and she sends me *that.*'),
              say('Tom', 'I didn\'t touch her. I swear to you on my life. I wanted to, tonight. I wanted to shut her up. But I didn\'t. I don\'t know where she is.'),
              'He is crying now, or it\'s the rain. The wave hits below you like a bomb, and you both run.',
            ],
            next: 'split',
          },
          {
            text: 'Shine the torch down at the boathouse',
            hint: 'From the point you can see the bottom of the cliff steps.',
            art: '🔦',
            outcome: [
              'You swing the torch beam down and along the cliff to where the steps end. The boathouse squats at the waterline, waves breaking over its slipway.',
              'Its door is shut. And there is a new padlock on the outside, bright as a coin in the beam. Someone locked that door from the outside, tonight.',
              'The spray comes up and you both stagger back. But you saw it.',
            ],
            next: 'split',
          },
        ],
      },

      // ------------------------------------------------------------------ TIMED: THE BALCONY
      balcony: {
        title: '12:30 AM — The Balcony',
        art: '📶',
        mood: 'storm',
        weather: 'rain',
        scene: 'rooftop',
        timer: 8,
        timeout: {
          art: '🚪',
          fx: 'shake',
          outcome: [
            'You stand there too long, staring at the flickering bar, and the wind makes the decision. The balcony door behind you slams shut. You hear the old latch drop.',
            'You hammer on the glass for five long, freezing minutes before Jess appears on the landing, white as paper, and lets you in.',
            say('Jess', 'What were you *doing* out there? I thought... for a second I thought...'),
            'She doesn\'t finish. She just holds on to your arm too tight.',
          ],
          next: 'split',
        },
        text: [
          'The balcony is a slab of stone the size of a doormat with a waist-high iron railing. Beyond it: black air, then the sea.',
          'You hold your phone up. One bar. None. One. The rain is so heavy the screen keeps registering it as taps.',
          'If you stood on the railing, just for a second, you\'d be clear of the roof. You\'d get two bars. Maybe three.',
          'The wind leans on you. The railing creaks in its bolts.',
        ],
        choices: [
          {
            text: 'Hold the phone out over the railing and dial 999',
            hint: 'Arm out into the storm. Don\'t drop it.',
            art: '🆘',
            set: ['police'],
            outcome: [
              'You lock your knees against the iron and push your arm out as far as it will go. It rings. It actually rings.',
              say('Dispatcher', 'Emergency, which serv... you\'re breaking up, caller...'),
              'You shout the address. You shout *Gull Point. Missing woman. Priya Nair.* You shout it three times.',
              say('Dispatcher', '...the coast road is closed... first light... the coastguard at first...'),
              'The line dies. But someone, somewhere, wrote down her name. First light. That\'s six hours away. You go back inside with your arm numb to the shoulder.',
            ],
            next: 'split',
          },
          {
            text: 'Climb onto the railing for a second bar',
            hint: 'Just for a second. Just for one call.',
            art: '🧗',
            outcome: [
              'You put one foot on the bottom rail, then the other on the top. Two bars. *Two bars.* You laugh out loud.',
              'You hit call. The railing moves.',
            ],
            next: 'end_onebar',
          },
          {
            text: 'Get back inside',
            hint: 'You can\'t help Priya from the bottom of a cliff.',
            art: '🚪',
            outcome: [
              'You back off the ledge and wrestle the door shut. The house goes quiet around you, except for the storm, and except for a sound from the floor below: a phone, buzzing once on silent, then stopping.',
              'You stand very still. It doesn\'t buzz again.',
            ],
            next: 'split',
          },
        ],
      },

      // ------------------------------------------------------------------ 12:40 AM — SECOND SEARCH
      split: {
        title: '12:40 AM — The Hall',
        art: '🏚️',
        mood: 'night',
        weather: 'rain',
        scene: 'corridor',
        enter: { set: ['phaseB'] },
        text: [
          'Everyone drifts back to the kitchen like it\'s a lifeboat. Jess puts the kettle on and doesn\'t make anything. Tom sits on the floor with his back against the Aga. Callum says he\'s going to "have a lie down, wake me if she turns up", and goes upstairs.',
          { if: 'trap', text: 'Callum takes his phone with him. Both hands in his hoodie pocket. You think about a toaster called Gordon.' },
          { if: 'police', text: 'You tell them the coastguard is coming at first light. Tom closes his eyes. Callum stops on the stairs for a second, then keeps going.' },
          'You have maybe half an hour before someone notices you\'re gone. The house has four bedrooms and a dozen places to hide a secret.',
        ],
        choices: [
          {
            text: 'Search Callum\'s room',
            hint: 'He\'s "lying down". Is he?',
            art: '🛌',
            outcome: [
              'Callum\'s door is ajar. You push it. The bed is empty. You hear the shower running in the bathroom down the hall, loud, and a radio.',
              'You slip in and close the door to a crack behind you.',
            ],
            next: 'callum_room',
          },
          {
            text: 'Search Tom\'s room',
            hint: 'He\'s the one she\'s been talking to all night.',
            art: '🥃',
            outcome: [
              'Tom\'s room smells of whisky and expensive aftershave. You leave the light off and use your phone torch.',
            ],
            next: 'tom_room',
          },
          {
            text: 'Go through Priya\'s room',
            hint: 'You haven\'t been in there yet.',
            if: '!v_room',
            art: '🚪',
            outcome: ['You climb back up the stairs to Priya\'s door. It isn\'t locked. She wanted it found.'],
            next: 'room',
          },
          {
            text: 'Go back to the boot room',
            hint: 'You haven\'t checked the back door yet.',
            if: '!v_back',
            art: '🥾',
            outcome: ['You slip through the kitchen while Jess has her back turned. The boot room is freezing. The back door rattles like it wants in.'],
            next: 'bootroom',
          },
        ],
      },

      callum_room: {
        title: 'Callum\'s Room',
        art: '💸',
        mood: 'night',
        weather: 'rain',
        scene: 'hotel-room',
        text: [
          'Callum lives out of his bag like a man who expects to leave in a hurry. Clothes balled. A carton of cigarettes. A paperback about Bitcoin, unbroken spine.',
          'His phone is on the bedside table, charging, face up. While you look at it, it lights with a notification, a monthly one by the look of it, from his bank: [[You received £1,500.00 from T HARKER. Ref: CONSULTANCY|transfers]].',
          'Callum works in a phone shop in Leeds. He told you that at dinner. He made a joke about it.',
          'Down the hall, the shower stops.',
        ],
        choices: [
          {
            text: 'Photograph the notification',
            hint: 'Quick. Proof is proof.',
            art: '📸',
            outcome: [
              'Click. Your phone\'s fake shutter sound is the loudest thing in the world. You freeze. Nothing.',
              'You scroll his notifications before it locks: the same payment, the same day, every month, as far back as the phone remembers. *T HARKER. CONSULTANCY.*',
              'Ten years of Tom paying Callum. Ten years since Callum told the police Tom never left the flat.',
            ],
            next: 'powercut',
          },
          {
            text: 'Check under the mattress',
            hint: 'Everyone hides things in the same place.',
            art: '🛏️',
            outcome: [
              'You lift the corner. Nothing but a slat and some dust. You run your hand along the bag instead.',
              'In the side pocket: a brand-new padlock packet, torn open. The padlock is gone. The receipt is from a hardware shop in the village, dated yesterday.',
              'Yesterday. Before any of this started.',
            ],
            next: 'powercut',
          },
          {
            text: 'Get out before he catches you',
            hint: 'The bathroom door is opening.',
            art: '🏃',
            outcome: [
              'You make it into the hall just as the bathroom door opens. Callum, towel round his neck, hair dry. Completely dry.',
              say('Callum', 'You all right? You look like you\'ve seen a ghost.'),
              'He had the shower running. He wasn\'t in it. You say something about looking for paracetamol and walk away and feel his eyes on your back all the way to the stairs.',
            ],
            next: 'powercut',
          },
        ],
      },

      tom_room: {
        title: 'Tom\'s Room',
        art: '🥃',
        mood: 'night',
        weather: 'rain',
        scene: 'hotel-room',
        text: [
          'A bottle of single malt on the windowsill, two thirds gone. His laptop open on the bed, a half-written email to someone called *Hugo, Harker Developments*, subject line: *Urgent. Personal. Call me.*',
          'His spare phone, the work one, is on the pillow, unlocked. The last thing on the screen is a text to Priya. Never sent. Typed at 9:41 PM, right after the toast: [[If you say one more word about it this weekend I swear to God|draft]].',
          'Under the laptop, a padded envelope addressed to Tom in Priya\'s handwriting. Postmarked last month. Inside: a memory stick labelled SALTMARSH.',
        ],
        choices: [
          {
            text: 'Play what\'s on the memory stick',
            hint: 'Volume low. Very low.',
            art: '🎧',
            outcome: [
              'One audio file. You hold the laptop speaker to your ear. Wind. Engine noise. Music, tinny, a song you all danced to in second year. Then a voice you haven\'t heard in ten years.',
              say('Owen', 'Pree! We\'re coming to get you. [[Tom\'s driving, he\'s fine, he\'s fine, he\'s had like two|voicemail]]. Tom, watch the... Tom!'),
              'A bang. Water. The file ends.',
              'You sit on Tom\'s bed in the dark for a moment, and you cannot breathe.',
            ],
            next: 'powercut',
          },
          {
            text: 'Take the work phone',
            hint: 'That draft might matter later.',
            art: '📱',
            outcome: [
              'You slide the phone into your back pocket. It\'s warm. Your heart is going like a drum.',
              'Tom wanted to shut Priya up. He wrote it down. But he didn\'t send it, and you keep coming back to that: he didn\'t send it.',
            ],
            next: 'powercut',
          },
          {
            text: 'Read the email to Hugo',
            hint: 'Why does Tom need help at midnight?',
            art: '📧',
            outcome: [
              '*Hugo. Something from uni may come out this weekend. The thing I told you about. I need to know where I stand if a witness changes his story. I can pay him more, but I don\'t think it\'s about money any more.*',
              '*A witness changes his story.* Tom isn\'t afraid of Priya. He\'s afraid of whoever the witness is.',
            ],
            next: 'powercut',
          },
        ],
      },

      // ------------------------------------------------------------------ TIMED: POWER CUT
      powercut: {
        title: '1:02 AM — Blackout',
        art: '🌑',
        mood: 'void',
        weather: 'rain',
        scene: 'stairwell',
        fx: 'glitch',
        timer: 8,
        timeout: {
          art: '💥',
          fx: 'redflash',
          outcome: [
            'You freeze, and the footsteps don\'t. Someone slams into you shoulder-first. Your hip hits the banister and you go down three stairs on your back.',
            'By the time you\'ve got your phone torch on, the stairwell is empty. Somewhere below, the back door bangs. Then, a minute later, bangs again.',
            'The lights stutter back on. Everyone is in the kitchen, looking innocent, and one of them is breathing hard.',
          ],
          next: 'jess1am',
        },
        text: [
          'You\'re halfway down the stairs when the lights die. All of them, all at once, with a soft electrical sigh. The fridge stops humming. The world shrinks to the sound of the storm.',
          'Total dark. Then a creak on the stair below you. Then another, coming up. Somebody is on the stairs with you, moving without a light.',
          'They\'re close enough that you can hear them breathing. Close enough to touch.',
        ],
        choices: [
          {
            text: 'Grab them',
            hint: 'Whoever it is, you\'ll know.',
            art: '✊',
            set: ['grabbed'],
            outcome: [
              'You lunge and catch a wrist. Cold. Wet. A sleeve [[soaked through, sand gritty under your fingers|coat]]. The arm twists out of your grip with a strength that frightens you.',
              say('Callum', 'Jesus! It\'s me! It\'s me! I was going to the fuse box!'),
              'His phone torch snaps on. Callum, grinning, rain on his face. The fuse box is in the hall. He was coming up from the back door.',
              say('Callum', 'Old house. Dodgy wiring. You nearly gave me a heart attack.'),
            ],
            next: 'jess1am',
          },
          {
            text: 'Stand still and listen',
            hint: 'Let them pass. Hear where they go.',
            art: '👂',
            outcome: [
              'You hold your breath. The footsteps stop on the stair right below you. For a long, long second, neither of you moves.',
              'Then a phone buzzes. Once. A short flat vibration from the dark at the height of a hip, maybe a jacket pocket. Whoever it is swears under their breath and goes back down, fast.',
              'You check the time on your own screen: 1:00 AM exactly. On the hour. You think of Priya\'s list, and of every phone in the house that should have buzzed just then, and of the one that did.',
            ],
            next: 'jess1am',
          },
          {
            text: 'Shout for everyone',
            hint: 'No one sneaks in a crowd.',
            art: '📣',
            outcome: [
              'You shout every name you know. Doors bang. Torches bloom. Jess on the landing, Tom in the hall doorway with a bottle in his hand like a club.',
              'Callum, at the bottom of the stairs, wet hair, holding a fuse in one hand like a magic trick.',
              say('Callum', 'Fixed it! Don\'t all thank me at once.'),
              'The lights flicker on. Nobody thanks him. The back door is still swinging on its hinges.',
            ],
            next: 'jess1am',
          },
        ],
      },

      // ------------------------------------------------------------------ 1:08 AM
      jess1am: {
        title: '1:08 AM — The Kitchen',
        art: '⏰',
        mood: 'candle',
        weather: 'rain',
        scene: 'kitchen',
        text: [
          'It\'s past one, and Jess is falling apart.',
          'She sits at the table with her phone in both hands, refreshing a thread that doesn\'t refresh. Her lips move. You realise she\'s counting.',
          say('Jess', 'She was supposed to... it\'s gone one. It\'s gone *one.*'),
          say('Tom', 'Supposed to what? Jess? *Supposed to what?*'),
          'Callum is drying his hair with a tea towel. He stops.',
          'The clock on the oven says 1:08. If Priya has a next message, it lands at 1:15.',
        ],
        choices: [
          {
            text: 'Make Jess tell everyone',
            hint: 'Whatever she promised Priya, that promise is dead.',
            art: '🗣️',
            chat: 'Priya 🌙',
            outcome: [
              'Jess looks at you. Then she puts the phone in the middle of the table and turns it round so everyone can read.',
              m('Priya', 'Plan is on. Toast at 9. Nobody will sleep after that.', '6:12 PM'),
              m('Jess', 'Pree I still think this is mad', '6:13 PM'),
              m('Priya', '[[Going dark at 10:30. If I\'m not back by 1, it isn\'t part of the plan any more|jesstext]]. Love you. Don\'t tell Tom.', '10:02 PM'),
              m('Jess', 'its 1. where are you', '1:00 AM'),
              st('Delivered'),
              say('Jess', 'She did it on purpose. All of it. The vanishing, the messages, she scheduled them weeks ago. It was meant to scare a confession out of you, Tom.'),
              say('Jess', 'And now it\'s past one and she hasn\'t come back. So it isn\'t a plan any more, is it.'),
              'Tom has gone completely white. Callum sits down slowly, like his knees have stopped working.',
            ],
            next: 'final_chat',
          },
          {
            text: 'Watch who leaves the room',
            hint: 'At 1:15, the next message lands. Who won\'t be here for it?',
            art: '👁️',
            set: ['watched'],
            outcome: [
              'You lean against the dresser where you can see every face and say nothing. You let the silence work.',
              'At 1:13, Callum stands up.',
              say('Callum', 'Going to check the fuse box again. Don\'t want another blackout.'),
              'He goes into the hall. You can see the fuse box from here, through the doorway. He doesn\'t stop at it. He walks past it, into the downstairs loo, and locks the door.',
            ],
            next: 'final_chat',
          },
          {
            text: 'Lay the scraps of the night out on the table',
            hint: 'Sometimes you see it when it\'s all in one place.',
            art: '🗂️',
            outcome: [
              'You put everything you have in front of you on the scrubbed pine: your phone with the chat open, your notes, the timeline you\'ve been building in your head since 11:52.',
              'Messages on the quarter hour. One that wasn\'t. A declined call. A key that isn\'t on its hook. Ten years of silence, and somebody who\'s been paid for it.',
              'Tom watches you do it like a man watching his own grave being dug. Callum watches the clock.',
            ],
            next: 'final_chat',
          },
        ],
      },

      // ------------------------------------------------------------------ 1:15 AM
      final_chat: {
        title: '1:15 AM — Lake House 🏡',
        chat: 'Lake House 🏡',
        art: '🚫',
        mood: 'storm',
        weather: 'rain',
        scene: 'kitchen',
        fx: 'heartbeat',
        text: [
          'At 1:15 exactly, every phone in the kitchen buzzes.',
          m('Priya', 'It\'s 1:15. If you\'re reading this and I haven\'t walked back in, then something has gone wrong that was never part of the pl', '1:15 AM'),
          st('🚫 This message was deleted'),
          'Eleven seconds. It existed for eleven seconds. Somebody holding Priya\'s phone saw it go out and deleted it as fast as their thumbs would move.',
          { if: 'watched', text: 'The downstairs loo flushes. Callum comes back in, drying his hands on his jeans, and asks what he missed.', else: 'You look up. Tom is staring at his screen with his mouth open. Jess is crying without a sound. Callum is leaning on the counter with both hands in his hoodie pocket, and he hasn\'t looked at his phone at all.' },
          'Outside, the tide is coming in. The boathouse floods at high tide. High tide is at 3:40.',
        ],
        choices: [
          {
            text: 'Ask everyone to put their phones on the table',
            hint: 'Every phone. Right now.',
            art: '📱',
            outcome: [
              'One by one they do it. Jess\'s, cracked. Tom\'s, both of them.Callum\'s, slapped down last, with a big grin.',
              say('Callum', 'Want my PIN too? Go on, search me.'),
              'His hoodie pocket still hangs heavy on one side. He keeps his hand on it, casual, like a man resting it there.',
            ],
            next: 'board',
          },
          {
            text: 'Say the word "boathouse" out loud',
            hint: 'And watch their faces.',
            art: '⚓',
            outcome: [
              'You say it quietly, almost to yourself. *The boathouse.*',
              'Jess looks blank. Tom looks confused, then terrified. And Callum laughs, a little too quickly.',
              say('Callum', 'In this? You\'d drown on the steps. Nobody\'s going down there tonight, mate.'),
              'He says *tonight* like it\'s a promise.',
            ],
            next: 'board',
          },
        ],
      },

      // ------------------------------------------------------------------ 1:20 AM — THE BOARD
      board: {
        title: '1:20 AM — Everyone in the Kitchen',
        art: '🧩',
        mood: 'candle',
        weather: 'rain',
        scene: 'kitchen',
        text: [
          'Three faces turn towards you. The storm leans on the windows. Somewhere down the cliff, the sea is climbing the boathouse slipway an inch at a time.',
          'This is the moment. Say it wrong, and the wrong person goes into the pantry with a chair under the handle while the right one smiles and makes tea. Say it right, and Priya might still be breathing at dawn.',
          'You know what you know. You only know what you picked up. Put it together.',
        ],
        deduce: {
          title: '🧩 Where is Priya?',
          questions: [
            {
              id: 'who',
              ask: 'Who has Priya, and her phone?',
              options: [
                { id: 'tom', text: 'Tom Harker, the golden boy', icon: '🥃' },
                { id: 'callum', text: 'Callum Reid, the joker', icon: '🧥' },
                { id: 'jess', text: 'Jess Okafor, the nurse', icon: '👩‍⚕️' },
                { id: 'nobody', text: 'Nobody. Priya is pranking us', icon: '🎭' },
              ],
            },
            {
              id: 'what',
              ask: 'What really happened tonight?',
              options: [
                { id: 'attack', text: 'She was attacked in the house', icon: '🔪' },
                { id: 'cliff', text: 'She walked out to the point and fell', icon: '🌊' },
                { id: 'staged', text: 'She staged her vanishing, and someone made it real', icon: '🎬', if: (s) => s.clue('quarter') || s.clue('jesstext') },
              ],
            },
            {
              id: 'why',
              ask: 'Why?',
              options: [
                { id: 'owen', text: 'Owen. Tom was driving that night', icon: '📼', clue: 'voicemail' },
                { id: 'alibi', text: 'Callum lied for Tom, and she could prove it', icon: '📄', clue: 'alibi' },
                { id: 'money', text: 'Callum has been billing Tom for ten years of silence', icon: '💷', clue: 'transfers' },
                { id: 'unknown', text: 'I can\'t prove why. I just know', icon: '❔' },
              ],
            },
          ],
          confirm: 'Say it out loud',
          outcome: (s) => {
            const who = s.get('who');
            if (who === 'nobody') {
              return [
                'You put your phone down and rub your eyes.',
                'You: *It\'s a prank. It\'s a very Priya prank. She\'s somewhere warm, laughing, and we\'re giving her exactly what she wants.*',
                say('Callum', 'Thank you! Finally. Someone sane.'),
                say('Jess', 'You don\'t believe that. Look at me. You don\'t believe that.'),
              ];
            }
            if (who === 'jess') {
              return [
                'You turn to Jess. Slowly, like a TV detective. Everyone turns with you.',
                'You: *You knew. You knew all along. You\'ve been checking the time all night. You\'re in on it, Jess.*',
                'Jess stands up. The chair goes over behind her.',
              ];
            }
            if (who === 'tom') {
              return [
                'You turn to Tom, and he knows before you say a word. You watch it land in his face.',
                'You: *It\'s you, Tom. It was always going to be you.*',
                say('Tom', 'No. No, no, no, I swear to you...'),
              ];
            }
            return [
              'You turn to Callum. He\'s mid-sip. He puts the mug down very carefully.',
              'You: *Callum. Give me her phone.*',
              say('Callum', 'What? Mate. Come on. It\'s been a long night.'),
              'His hand is still in his hoodie pocket.',
            ];
          },
          next: (s) => {
            const who = s.get('who');
            if (who === 'nobody') return 'end_dnd';
            if (who === 'jess') return 'end_jess';
            if (who === 'tom') return 'end_tom';
            const why = s.get('why');
            if (s.get('what') === 'staged' && (why === 'money' || why === 'alibi')) {
              if (why === 'money' && s.has('trap') && s.clues('lowercase', 'key')) return 'end_secret';
              return 'end_true';
            }
            return 'end_hunch';
          },
        },
      },

      // ------------------------------------------------------------------ ENDINGS
      end_onebar: {
        title: '12:31 AM — The Balcony',
        art: '📶',
        mood: 'blood',
        weather: 'rain',
        scene: 'void',
        fx: 'redflash',
        ending: { id: 'onebar', title: 'Two Bars', type: 'death' },
        text: [
          'Old bolts. Salt air. Fifty winters. The railing doesn\'t snap so much as sigh, and lean, and keep leaning.',
          'You fall with your phone in your hand, still connected, still ringing. Somewhere far away, a calm voice says *Emergency, which service?*',
          'At 12:45 AM, a scheduled message from Priya lands in the group chat, exactly on the quarter hour: *How long does it take to fall into the water? Ask Tom.*',
          'Nobody downstairs knows yet that it has become about you too.',
          'In the morning, the coastguard find two of you.',
        ],
      },

      end_dnd: {
        title: 'Saturday, 7:40 AM — Do Not Disturb',
        art: '🌫️',
        mood: 'fog',
        weather: 'rain',
        scene: 'sea',
        ending: { id: 'dnd', title: 'Do Not Disturb', type: 'death' },
        text: [
          'You all go to bed. Callum says goodnight to everyone individually. Jess sits up in the kitchen until three with her coat on, and then she, too, gives up.',
          'You set your phone to *Do Not Disturb* so the chat can\'t wake you.',
          'At 2:30 AM, a message posts to the group: *found her way back to the car park. all good. sleep well x*. You never see it. Nobody does until the morning, which is the point.',
          { if: 'police', text: 'At first light the coastguard helicopter does come, because of a garbled call made from a balcony. It finds the boathouse half full of seawater and a padlock on the door. It is about four hours late.', else: 'At first light, the storm blows itself out. Callum is up early. He goes for a walk along the beach, alone, and comes back an hour later to say he has found something terrible at the bottom of the cliff steps.' },
          'The inquest says Priya Nair, distressed after a toast to a dead friend, walked out in a storm and fell. Her last messages are read out in court. *dont wait up x.*',
          'Tom sends flowers. Callum gives a statement. He\'s very good at statements.',
          { if: (s) => s.clue('lowercase'), text: 'You read the messages again at the funeral. No capitals. No full stops. A kiss she never once used. You noticed. You noticed and you went to bed.' },
        ],
      },

      end_jess: {
        title: '1:24 AM — The Kitchen',
        art: '🤦',
        mood: 'candle',
        weather: 'rain',
        scene: 'kitchen',
        ending: { id: 'jess', title: 'Accomplice, Not Accused', type: 'neutral' },
        text: [
          say('Jess', 'I\'m her *accomplice*, you absolute walnut. I\'m the safety net! I\'m the one who was supposed to raise the alarm! Which I am now doing! LOUDLY!'),
          'She tells the whole plan in one breath: the toast, the scheduled messages, the boathouse, the 1 AM check-in that never came. Tom puts his face in his hands. Somewhere in the middle of it, you realise you\'ve got the right story and the wrong person, and that you just accused a nurse of kidnapping in front of a man who has been paying for his silence for a decade.',
          'In the shouting, nobody notices Callum slip out of the back door.',
          'Which is how, at 1:31 AM, the kitchen door bangs open and Priya Nair staggers in, soaked to the skin, blood in her hair, wrapped in a sleeping bag, holding a rusty boat hook she used to lever the boathouse door off its hinges.',
          say('Priya', 'Somebody. Somebody please tell me you worked it out.'),
          'Everyone looks at you. You look at Jess.',
          say('Jess', 'They accused me.'),
          say('Priya', 'Of course they did.'),
          'Callum is found at dawn, trying to wade across the washed-out ford with Priya\'s phone in a sandwich bag. Priya lives. Tom is arrested in the spring. And at every reunion for the rest of your life, someone raises a glass *to the walnut*.',
        ],
      },

      end_tom: {
        title: '1:30 AM — The Pantry Door',
        art: '🚪',
        mood: 'night',
        weather: 'rain',
        scene: 'kitchen',
        ending: { id: 'tom', title: 'The Wrong Door', type: 'bad' },
        text: [
          { if: (s) => s.get('why') === 'owen', text: 'You say *Saltmarsh Quay*, and something in Tom gives way. He confesses it all on the kitchen floor: the quay, the black water, Owen\'s hand on the window, how he swam and swam and never looked back. Jess records it on her phone. It\'s the confession Priya wanted. She isn\'t there to hear it.', else: 'Tom shouts. Tom swears. Tom cries. He doesn\'t confess to anything, which only makes it look worse.' },
          'You and Callum lock him in the pantry with a chair wedged under the handle. Callum is a huge help. Callum is a rock.',
          say('Callum', 'You stay with Jess. I\'ll check the point again. Someone has to.'),
          'He goes out into the storm with a torch. He\'s gone a long time.',
          'At 4:10 AM he comes back carrying Priya in his arms, soaked, unconscious, barely breathing. He found her at the bottom of the boathouse steps, he says. She must have fallen in the dark. He\'s shaking. He\'s a hero.',
          'Priya lives. She has a fractured skull and no memory at all of the night. Tom is charged over Owen, and in the papers, somehow, over Priya too.',
          'Callum visits her in hospital every week. He brings grapes. He sits by the bed and asks her, very gently, very often, whether anything has come back yet.',
          { if: (s) => s.clue('coat'), text: 'His yellow jacket hangs on the back of her hospital door. Dry, this time. You keep looking at it.' },
        ],
      },

      end_hunch: {
        title: '1:26 AM — The Cliff Steps',
        art: '🔦',
        mood: 'storm',
        weather: 'rain',
        scene: 'lighthouse',
        ending: { id: 'hunch', title: 'Right Man, Wrong Story', type: 'good' },
        text: [
          say('Callum', 'That\'s mad. That\'s actually mad. Based on what? A feeling?'),
          'You don\'t have the rest. You can\'t say why, or prove how, and he knows it. He laughs. Then he says he needs some air, and walks out of the back door, fast.',
          'You follow him. Of course you do. Down the cliff steps in the screaming dark, two hundred and twelve of them, slick as ice, his torch bobbing below you.',
          { if: (s) => s.clue('key'), text: 'He\'s going to the boathouse. You knew he would. The key isn\'t on its hook because it\'s in his hand.', else: 'He\'s going to the boathouse. You didn\'t know there was anything down there until this second.' },
          'You hit him at the bottom like a rugby tackle, the both of you rolling on the wet slipway with the sea grabbing at your legs. Tom arrives a second later and sits on him. Jess gets the padlock off with a rock.',
          'Priya is inside, tied, freezing, bleeding from the head, furious. Alive.',
          'Callum is charged with assault and false imprisonment. But you guessed the right man and the wrong story, so Priya\'s plan dies with that night. Without proof of the alibi, without the money trail, Tom\'s lawyer calls Saltmarsh *a tragic accident, long settled*, and it stays that way.',
          say('Priya', 'You saved my life. Tom saved his career. I\'m not sure which of those I\'m angrier about.'),
        ],
      },

      end_true: {
        title: '1:40 AM — The Boathouse',
        art: '🛶',
        mood: 'storm',
        weather: 'rain',
        scene: 'lighthouse',
        ending: { id: 'true', title: 'Last Seen: Just Now', type: 'true' },
        text: [
          (s) => (s.get('why') === 'money'
            ? 'You say the number out loud. *One thousand five hundred pounds. Every month. Reference: consultancy.* Tom makes a sound like a punctured tyre. Jess turns to Callum very slowly.'
            : 'You say the line from the statement out loud. *Tom was with me at the flat all night. We never left.* And you watch Callum realise that Priya kept a copy.'),
          'You lay it out: the toast, the scheduled messages on the quarter hour, the safety net at one o\'clock, and then the other messages. The lowercase ones. The ones somebody else typed to make it look like an accident.',
          say('Callum', 'You can\'t... none of that... she was going to ruin everything! Ten years! I *kept* him safe!'),
          'Tom hits him. It\'s a terrible punch, all elbow. Callum goes down, and Priya\'s phone and a padlock key skitter out of his hoodie pocket across the tiles.',
          'Two hundred and twelve steps. You don\'t remember any of them. The sea is at the boathouse door when you get it open. Priya is inside on the sleeping bag, hands taped, blood dried black in her hair, eyes open.',
          say('Priya', 'Did it work?'),
          'You look back up the cliff. In the kitchen window, a tiny lit square, Tom is sitting on the floor next to Callum with his head in his hands, telling Jess everything.',
          'You: *Yeah. It worked.*',
          { if: 'police', text: 'The coastguard arrive at first light because of the call you made from the balcony. They find two men waiting for them at the kitchen table, and one woman with a blanket round her shoulders, typing.', else: 'At first light, the storm blows out to sea. Priya sits on the kitchen counter wrapped in a blanket, drinking tea, typing.' },
          'Her last message in the group chat that weekend has capital letters, full stops, and no kiss: *I\'m back.*',
        ],
      },

      end_secret: {
        title: '1:25 AM — Typing...',
        art: '💬',
        mood: 'dawn',
        weather: 'rain',
        scene: 'kitchen',
        fx: 'flash',
        ending: { id: 'secret', title: 'Typing...', type: 'secret' },
        text: [
          'You don\'t accuse him. Not yet. Instead, you pick up your phone and type into the group chat, slowly, so everyone can watch you do it.',
          m('You', 'Callum. What was the haunted toaster called.', '1:25 AM'),
          'Callum\'s hoodie pocket buzzes. Loud, on the scrubbed pine silence. Once. Twice. Everyone in the kitchen looks at it.',
          'You lay it all out, without raising your voice. Messages on the quarter hour, written weeks ago by a woman who plans everything. Messages at 12:22 and 12:27 that were not, typed by someone who doesn\'t use capitals and doesn\'t know about Gordon. A boathouse key not on its hook. And £1,500 a month from T HARKER, reference *consultancy*, for ten years.',
          'Callum runs for the back door. Tom gets there first. They go down together, and Priya\'s phone and a little brass key spin out across the tiles and stop, neatly, at your feet.',
          'Priya is alive in the boathouse with the sea at the door. You carry her up two hundred and twelve steps with Jess, and she makes you stop at the top so she can see the house with all its lights on.',
          'At 3:40 AM, high tide, the five of you who are left sit around the kitchen table: Jess, Priya in a blanket, you, Tom, and the empty chair where Callum isn\'t, because he\'s locked in the pantry. Priya puts her phone in the middle of the table, opens the group chat, and slides it across to Tom.',
          m('Priya', 'I\'m back. Tom, it\'s your turn to type.', '3:40 AM'),
          st('Tom is typing...'),
          'It takes him forty minutes. Nobody leaves. Nobody speaks. When he presses send, it is the longest message the Lake House chat has ever seen, and it begins: *Owen wasn\'t driving.*',
          'Ten years later, someone finally tells the truth in the group chat. Priya reads it twice, then renames the chat. It isn\'t called Lake House any more. It\'s called *Owen*.',
        ],
      },
    },
  });
})();
