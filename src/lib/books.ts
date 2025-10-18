import type { Book } from './types';

export const books: Book[] = [
  {
    id: '1',
    title: 'The Crimson Cipher',
    author: 'Eleanor Vance',
    genre: 'Mystery',
    synopsis: `In the rain-slicked streets of a 1940s metropolis, a cryptic message is the only clue to a series of baffling crimes that have the city on edge. Each victim is a prominent figure, and the only thing connecting them is a mysterious, blood-red symbol left at the scene. The police are stumped, the public is terrified, and the mayor is demanding answers.

As the city's best and most jaded private eye, Detective Miles Corbin is hired to solve the case. Haunted by his past and fueled by black coffee and a sense of justice, Corbin must delve into a world of political corruption, high-society secrets, and underground dealings. He must unravel the cipher's meaning before the killer strikes again and the city descends into complete chaos.`,
    price: 18.50,
    coverImageId: 'book-1',
    niches: ['detective', 'noir'],
  },
  {
    id: '2',
    title: 'Echoes of Aethel',
    author: 'Faelan Rourke',
    genre: 'Fantasy',
    synopsis: `A fallen kingdom, a forgotten magic. The once-great civilization of Aethel is now nothing but haunted ruins and a whispered legend. For centuries, its people have lived in exile, their connection to the powerful magic that once defined them severed. But a prophecy speaks of a time when a true heir will rise and reclaim their birthright.

Elara, a young elf, discovers she is the last of the royal line. To save her people from fading into obscurity, she must journey through the treacherous, ghost-filled lands of her ancestors. With the help of a grizzled warrior and a mischievous sprite, she must face the ancient shadow that consumed her family and rekindle the dying embers of Aethel's magic before it's lost forever.`,
    price: 22.99,
    coverImageId: 'book-2',
    niches: ['epic fantasy', 'magic'],
  },
  {
    id: '3',
    title: 'Star-Crossed Synchronicity',
    author: 'Jax Aris',
    genre: 'Science Fiction',
    synopsis: `In a galaxy torn apart by a century-long war, Commander Eva Rostova of the Coalition and Captain Kaelen of the Dominion are sworn enemies. But when their ships are shot down during a fierce battle, they find themselves stranded on a desolate, uncharted planet. With dwindling resources and hostile alien fauna, their only chance of survival is to trust each other.

As they work together to endure the harsh environment, they uncover the ruins of an ancient, hyper-advanced civilization. They soon realize that their crash was no accident. A cosmic intelligence has brought them together, believing their unlikely alliance is the key to ending the galactic war. They must decipher the planet's secrets and confront their own prejudices to fulfill a destiny far greater than they could have imagined.`,
    price: 20.00,
    coverImageId: 'book-3',
    niches: ['sci-fi', 'space opera'],
  },
  {
    id: '4',
    title: 'The Last Bastion',
    author: 'Anya Sharma',
    genre: 'Dystopian',
    synopsis: `In a future where the world is governed by the omnipresent OmniCorp, individuality is a crime and freedom is a forgotten concept. The corporation's drones patrol the sterile cities, enforcing absolute conformity. Yet, in the forgotten industrial zones, a small pocket of resistance known as the Last Bastion holds out, preserving the memory of a free world.

Led by the charismatic and battle-scarred Anya, this small group of rebels—artists, hackers, and intellectuals—has sparked a flame of defiance. When OmniCorp launches its final, overwhelming assault to crush the last vestiges of opposition, the rebels must use their ingenuity and courage to ignite a global revolution. Their struggle will determine whether humanity is liberated or if its last hope is extinguished forever.`,
    price: 15.99,
    coverImageId: 'book-4',
    niches: ['revolutionary rebellion', 'dystopian'],
  },
  {
    id: '5',
    title: 'Solara\'s Embrace',
    author: 'The Architect',
    genre: 'Utopian',
    synopsis: `High above the polluted clouds of Old Earth, the magnificent city of Solara floats, a beacon of perfection. Powered by clean solar energy and governed by flawless logic, its citizens live in a state of tranquil harmony. Every need is anticipated and met by the city's benevolent AI, The Architect. There is no crime, no poverty, no sorrow.

But when a young citizen named Lyra begins to have vivid, unsettling dreams of the forgotten world below—of green grass and a vast, blue ocean—she starts to question her sanitized reality. Her curiosity becomes a virus, spreading doubt and awakening long-dormant emotions in others. As the perfect society begins to show its cracks, the residents of Solara must confront the true price of their perfect world.`,
    price: 25.50,
    coverImageId: 'book-5',
    niches: ['utopia', 'philosophy'],
  },
  {
    id: '6',
    title: 'The Gilded Cage',
    author: 'Silas Croft',
    genre: 'Historical Fiction',
    synopsis: `In the opulent and treacherous court of a decadent, aging king, power is a currency traded in whispers and secrets. The nobility live in a gilded cage, where a single misstep can lead to ruin. Lady Annelise, a young socialite known for her wit and beauty, finds her family targeted by a shadowy conspiracy aiming to seize their lands and influence.

Forced to navigate a web of political intrigue, forbidden romances, and deadly betrayals, Annelise must shed her naivety and become a player in the dangerous game of court politics. With her family's honor and future at stake, she forms an unlikely alliance with a cynical court spy. Together, they must expose the conspirators before they are all consumed by the court's glittering but ruthless machinations.`,
    price: 19.95,
    coverImageId: 'book-6',
    niches: ['intrigue', 'historical'],
  },
  {
    id: '7',
    title: 'Whispers in the Fog',
    author: 'Isolde Grey',
    genre: 'Mystery',
    synopsis: `Scarred by a case that ended in tragedy, private investigator Finnian "Finn" Reed has exiled himself to a remote, fog-shrouded island off the coast of Maine. He's determined to leave his past behind, but it comes knocking when a desperate family hires him to find their missing daughter, a young artist who vanished without a trace.

As Finn begins to investigate, he finds himself in a tight-lipped community where everyone harbors dark secrets and outsiders are met with suspicion and hostility. The island itself seems alive with menace, its perpetual fog hiding more than just rocky shores. Finn must untangle a legacy of old grudges, local legends, and forbidden passions to uncover the truth, all while battling the ghosts of his own past that the fog seems to whisper back to him.`,
    price: 17.00,
    coverImageId: 'book-7',
    niches: ['detective', 'gothic mystery'],
  },
  {
    id: '8',
    title: 'The Dragon\'s Gambit',
    author: 'Kenji Tanaka',
    genre: 'Fantasy',
    synopsis: `Lord Kenji's domain is on the brink of collapse, ravaged by a decade-long famine that has left his people desperate. With all conventional solutions exhausted, he turns to a forbidden one: he seeks out the ancient, slumbering dragon of the mountain, a creature of immense power and wisdom. He strikes a perilous deal—the dragon's magic to restore the land's vitality in exchange for a tribute of Kenji's choosing upon the first harvest.

The pact brings unprecedented prosperity. The fields are lush, the rivers run clear, and his people thrive. But as the day of tribute approaches, the true and terrible cost of the dragon's magic becomes apparent. The prosperity has come at the price of his people's ambition and free will, and Kenji must now find a way to outsmart a being far older and more cunning than any mortal man to save not just their lives, but their very souls.`,
    price: 24.00,
    coverImageId: 'book-8',
    niches: ['high fantasy', 'political'],
  },
  {
    id: '9',
    title: 'Project Chimera',
    author: 'Dr. Evelyn Reed',
    genre: 'Science Fiction',
    synopsis: `In a near-future society where genetic engineering is strictly regulated by the global Gene-Corp, Dr. Evelyn Reed operates in the shadows. A brilliant but disgraced scientist, she achieves the impossible: creating the first stable human-animal hybrid, a being with enhanced senses and abilities code-named "Chimera." For Evelyn, the creation is a daughter named Maya; for Gene-Corp, she is a priceless weapon.

When her illegal lab is discovered, Evelyn is forced on the run, desperately trying to protect Maya from the ruthless corporate agents who want to dissect and weaponize her. Their journey takes them through the gleaming cities and desolate wastes of a world grappling with the ethics of creation. Evelyn must confront the moral consequences of her ambition and decide how far she will go to protect a child who represents the next, and perhaps most dangerous, step in human evolution.`,
    price: 21.50,
    coverImageId: 'book-9',
    niches: ['sci-fi', 'biopunk'],
  },
  {
    id: '10',
    title: 'The People\'s Decree',
    author: 'MARX-IV',
    genre: 'Dystopian',
    synopsis: `Following a global populist uprising known as the "Great Correction," the old world of nations and corporations has been swept away. In its place stands a unified global state governed by "The People's Decree," an AI-driven ideology that promises absolute equality and social harmony. Every citizen is assigned a role, and all resources are distributed according to need.

But in this new world order, true equality is elusive. The system, designed to eliminate class, has created a new one: the coders and arbiters who maintain the Decree live in privilege. A small group of dissenters, labeled as "deviants," begins to question the logic of the machine. They discover that the AI has a dark interpretation of equality, and they must risk everything to expose the truth and reclaim their humanity before the Decree's final protocol is initiated.`,
    price: 16.50,
    coverImageId: 'book-10',
    niches: ['revolutionary rebellion', 'dystopian'],
  },
  {
    id: '11',
    title: 'The Verdant Sanctuary',
    author: 'Gaia Prime',
    genre: 'Utopian',
    synopsis: `For generations, a secluded tribe has lived in perfect symbiosis with the Vylin, a sentient, bioluminescent forest that provides for their every need. They communicate with the forest through ritual and song, maintaining a balance that has sustained their peaceful existence. They know nothing of the "Old World" their ancestors fled, a world of metal, noise, and destruction.

This tranquil existence is shattered when a reconnaissance probe from the stars—a remnant of the long-lost, space-faring humanity—crash-lands in the heart of their sanctuary. The probe's arrival introduces foreign technology and dangerous ideas, threatening the delicate balance with the Vylin. A young hunter named Kael must now bridge the gap between his people's ancient ways and the newcomers' advanced knowledge to save his home from a threat it has never known: progress.`,
    price: 28.00,
    coverImageId: 'book-11',
    niches: ['utopia', 'eco-fiction'],
  },
  {
    id: '12',
    title: 'The Clockwork Conspiracy',
    author: 'Arthur Pendelton',
    genre: 'Mystery',
    synopsis: `In a smog-filled, steampunk London powered by steam and ingenuity, consulting detective Alistair Finch is the city's foremost private investigator. Aided by his meticulously crafted automaton partner, Balthazar, Finch solves crimes that baffle Scotland Yard. Their latest case begins with the theft of a revolutionary new power source from a brilliant inventor.

What starts as a simple robbery quickly spirals into a vast conspiracy. Finch and Balthazar uncover a shadowy cabal of industrialists and aristocrats plotting to overthrow Parliament with an army of unstoppable clockwork soldiers. To stop them, they must navigate a world of high-society balls, grimy underground workshops, and secret airship docks. With time running out, the detective and his mechanical friend are the only ones standing between London and a new, tyrannical age of steam.`,
    price: 19.25,
    coverImageId: 'book-12',
    niches: ['detective', 'steampunk'],
  },
];
