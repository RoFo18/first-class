// Sections, requirements and what to learn for each. Core content: works anywhere in the country.
// Location-specific content lives in site/regions/. Voice: a down-to-earth junior high teacher.
// A card is { h: heading, p: [lines], img? }. "before" holds knowledge the requirement depends on.
// Order matches docs/requirements.md; tests/order.test.mjs checks it.

export const SECTIONS = [
  { name: "Camping and outdoor ethics", items: ["impacts"] },
  { name: "Cooking", items: ["garbage"] },
  { name: "Tools", items: ["lashwhen", "hitches", "lashings"] },
  { name: "Navigation", items: ["orienteering", "gps"] },
  { name: "Nature", items: ["plants", "forecast", "signs", "extreme"] },
  { name: "Aquatics", items: ["afloat", "boatparts", "position", "linerescue"] },
  { name: "First aid and emergencies", items: ["bandages", "transport", "heart", "utilities", "plan", "water"] },
];

export const REQS = {
  impacts: {
    name: "Camping impacts",
    learn: [
      { h: "Impacts on the land", p: [
        "Plants trampled flat. Soil packed hard or washed away.",
        "Fire scars and damaged trees.",
        "Trash, and soap or waste in the water.",
        "Animals that learn campers mean free food, then raid packs.",
      ] },
      { h: "Impacts on other people", p: [
        "Noise after dark.",
        "Litter, a trashed campsite, a fire ring full of junk.",
        "Crowding the only good site, or the trail.",
        "Wildlife scared off, or turned into pests.",
      ] },
      { h: "The Outdoor Code, in plain words", p: [
        "Be clean in your outdoor manners.",
        "Be careful with fire.",
        "Be considerate in the outdoors.",
        "Be conservation-minded.",
      ] },
      { h: "Why the Code and Leave No Trace matter", p: [
        "One footprint is nothing. Thousands of campers a year is a lot of footprints.",
        "They keep the land, water and wildlife healthy.",
        "They keep the place good for the next group.",
      ] },
    ],
  },

  garbage: {
    name: "Camp trash and dishwater",
    learn: [
      { h: "Trash", p: [
        "Pack it in, pack it out. All of it, food scraps too.",
        "Don't burn it. Don't bury it. Animals dig, and plastic doesn't burn clean.",
        "Cans and plastic containers: rinse, crush, pack out. Recycle where you can.",
      ] },
      { h: "Dishwater", p: [
        "Strain out the food bits. They go in the trash.",
        "Scatter the water well away from camp, trails, and any lake or stream.",
      ] },
      { h: "Grease", p: [
        "Let it cool and harden, then scrape it into the trash and pack it out.",
        "Never pour it on the ground or into water.",
      ] },
      { h: "When you leave camp or go to bed", p: [
        "Trash smells like food to an animal. Store it the way the site's rules say: a bear box, a bear canister, or hung where hanging is allowed.",
        "A car only where the rules allow it.",
      ] },
    ],
  },

  lashwhen: {
    name: "When to use lashings",
    learn: [
      { h: "Lash when", p: [
        "You're building something useful: a table, a rack, a tower, a bridge.",
        "The site allows it.",
        "You have poles you brought, or poles the site provides.",
      ] },
      { h: "Don't lash when", p: [
        "Rules or Leave No Trace say no structures here.",
        "It means cutting live trees or branches.",
        "It means lashing to a live tree. Tight rope rubs off bark and hurts the tree.",
        "You can't take it down when you leave.",
      ] },
    ],
  },

  hitches: {
    name: "Timber hitch and clove hitch",
    learn: [
      { h: "Timber hitch", img: { src: "img/timber.svg" }, p: [
        "Use it to drag or lift a log, and to start a diagonal lashing.",
        "Spot it: a loop around the log, with the end twisted back around itself several times.",
        "Why it's right: it grips harder the more you pull, then falls apart easily when you stop.",
      ] },
      { h: "Clove hitch", img: { src: "img/clove.svg" }, p: [
        "Use it to tie a rope to a pole or post, and to start and finish square and shear lashings.",
        "Spot it: two wraps around the pole with an X across the front.",
        "Why it's right: quick to tie, easy to adjust, fits any pole.",
      ] },
    ],
  },

  lashings: {
    name: "Square, shear and diagonal lashings",
    learn: [
      { h: "Wraps and fraps", p: [
        "Wraps go around the poles.",
        "Fraps go between the poles, around the wraps, and pull them tight.",
      ] },
      { h: "Square lashing", img: { src: "img/square.svg" }, p: [
        "For poles that cross at a right angle. Think ladder rungs or a table frame.",
        "Starts and ends with a clove hitch.",
      ] },
      { h: "Diagonal lashing", img: { src: "img/diagonal.svg" }, p: [
        "For poles that cross at an angle, or want to spring apart. Think the X brace that keeps a frame from wobbling.",
        "Starts with a timber hitch around both poles, to pull them together.",
      ] },
      { h: "Shear lashing", img: { src: "img/shear.svg" }, p: [
        "For poles side by side that you spread into an A-frame or shear legs.",
        "Starts and ends with a clove hitch.",
      ] },
    ],
  },

  orienteering: {
    name: "Orienteering and measuring",
    before: [
      { h: "From Second Class", p: [
        "Red in the shed: turn until the red needle sits inside the orienting arrow.",
        "A bearing is a direction in degrees, read off the compass dial.",
      ] },
    ],
    learn: [
      { h: "How a course works", p: [
        "You go from control to control. A control is a marked point on the map and on the ground.",
        "At each one you get a bearing and a distance to the next.",
      ] },
      { h: "Follow a bearing", p: [
        "Turn the dial to the bearing.",
        "Hold the compass flat and turn your body until red is in the shed.",
        "Pick a landmark straight ahead along the travel arrow.",
        "Walk to it. Repeat until you get there.",
      ] },
      { h: "Measure distance with your feet", p: [
        "A pace is two steps: count each time the same foot lands.",
        "Learn your pace count before the course by walking a measured distance and counting.",
      ] },
      { h: "Measure height: the stick method", img: { src: "img/height.svg" }, p: [
        "Hold a stick straight up at arm's length. Back up until it covers the tree, bottom to top.",
        "Turn the stick sideways, keeping its bottom lined up with the tree's base.",
        "Your buddy walks out until standing where the stick's tip lands.",
        "Measure from the tree to your buddy. That's the height.",
      ] },
      { h: "Measure width: the compass method", img: { src: "img/width.svg" }, p: [
        "Stand on one side, straight across from a landmark on the far side.",
        "Take a bearing to it.",
        "Walk at a right angle to that bearing until the bearing to the landmark has changed by 45 degrees.",
        "How far you walked is the width.",
      ] },
    ],
  },

  gps: {
    name: "Using GPS",
    learn: [
      { h: "Find where you are", p: [
        "Get outside with a clear view of the sky and give it a minute to lock on to satellites.",
        "Your spot shows as a dot on the map, or as coordinates: latitude and longitude.",
      ] },
      { h: "Set a destination", p: [
        "Save it as a waypoint: a saved spot you can navigate to.",
        "Drop a pin on the map, or type in its coordinates.",
      ] },
      { h: "Follow the route", p: [
        "Choose Go To or Navigate. It shows the direction and the distance left.",
        "Follow the arrow or line, and check it often. It only helps if you look at it.",
      ] },
      { h: "Before you trust it", p: [
        "Phone app? Download offline maps before you go. There's no signal out there.",
        "Carry a charged battery, plus a map and compass in case it dies.",
      ] },
    ],
  },

  plants: {
    name: "Native plants",
    learn: [
      { h: "What native means", p: [
        "It grew here on its own before people started bringing plants in.",
        "Lots of what you see in parks and yards was planted from somewhere else. That doesn't count.",
      ] },
      { h: "Ways to show your ten", p: [
        "Point out the living plant.",
        "Fallen leaves or fallen fruit you find on the ground.",
        "A collection you made.",
        "Photos you took yourself.",
      ] },
      { h: "Leave it growing", p: [
        "Leave What You Find. A photo is evidence and costs the plant nothing.",
      ] },
    ],
  },

  forecast: {
    name: "Weather forecasts",
    learn: [
      { h: "Two ways to get one", p: [
        "The National Weather Service forecast for that exact area, online or on a NOAA Weather Radio.",
        "A weather app, or a TV or radio forecast.",
      ] },
      { h: "Why it matters", p: [
        "It tells you what gear and clothes to bring.",
        "It tells you when to go, and which way.",
        "It tells you when to change the plan or cancel. Weather doesn't care about your plans.",
      ] },
    ],
  },

  signs: {
    name: "Signs of dangerous weather",
    learn: [
      { h: "Clouds building tall and dark", p: [
        "Danger: a thunderstorm is coming. Lightning, hail, strong wind, heavy rain.",
        "Do: get off high ground and out of the water. Head for a building or a hard-topped car.",
      ] },
      { h: "You hear thunder or see lightning", p: [
        "Danger: lightning can reach you now.",
        "Do: get to a building or hard-topped car now. Nowhere outside is safe.",
        "Picnic shelters, pavilions and tents don't count. Only a closed building or a hard-topped car.",
        "No shelter? Get off peaks and ridges, away from lone trees and water, and spread the group out.",
      ] },
      { h: "A creek rises or turns muddy", p: [
        "Danger: a flash flood coming from rain upstream. It can hit with blue sky overhead.",
        "Do: climb to high ground away from the channel. Never cross moving water.",
      ] },
    ],
  },

  extreme: {
    name: "Extreme weather where you live",
    learn: [
      { h: "Know the risk ahead of time", p: [
        "Check the forecast and any alerts.",
        "Think about the season. Some months bring their own danger.",
        "Ask the rangers or whoever runs the place.",
      ] },
      { h: "Watch or warning", p: [
        "Watch: conditions could turn dangerous. Stay alert.",
        "Warning: it's happening or about to. Act now.",
      ] },
      { h: "Have a plan B", p: [
        "Change the day, the time or the place.",
        "Pick a shorter route.",
        "Know a bail-out route: a quicker way out if things turn.",
      ] },
      { h: "Prepare and respond", p: [
        "Bring gear and water for the worst the forecast shows.",
        "Know where you'll take shelter.",
        "When a warning comes, follow the plan right away.",
      ] },
    ],
  },

  afloat: {
    name: "Safety Afloat",
    learn: [
      { h: "The precautions", p: [
        "Supervision: a trained adult in charge.",
        "Health: everyone has a health form on file.",
        "Swimming ability: nonswimmers only ride in a two-person or bigger boat on calm water, with an adult swimmer skilled in that boat as their buddy.",
        "Life jackets: everyone wears a Coast Guard-approved one, fitted and buckled, the whole time.",
        "Buddy system: every person has a buddy, and every boat a buddy boat.",
        "Skills: you can handle the boat before the trip.",
        "Plan: a float plan left with someone, the weather checked, and off the water when it turns.",
        "Equipment: boats and gear in good shape and the right size.",
        "Discipline: know the rules and follow them.",
      ] },
    ],
  },

  boatparts: {
    name: "Canoe and paddle parts",
    learn: [
      { h: "Canoe", img: { src: "img/canoe.svg" }, p: [
        "Bow: the front. Stern: the back.",
        "Hull: the body of the boat. Keel: the ridge along the bottom center.",
        "Gunwales: the top edges along each side.",
        "Thwarts: the bars across from side to side. The yoke is the middle one, shaped for your shoulders when you carry it.",
        "Seats: where paddlers sit or lean while kneeling.",
      ] },
      { h: "Paddle", img: { src: "img/paddle.svg" }, p: [
        "Grip: the top, where one hand goes.",
        "Shaft: the long handle.",
        "Throat: where the shaft meets the blade.",
        "Blade: the wide part that pushes water. Tip: its bottom edge.",
      ] },
    ],
  },

  position: {
    name: "Sitting in a boat",
    learn: [
      { h: "Canoe", p: [
        "Low and centered. Kneel, or sit on the seat.",
        "Never stand up.",
        "To move, stay low, hold both gunwales, and step along the center line. One person at a time.",
      ] },
      { h: "Kayak", p: [
        "Sit up straight, back against the seat, feet on the foot braces.",
      ] },
      { h: "Bigger boats, like a rowboat", p: [
        "Stay seated while it's moving, with the weight balanced side to side.",
      ] },
      { h: "Why it matters", p: [
        "Weight low and centered keeps the boat stable. High or off to one side, and over you go.",
      ] },
    ],
  },

  linerescue: {
    name: "Line rescue",
    learn: [
      { h: "What it is", p: [
        "A swimming rescue where the rescuer stays tied to shore.",
        "The rescuer swims out with the line. The tender stays on shore and pulls everyone in.",
      ] },
      { h: "The rescuer", img: { src: "img/linerescue.svg" }, p: [
        "Wears a bowline loop over one shoulder and under the other arm, snug.",
        "Swims to the victim.",
        "Swims past and brings the line to their side, or hands them a float. Grabs them only if they can't hold on.",
        "Signals the tender to pull.",
      ] },
      { h: "The tender", p: [
        "Feeds the line out from a loose coil so it doesn't tangle.",
        "Stands braced, body low, leaning back.",
        "Pulls hand over hand, steady and fast.",
      ] },
    ],
  },

  bandages: {
    name: "Bandages",
    learn: [
      { h: "Dressing first, then bandage", p: [
        "On an open wound, a clean dressing goes right on it. The bandage holds the dressing in place.",
        "Snug, not tight. Then check the fingers or toes past it.",
        "Pale, cold, numb or tingly? Loosen it.",
      ] },
      { h: "Sprained ankle", img: { src: "img/ankle.svg" }, p: [
        "Figure-eight wrap: around the foot, across the top, around the ankle, and back.",
      ] },
      { h: "Head", img: { src: "img/head.svg" }, p: [
        "Dressing on the wound, then a cravat or roller bandage around the head to hold it.",
        "Tie the knot away from the wound.",
      ] },
      { h: "Upper arm", p: [
        "Dressing on the wound, then a bandage wrapped around the arm over it.",
      ] },
      { h: "Collarbone", img: { src: "img/sling.svg" }, p: [
        "Arm sling to hold the forearm across the chest.",
        "Then a binder, a second wide bandage around the body, to hold that arm still against the chest.",
      ] },
    ],
  },

  transport: {
    name: "Moving an injured person",
    learn: [
      { h: "Smoke-filled room", img: { src: "img/drag.svg" }, p: [
        "In a real fire: get out, call 911, and tell firefighters where the person is. Never go back in.",
        "Move someone yourself only if you're already next to them and can get both of you out.",
        "Smoke rises. The cleaner air is down low, so stay low.",
        "Alone: clothes drag. Grab their clothes at the shoulders, cradle the head on your arms, pull them headfirst. A blanket under them works too.",
        "With a partner: drag together, one at each shoulder, both staying low.",
      ] },
      { h: "Sprained ankle", p: [
        "Alone: walking assist. Their arm over your shoulders, your arm around their waist. They hop on the good foot.",
        "With a partner: two-person seat carry. Link arms under their thighs and behind their back. They hold your shoulders.",
      ] },
    ],
  },

  heart: {
    name: "Heart attack and CPR",
    learn: [
      { h: "Five heart attack signals", p: [
        "Chest discomfort: pressure, squeezing, fullness or pain in the center of the chest.",
        "Discomfort in one or both arms, the back, neck, jaw or stomach.",
        "Shortness of breath.",
        "A cold sweat.",
        "Nausea or lightheadedness.",
      ] },
      { h: "If you see them", p: [
        "Call 911 right away. Don't wait to see if it passes.",
      ] },
      { h: "CPR steps", img: { src: "img/cpr.svg" }, p: [
        "Make sure the scene is safe.",
        "Tap and shout, and look for breathing.",
        "No response, and not breathing or only gasping? Call 911, phone on speaker, and send someone for an AED.",
        "Push hard and fast in the center of the chest: at least 2 inches deep, 100 to 120 a minute. Let the chest come all the way back up.",
        "Trained: 30 pushes, then 2 breaths. Not trained: hands-only, nonstop.",
        "AED shows up? Turn it on and do what it says.",
        "Keep going until help takes over or the person starts breathing.",
      ] },
      { h: "After a drowning", p: [
        "Trained rescuers give rescue breaths along with compressions. Not trained? Hands-only beats doing nothing.",
      ] },
    ],
  },

  utilities: {
    name: "Home utilities",
    learn: [
      { h: "What you've probably got", p: [
        "Electricity, natural gas or propane, and water.",
        "Know where the shutoffs are: the electrical panel, the main water valve, the gas meter.",
      ] },
      { h: "Gas", p: [
        "Hazard: a leak can catch fire or explode. Smells like rotten eggs, or you hear hissing.",
        "Do: get everyone out. Don't flip switches or light anything. Call 911 from outside.",
        "Carbon monoxide alarm going off? Everyone outside, then call 911.",
      ] },
      { h: "Electricity", p: [
        "Hazards: shock, electrical fires, downed power lines.",
        "Electrical fire: no water on it. Get out and call 911.",
        "Someone being shocked: don't touch them. Cut the power first, at the switch or the breaker.",
        "Downed line: stay far away, assume it's live, call 911.",
      ] },
      { h: "Water", p: [
        "Hazard: a burst pipe floods the house, and water plus electricity is bad news.",
        "Do: shut off the main water valve, and stay out of water near outlets or appliances.",
      ] },
    ],
  },

  plan: {
    name: "Home emergency plan",
    learn: [
      { h: "Fire", p: [
        "Working smoke alarms.",
        "Two ways out of every room.",
        "A meeting spot outside.",
        "Get out, stay out, call 911 from outside.",
      ] },
      { h: "Storm", p: [
        "Know your safe spot: an inside room on the lowest floor, away from windows.",
        "Leave when officials say to evacuate.",
        "Keep a kit: water, food, flashlight, radio, batteries, first aid kit, medicines.",
      ] },
      { h: "Power outage", p: [
        "Flashlights, not candles.",
        "Keep the fridge and freezer closed.",
        "Generators and camp stoves stay outdoors, far from doors, windows and vents. Indoors they make carbon monoxide.",
      ] },
      { h: "Water outage", p: [
        "Keep drinking water stored.",
        "Know where the main shutoff is.",
      ] },
      { h: "Make it real", p: [
        "Everyone in the house knows the plan, and you practice it.",
      ] },
    ],
  },

  water: {
    name: "Safe water in an emergency",
    learn: [
      { h: "Potable means safe to drink", p: [
        "First choice: water you stored, or bottled water.",
      ] },
      { h: "Hidden water in the house", p: [
        "The water heater tank. Turn off its power or gas first.",
        "Ice cubes made before the water went bad.",
        "Water still in the pipes. If officials say the town water may be dirty, shut off the main water valve first so it can't get in.",
        "Not the pool, the toilet bowl, or a waterbed.",
      ] },
      { h: "Not sure it's safe? Boil it", p: [
        "Let it settle, or strain it through a clean cloth.",
        "Bring it to a rolling boil for one minute. Let it cool.",
        "High in the mountains, boil it for three minutes.",
        "Boiling kills germs. It does not remove chemicals or fuel.",
      ] },
    ],
  },
};
