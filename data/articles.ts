import type { Article, Author } from "./types";

// Workshop notes, newest first. Copy is transcribed from docs/revamp/COPY.md section 4.
export const authors: Record<string, Author> = {
  maren: {
    name: "Maren Vell",
    role: "Founder and designer",
    avatar: "/images/authors/maren-vell.webp",
    bio: "Draws every piece and chooses the timber.",
  },
  dov: {
    name: "Dov Anselm",
    role: "Head of the workshop",
    avatar: "/images/authors/dov-anselm.webp",
    bio: "Cuts the joints and fits each piece.",
  },
  imogen: {
    name: "Imogen Rask",
    role: "Studio and care",
    avatar: "/images/authors/imogen-rask.webp",
    bio: "Answers your enquiry and plans the workshop calendar.",
  },
};

export const articles: Article[] = [
  {
    slug: "joints-you-can-see",
    title: "Joints you can see, and why we cut them",
    excerpt:
      "A through-tenon and a walnut wedge hold the Fallow Table together with no glue or screws.",
    category: "Making",
    author: authors.dov,
    image: "/images/journal/j-01-t.webp",
    date: "2026-11-18",
    readTime: "3 min read",
    body: [
      {
        type: "paragraph",
        content: [
          {
            text: "Most furniture hides how it holds together. Look under a cheap table and you find brackets, dowels and a great deal of glue. Look at ours and you find the joint on the outside.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "A joint you can see is a joint you can check, and one you can mend.",
          },
        ],
      },
      {
        type: "image",
        src: "/images/journal/j-01-i1.webp",
        alt: "Oak stretcher end through a trestle leg with a walnut wedge, seen from the side",
        width: 1536,
        height: 1024,
      },
      { type: "h2", content: [{ text: "What a through-tenon does" }] },
      {
        type: "paragraph",
        content: [
          {
            text: "A tenon is a tongue cut on the end of one piece of wood. It slides into a slot, the mortise, cut in another. In a through-tenon the tongue goes all the way across and comes out the far side, where you can see it and put a thumb on it.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "On the Fallow Table, one long stretcher runs the full length between the two trestle ends. It passes through a rectangular mortise in each and stands a centimetre proud on the outside. Then a walnut wedge, tapered like a doorstop, is driven across the tenon. As the wedge goes in it pulls the joint tight. When it stops, the table is locked.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "Nothing else is needed. There is no bracket, bolt or glue in that joint. If the oak shrinks a little in a dry winter, the wedge can be tapped a fraction further and the table is tight again.",
          },
        ],
      },
      { type: "h2", content: [{ text: "Why the wedge is dark" }] },
      {
        type: "paragraph",
        content: [
          {
            text: "The wedge is walnut, deep brown against the pale honey of the oak, so the joint is easy to see.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "Walnut is also the right timber for the job. It is hard and fine grained, and it holds its shape across the grain where a softer wood would crush. The same wedge appears in the Hollin Shelf, and the same walnut plugs mark the back rail of the Tansy Chair.",
          },
        ],
      },
      { type: "h2", content: [{ text: "Joints that come apart" }] },
      {
        type: "paragraph",
        content: [
          {
            text: "The nicest thing about a wedged joint is that it can be undone. Tap the wedge out and the stretcher slides free, the trestles stand alone, and the table travels in pieces. The Hollin Shelf works the same way. Its four shelves pass through the end boards, a wedge crosses each tenon, and nothing is glued.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "That matters the day you move house. A piece held by glue and screws is a piece you carry whole or break. A piece held by wedges goes into the van flat and comes out ready to be put back together.",
          },
        ],
      },
      {
        type: "image",
        src: "/images/journal/j-01-i2.webp",
        alt: "A Hollin Shelf end board laid flat on the bench with its tenon slots, a wedge in hand",
        width: 1024,
        height: 1536,
      },
      { type: "h2", content: [{ text: "What it costs us" }] },
      {
        type: "paragraph",
        content: [
          {
            text: "A visible joint asks more of the workshop:",
          },
        ],
      },
      {
        type: "list",
        items: [
          [
            {
              text: "Each tenon is marked, sawn, chopped, pared and test fitted, then taken apart and fitted again.",
            },
          ],
          [
            {
              text: "A hidden joint can be a millimetre loose and no one will know. A through-tenon that is a millimetre loose shows from across the room, and is cut again.",
            },
          ],
          [
            {
              text: "A tenon that passes through needs a longer board than one that stops short.",
            },
          ],
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "Run a hand along the end of the stretcher and you can feel how it was made.",
          },
        ],
      },
    ],
  },
  {
    slug: "how-to-look-after-oiled-wood",
    title: "How to look after oiled wood",
    excerpt:
      "Wipe with a damp cloth, oil once a year, and mend a mark in one spot.",
    category: "Care",
    author: authors.imogen,
    image: "/images/journal/j-02-t.webp",
    date: "2026-10-21",
    readTime: "3 min read",
    body: [
      {
        type: "paragraph",
        content: [
          {
            text: "The first thing people ask me after a piece arrives is whether they are allowed to use it. Yes. That is what it is for.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "Every Teasel piece is finished in hardwax oil. It does not sit on the wood as a skin that can crack or peel. It soaks in, and the wax stays near the surface. There is no sealed film to chip, and a mark can be mended in one spot instead of stripping the whole top.",
          },
        ],
      },
      {
        type: "image",
        src: "/images/journal/j-02-i1.webp",
        alt: "Folded cotton cloth and an open tin of hardwax oil beside an oak table edge",
        width: 1536,
        height: 1024,
      },
      { type: "h2", content: [{ text: "Week to week" }] },
      {
        type: "paragraph",
        content: [
          {
            text: "Wipe with a soft cloth wrung out in water, then dry the surface straight away. That is the whole routine. Do not use spray polish, which leaves a slick film that the oil cannot get through, and do not use a wet sponge, which leaves water on the wood.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "Use placemats and trivets under hot dishes, and coasters under glasses.",
          },
        ],
      },
      { type: "h2", content: [{ text: "Once a year: a fresh coat" }] },
      {
        type: "paragraph",
        content: [
          {
            text: "New pieces want a little more attention, so oil a new table twice in its first year, about six months apart. After that, once a year is plenty. The steps are the same every time:",
          },
        ],
      },
      {
        type: "list",
        ordered: true,
        items: [
          [{ text: "Clear the surface and wipe off dust with a dry cloth." }],
          [
            {
              text: "If there are light marks, rub them out with fine sandpaper, always along the grain, then wipe clean.",
            },
          ],
          [
            {
              text: "Apply a thin coat of oil with a lint free cloth, working with the grain.",
            },
          ],
          [
            {
              text: "Leave it for the time on the tin, then wipe off every bit of oil that has not soaked in. Oil left on the surface dries sticky.",
            },
          ],
          [{ text: "Leave it a day before you put anything heavy back." }],
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "One safety note. A cloth soaked in oil can warm up as it dries, and in the wrong place it can catch fire. Lay it flat outdoors to dry, or soak it in water before you bin it.",
          },
        ],
      },
      { type: "h2", content: [{ text: "When something goes wrong" }] },
      {
        type: "paragraph",
        content: [
          {
            text: "Water rings. A white ring means water got into the wax. Rub it gently with a cloth and a little fresh oil, along the grain, and it usually fades.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "Scratches. A light scratch disappears with a rub of fine sandpaper and a dab of oil. A deeper one can be sanded out of that spot only, because the oil can be blended in again.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "Dents. Lay a damp cloth over the dent and touch it with a warm iron for a few seconds at a time. The steam swells the compressed fibres and the dent lifts. Keep the iron moving.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "Spills. Wipe up wine, juice and anything with acid straight away. These are the ones that take oil with them.",
          },
        ],
      },
      {
        type: "image",
        src: "/images/journal/j-02-i2.webp",
        alt: "A light ring mark on oiled oak and a fine sandpaper block beside it",
        width: 1024,
        height: 1536,
      },
      { type: "h2", content: [{ text: "When to write to us" }] },
      {
        type: "paragraph",
        content: [
          {
            text: "If a joint feels loose, if a board has opened more than a hair, or if you are not sure what a mark is, send us a photograph. Wood moves with the seasons, and a heated room in January is hard on a table. Most of what looks like a problem is the timber settling.",
          },
        ],
      },
    ],
  },
  {
    slug: "a-hallway-that-says-you-are-home",
    title: "A hallway that says you are home",
    excerpt:
      "How to set a narrow hall with a bench, a peg rail and a console.",
    category: "Living",
    author: authors.maren,
    image: "/images/journal/j-03-t.webp",
    date: "2026-09-09",
    readTime: "3 min read",
    body: [
      {
        type: "paragraph",
        content: [
          {
            text: "The hall is the first room anyone sees and the last you pass through. It is usually the smallest room, and everything lands in it.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "The Furrow Bench, the Linnet Rail and the Verge Console are made to work together in a small hall. Here is how I would set one.",
          },
        ],
      },
      {
        type: "image",
        src: "/images/journal/j-03-i1.webp",
        alt: "Low white oak bench under a plaster wall, a wool coat hanging from an ash peg rail above it",
        width: 1536,
        height: 1024,
      },
      { type: "h2", content: [{ text: "Start with where the bag goes" }] },
      {
        type: "paragraph",
        content: [
          {
            text: "Watch what happens in your hall for one week. Where does the bag drop? Where do the shoes go? The answer is your starting point, because a hall that fights your habits will lose.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "Most of us put the bag down, take off a coat and shoes, and leave the keys somewhere. So the hall needs four places, each within arm's reach of the door.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "Try it with a bag of shopping. Walk in, put it down, and notice what your hands do next. If the answer is leaning it against the wall, the hall needs a bench at that spot, whatever else is in it.",
          },
        ],
      },
      { type: "h2", content: [{ text: "Give every hand a place" }] },
      {
        type: "paragraph",
        content: [
          {
            text: "A bench takes the weight off your feet while you take off your boots. The Furrow Bench is 130 cm long and 46 cm high, long enough for two people to sit and low enough to tuck beneath a window. Put the bag on it.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "A rail takes the coat. Fix the Linnet Rail at shoulder height, or lower if children live with you. The five pegs tilt upward by ten degrees, so a scarf stays where you hang it. Each peg holds up to 5 kg, enough for a heavy coat or a bag.",
          },
        ],
      },
      { type: "h2", content: [{ text: "Keep one surface clear" }] },
      {
        type: "paragraph",
        content: [
          {
            text: "The console is the one flat surface in the hall, so keep it clear. The Verge Console is 32 cm deep, which leaves room for only a few things. Put out:",
          },
        ],
      },
      {
        type: "list",
        items: [
          [{ text: "A bowl for keys." }],
          [{ text: "One lamp, so you can find the keys." }],
          [
            {
              text: "Nothing else on show. Post and papers go in the drawer, which is wide enough for envelopes lying flat.",
            },
          ],
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "When the top is clear, the whole hall looks bigger, and you can see at a glance whether anything has been forgotten.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "Halls rarely have a window, so a single lamp does a lot of work. Put it on the console, not the ceiling, and use a warm bulb. Light at the height of your hand makes the keys easy to find. Switch it on before you leave in the morning and it will be the first thing you see when you come home.",
          },
        ],
      },
      {
        type: "image",
        src: "/images/journal/j-03-i2.webp",
        alt: "Verge Console top: lamp, bowl and keys, close",
        width: 1024,
        height: 1536,
      },
      { type: "h2", content: [{ text: "What to leave out" }] },
      {
        type: "paragraph",
        content: [
          {
            text: "Skip the mirror unless you will use it, and the second basket and the umbrella stand you never fill. A narrow hall carries a little furniture well.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "Last, leave a gap. Between the bench and the console there should be a place a person can stand and turn around. If you cannot, take one piece out.",
          },
        ],
      },
    ],
  },
  {
    slug: "stone-bronze-and-the-shadow-between",
    title: "Stone, bronze and the shadow between",
    excerpt:
      "Why the Bramble Table's limestone sits on four bronze pins, clear of its ash frame.",
    category: "Materials",
    author: authors.dov,
    image: "/images/journal/j-04-t.webp",
    date: "2026-08-12",
    readTime: "3 min read",
    body: [
      {
        type: "paragraph",
        content: [
          {
            text: "Look at the Bramble Table from the side and you will see a thin line of shadow between the stone and the wood. It is four millimetres tall.",
          },
        ],
      },
      {
        type: "image",
        src: "/images/journal/j-04-i1.webp",
        alt: "Corner of a pale limestone top above an ash frame, shadow gap and bronze pin",
        width: 1536,
        height: 1024,
      },
      { type: "h2", content: [{ text: "Why stone, and why this one" }] },
      {
        type: "paragraph",
        content: [
          {
            text: "The top is Jura limestone, honed to a matt finish rather than polished. It is warm pale grey with fine darker flecks, which are the fossils of small sea creatures that lived long before there were tables. No two slabs are the same, so we choose each top by hand.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "Limestone is made mostly of calcium carbonate, and that matters at home. Acid dissolves it. A drop of lemon juice or wine left on honed stone will leave a pale, dull mark called an etch. It is not a stain. It is the stone reacting, and we tell you before you order.",
          },
        ],
      },
      { type: "h2", content: [{ text: "Why it floats" }] },
      {
        type: "paragraph",
        content: [
          {
            text: "Wood and stone behave differently. Wood breathes in and out with the seasons, swelling a little in humid summers and shrinking in dry winters, mostly across its width. Stone does not move. Glue the two together and one of them will eventually lose.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "So we do not glue them. The stone rests on four small bronze pins, one near each corner of the frame, and the pins lift it four millimetres clear of the wood. The ash can move as it likes below, and the stone stays still above.",
          },
        ],
      },
      { type: "h2", content: [{ text: "What the bronze is doing" }] },
      {
        type: "paragraph",
        content: [
          {
            text: "Each pin is patinated bronze, a copper alloy that darkens with age and touch. We finish the pins with a deliberate dark base and a rubbed, warmer high point, so they look lived in from the first day. Over the years they will go deeper, from the oils in your skin and the air in your room.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "Do not polish them. A polished pin looks wrong against an honed stone.",
          },
        ],
      },
      {
        type: "image",
        src: "/images/journal/j-04-i2.webp",
        alt: "A coaster, a glass of water and a book on honed limestone",
        width: 1024,
        height: 1536,
      },
      { type: "h2", content: [{ text: "Living with a stone top" }] },
      {
        type: "paragraph",
        content: [{ text: "A few habits keep the top in good shape:" }],
      },
      {
        type: "list",
        items: [
          [{ text: "Use coasters under anything with acid in it." }],
          [{ text: "Wipe spills at once with a damp cloth, then dry." }],
          [
            {
              text: "Clean with a pH neutral stone cleaner, never a standard kitchen spray.",
            },
          ],
          [
            {
              text: "Reseal the limestone about every two years with a stone sealer. It is a small job with a clean cloth.",
            },
          ],
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "Done lightly, the top will take on a soft patina, the way a worn stair does. If one day it has an etch you cannot live with, a stone restorer can hone it back.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "The table is 40 cm square and 52 cm high, with room for a book and a lamp.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "Stone is the one material in the collection that does not move. Next to wood that shifts with the seasons and linen that creases, it gives the eye somewhere to rest.",
          },
        ],
      },
    ],
  },
  {
    slug: "eight-weeks-one-table",
    title: "Eight weeks, one table",
    excerpt:
      "What happens in the workshop between ordering a Fallow Table and its last coat of oil.",
    category: "Making",
    author: authors.dov,
    image: "/images/journal/j-05-t.webp",
    date: "2026-07-08",
    readTime: "3 min read",
    body: [
      {
        type: "paragraph",
        content: [
          {
            text: "People are sometimes surprised that a table takes eight to ten weeks. Cutting takes a fraction of that. The rest is time the wood needs between steps.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "Here is the timeline for a Fallow Table, week by week.",
          },
        ],
      },
      {
        type: "image",
        src: "/images/journal/j-05-i1.webp",
        alt: "Quarter-sawn oak boards and clamps seen low along the grain",
        width: 1536,
        height: 1024,
      },
      {
        type: "h2",
        content: [{ text: "Weeks one and two: choosing the boards" }],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "Each table is made from three chosen boards. They are laid out side by side on the bench, turned, swapped and turned again until the grain and colour sit together like one wide plank. This is the slowest part.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "Then the boards are milled, which means planed flat and brought to thickness, and left to rest. Cutting releases tension in wood. If you glue it up straight away, the top will move later. So it sits for a few days, and we check it again.",
          },
        ],
      },
      { type: "h2", content: [{ text: "Weeks three to five: the cutting" }] },
      {
        type: "paragraph",
        content: [
          {
            text: "The three boards are glued edge to edge, clamped and left overnight, then planed and sanded flat. The top is 4 cm thick, and the underside edge is bevelled so the visible edge is only 1.5 cm. That bevel is done by hand and takes most of a day, because the line has to run clean along 220 cm.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "While the top cures, the base is made: two trestle ends, each with two legs and a bearer, and one long stretcher. This is where the tenons are cut, the mortises are chopped, and the wedges are shaped from a single piece of walnut.",
          },
        ],
      },
      { type: "h2", content: [{ text: "Weeks six and seven: oil and rest" }] },
      {
        type: "paragraph",
        content: [
          {
            text: "The whole table is assembled dry first, with no glue and no oil, to check every joint. Then it is taken apart, sanded to a final grit, and oiled. A first coat goes on and soaks in. A second follows once the first has cured. Between coats the table rests.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          { text: "A day of oiling looks like this:" },
        ],
      },
      {
        type: "list",
        ordered: true,
        items: [
          [
            {
              text: "Morning: oil is wiped on in long strokes, with the grain.",
            },
          ],
          [{ text: "Twenty minutes later: all the excess is wiped off." }],
          [
            {
              text: "The rest of the day: the table sits alone in a warm room.",
            },
          ],
          [
            {
              text: "Next day: we look at it in the afternoon light and decide whether it is finished.",
            },
          ],
        ],
      },
      {
        type: "image",
        src: "/images/journal/j-05-i2.webp",
        alt: "A thumb checking the eased arris of a finished oak top",
        width: 1024,
        height: 1536,
      },
      { type: "h2", content: [{ text: "Week eight: the last look" }] },
      {
        type: "paragraph",
        content: [
          {
            text: "When the oil has cured we put the table together once more and sit at it. We pull out a chair, run a thumb along the edge, and check the stretcher for play and the wedges for fit. If anything is wrong, it goes back to the bench.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "When we are happy, we write to you and arrange delivery, which depends on where you are. If you would like to see your top while it is on the bench, ask.",
          },
        ],
      },
    ],
  },
  {
    slug: "making-a-soft-corner-of-any-room",
    title: "Making a soft corner of any room",
    excerpt:
      "A shelf, a small table and a stool are enough to make a place to sit.",
    category: "Living",
    author: authors.maren,
    image: "/images/journal/j-06-t.webp",
    date: "2026-06-03",
    readTime: "3 min read",
    body: [
      {
        type: "paragraph",
        content: [
          {
            text: "Every room has a corner nobody uses, usually where a chair was pushed. It is often the best place in the house to sit.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "A soft corner needs three things: something to rest your eyes on, something to put a cup on, and something to put your feet on. Here is how we build one.",
          },
        ],
      },
      {
        type: "image",
        src: "/images/journal/j-06-i1.webp",
        alt: "An ash shelf, a small stone-topped table and a walnut stool in the corner of a sunlit room",
        width: 1536,
        height: 1024,
      },
      { type: "h2", content: [{ text: "Find the corner you already use" }] },
      {
        type: "paragraph",
        content: [
          {
            text: "Notice where you end up. Is it the end of the sofa? The window by the stairs? The spot at the foot of the bed where you sit to put on your socks? Start there.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "Then check the light. The best corner has daylight from one side and is a short walk from the kettle.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "Sit in each candidate for ten minutes with a cup of tea. A good corner is one you stay in after the tea is finished.",
          },
        ],
      },
      { type: "h2", content: [{ text: "Three pieces" }] },
      {
        type: "paragraph",
        content: [
          {
            text: "The Hollin Shelf is 150 cm tall and open on every side, so light passes through and the corner is not boxed in. Use the lower shelves for books you reach for daily.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "At 40 cm square, the Bramble Table is big enough for a book and a lamp. Put it at arm's length from where you sit, on the side you write with.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "At 40 cm high, the Moor Stool sits just under most sofa seats. It is a footrest when you sit alone and a seat when a friend stays late.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "None of the three has to match the others. They share a family of materials, ash, stone and walnut, so they sit together without trying. If you already own a shelf you love, keep it, and start with the table and the stool.",
          },
        ],
      },
      { type: "h2", content: [{ text: "Light, last" }] },
      {
        type: "paragraph",
        content: [
          {
            text: "Put in one lamp. Place it low, off to a side, and turn it on when the daylight starts to fade. Good light here means light you can read by without squinting. If the corner faces a window, sit side on to it so the page is lit and your eyes are not.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "Do not add a rug, a basket, a throw and a plant on the first day. Live with it for a week and see what is missing.",
          },
        ],
      },
      {
        type: "image",
        src: "/images/journal/j-06-i2.webp",
        alt: "The 110 cm shelf of the Hollin Shelf styled with a jug and three books",
        width: 1024,
        height: 1536,
      },
      { type: "h2", content: [{ text: "What to take away" }] },
      {
        type: "paragraph",
        content: [{ text: "In short:" }],
      },
      {
        type: "list",
        items: [
          [{ text: "Use the corner you already use." }],
          [
            {
              text: "Give it one thing to look at, one to hold a cup, one to hold your feet.",
            },
          ],
          [
            {
              text: "Keep it open on at least two sides, so it never feels like a cupboard.",
            },
          ],
          [{ text: "Add things slowly. Take one away for every two you add." }],
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "The result is a place to sit that you will use.",
          },
        ],
      },
    ],
  },
  {
    slug: "caring-for-linen-wool-and-bronze",
    title: "Caring for linen, wool and bronze",
    excerpt:
      "How to care for the linen pad, the wool seat pad and the bronze.",
    category: "Care",
    author: authors.imogen,
    image: "/images/journal/j-07-t.webp",
    date: "2026-05-06",
    readTime: "3 min read",
    body: [
      {
        type: "paragraph",
        content: [
          {
            text: "Three of our materials are not wood: linen, wool and bronze. Each needs different care, and none of it is hard.",
          },
        ],
      },
      {
        type: "image",
        src: "/images/journal/j-07-i1.webp",
        alt: "A brush on an oatmeal linen stool pad beside a walnut frame, seen wide",
        width: 1536,
        height: 1024,
      },
      { type: "h2", content: [{ text: "Linen" }] },
      {
        type: "paragraph",
        content: [
          {
            text: "The Moor Stool's pad is undyed oatmeal linen over firm natural latex. Linen is made from flax, and it is stronger than it looks. It will soften and crease with use. Slubs, the small knots in the thread, are part of the cloth.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "For day to day, brush it lightly with a soft brush to lift dust. If something spills, blot it with a clean, damp cloth. Never rub, because rubbing pushes a stain into the weave. Rotate the pad now and then so it wears evenly.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "Keep it out of long hours of direct sun, which will fade and dry the cloth.",
          },
        ],
      },
      { type: "h2", content: [{ text: "Wool: the Tansy pad" }] },
      {
        type: "paragraph",
        content: [
          {
            text: "The optional seat pad for the Tansy Chair is felted moss green wool, dense and about one centimetre thick. Wool is naturally resistant to dirt, so it needs very little. Brush it with a soft brush, in one direction, to lift dust and crumbs.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "If it gets marked, spot clean only. Dab with a cloth and a little cold water, and do not soak or scrub, which will mat the surface. If you are away from home for a season, store it somewhere dry and airy, never sealed in plastic. Moths prefer dirty wool to clean wool, so brushing is also the best protection. Air it in a shady spot for an afternoon each spring.",
          },
        ],
      },
      { type: "h2", content: [{ text: "Bronze: let it darken" }] },
      {
        type: "paragraph",
        content: [
          {
            text: "Bronze needs the least. The pins in the Bramble Table, the strip that lines the finger slot on the Verge Console and the caps on the Linnet Rail pegs are all patinated, which means we have already started the ageing for you.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "Bronze is copper alloyed with tin, and its surface slowly reacts with the air and with whatever touches it.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "Touch will carry on the work. Skin oil, air and time will deepen the colour, and the parts you touch most will stay slightly lighter, like a worn doorknob. Do not use metal polish, which will strip the finish and leave a bright patch.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "If you want to refresh it, rub on a little furniture wax with a soft cloth. That brings back a warm sheen without removing the colour.",
          },
        ],
      },
      {
        type: "image",
        src: "/images/journal/j-07-i2.webp",
        alt: "A hand brushing the moss wool pad of a Tansy Chair",
        width: 1024,
        height: 1536,
      },
      { type: "h2", content: [{ text: "What to leave alone" }] },
      {
        type: "paragraph",
        content: [
          { text: "Please avoid:" },
        ],
      },
      {
        type: "list",
        items: [
          [{ text: "Machine washing the linen pad." }],
          [{ text: "Bleach or stain remover on any textile." }],
          [{ text: "Polishing the bronze." }],
          [
            {
              text: "Leaving a wet coat on the rail pegs for days. Bronze marks, and so does damp wool.",
            },
          ],
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "Everything else is fine. If you are unsure whether something is a mark or a problem, send us a photograph.",
          },
        ],
      },
    ],
  },
  {
    slug: "three-timbers-and-why-only-three",
    title: "Three timbers, and why only three",
    excerpt:
      "What white oak, ash and walnut are each used for, and why the collection stops at three.",
    category: "Materials",
    author: authors.maren,
    image: "/images/journal/j-08-t.webp",
    date: "2026-03-11",
    readTime: "3 min read",
    body: [
      {
        type: "paragraph",
        content: [
          {
            text: "When we began drawing the Common Ground collection, we set a rule: three timbers, no more. White oak, ash and walnut.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "A family of pieces needs a shared look, and three timbers are enough for one.",
          },
        ],
      },
      {
        type: "image",
        src: "/images/journal/j-08-i1.webp",
        alt: "Three short boards side by side, face grain",
        width: 1536,
        height: 1024,
      },
      { type: "h2", content: [{ text: "White oak: weight and steadiness" }] },
      {
        type: "paragraph",
        content: [
          {
            text: "White oak is the heaviest of the three and the steadiest. Its pores are filled with a natural plug, which is why it has been used for barrels and boats for centuries. It stands up to a damp glass and a busy kitchen.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "We use it where a piece needs to be large and steady: the Fallow Table and the Furrow Bench. Cut quarter sawn, the board shows a fine silver fleck across the grain, called ray fleck, and the grain runs dead straight. It is pale honey in colour and gets warmer in the light.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "A word on the cutting. Quarter sawing means the log is cut along its radius, like slicing a cake, so the growth rings stand nearly upright in the board. It wastes more of the log, but the board stays flatter and shows that silver fleck.",
          },
        ],
      },
      { type: "h2", content: [{ text: "Ash: light and springy" }] },
      {
        type: "paragraph",
        content: [
          {
            text: "Ash is the one for pieces that move. It is pale straw cream, with an open cathedral pattern in the grain, and it is among the toughest timbers for its weight. That spring is why it was long used for tool handles.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "The Tansy Chair is ash, because a dining chair is dragged back and forth a hundred times a week. So are the Hollin Shelf, the frame of the Bramble Table and the Linnet Rail. It keeps these pieces light to look at and light to lift. It is also open grained, with visible pores, which is why it takes oil evenly and stays pale.",
          },
        ],
      },
      { type: "h2", content: [{ text: "Walnut: the dark note" }] },
      {
        type: "paragraph",
        content: [
          {
            text: "Walnut is the accent, and in a few places the whole piece. It is a deep chocolate brown with fine darker streaks, and it takes oil to a rich, even finish. It is hard enough to hold a sharp edge and gentle enough to cut cleanly. We use it where an edge or a handle should be seen.",
          },
        ],
      },
      {
        type: "paragraph",
        content: [
          {
            text: "The Wren Board, the Moor Stool and the Verge Console are walnut. So are the small details everywhere else: the wedges, the plugs, the pegs. Walnut can lighten a little over the years in strong sun, so keep a fresh piece out of a south window for the first summer.",
          },
        ],
      },
      {
        type: "image",
        src: "/images/journal/j-08-i2.webp",
        alt: "Plane shavings of the three timbers in three small curls",
        width: 1024,
        height: 1536,
      },
      { type: "h2", content: [{ text: "Why we stop at three" }] },
      {
        type: "paragraph",
        content: [{ text: "A short list of what three timbers give us:" }],
      },
      {
        type: "list",
        items: [
          [
            {
              text: "A family look. Any piece sits happily next to any other.",
            },
          ],
          [
            {
              text: "Better buying. We know these timbers well, and we can choose boards with an eye for what each will become.",
            },
          ],
          [
            {
              text: "Less waste. Offcuts of one piece become the wedges, plugs and pegs of the next.",
            },
          ],
          [
            {
              text: "Faster, better decisions. We never ask what a new wood might look like, because we already know the three.",
            },
          ],
        ],
      },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
