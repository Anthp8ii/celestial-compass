import type { ZodiacSign, TarotCard, EncyclopediaTopic, Rune, TarotDeck } from './types';

const MODEL_BASE_URL = 'https://cosmic-connect.s3.amazonaws.com/models';

export const ZODIAC_DATA: ZodiacSign[] = [
  {
    name: 'Aries',
    dateRange: 'Mar 21 - Apr 19',
    stars: [{x: 50, y: 10}, {x: 40, y: 30}, {x: 35, y: 50}, {x: 60, y: 40}],
    lines: [[0, 1], [1, 2], [0, 3]],
    imageUrl: 'https://source.unsplash.com/800x600/?ram,astrology,stars',
    planetModelUrl: `${MODEL_BASE_URL}/mars.glb`,
    glyphModelUrl: `${MODEL_BASE_URL}/aries-glyph.glb`,
    symbolModelUrl: `${MODEL_BASE_URL}/ram.glb`,
    interpretations: [
      {
        tradition: 'Hellenistic',
        symbol: '♈',
        history: 'Aries is named after the Ram from Greek mythology, featured in the story of the Golden Fleece. It represents new beginnings and is the first sign of the zodiac, marking the start of the astrological year with the spring equinox.',
        traits: {
          strengths: ['Courageous', 'Determined', 'Confident', 'Enthusiastic'],
          weaknesses: ['Impatient', 'Mood swings', 'Short-tempered', 'Impulsive'],
        },
        rulingPlanet: 'Mars',
        element: 'Fire',
        symbolism: "The Ram symbolizes courage, leadership, and raw energy. Its forward-driving horns represent a pioneering spirit, unafraid to break new ground. The glyph ♈︎ depicts the Ram's horns, but also the eyebrows and nose of a human, signifying focus and forward vision. As the first sign, Aries represents the spark of creation itself.",
        compatibility: {
            love: "Leo, Sagittarius, Gemini, Aquarius",
            friendship: "Libra, Aquarius, Leo"
        },
        career: ["Entrepreneur", "Athlete", "CEO", "Surgeon", "First Responder", "Metalworker"],
        health: "Aries rules the head, face, and brain. This can lead to susceptibility to headaches, migraines, and sinus issues. Staying hydrated and managing stress through physical activity like martial arts or running is crucial for their well-being.",
        famousPeople: ["Lady Gaga", "Robert Downey Jr.", "Mariah Carey", "Elton John", "Reese Witherspoon"],
      },
      {
        tradition: 'Babylonian',
        symbol: '𒀯𒇽𒂠𒂷',
        history: 'In Babylonian astrology, this constellation was known as MÚL.LÚ.HUN.GÁ, "The Agrarian Worker" or "The Hired Man". It represented a farm worker, associated with the god Dumuzi, and marked a time for agricultural activities.',
        traits: {
          strengths: ['Diligent', 'Pioneering', 'Strong', 'Productive'],
          weaknesses: ['Stubborn', 'Single-minded', 'Restless', 'Demanding'],
        },
        rulingPlanet: 'Mars',
        element: 'Fire',
      },
      {
        tradition: 'Vedic',
        symbol: '♈︎',
        history: 'In Vedic astrology, or Jyotish, Aries is known as Mesha (मेष). It is the first sign of the Rashis and symbolizes new beginnings, individuality, and the head. It is ruled by Mangala (Mars), representing action and energy.',
        traits: {
          strengths: ['Dynamic', 'Ambitious', 'Brave', 'Independent'],
          weaknesses: ['Hasty', 'Aggressive', 'Headstrong', 'Selfish'],
        },
        rulingPlanet: 'Mars (Mangala)',
        element: 'Fire (Tejas)',
      }
    ],
  },
  {
    name: 'Taurus',
    dateRange: 'Apr 20 - May 20',
    stars: [{x: 20, y: 20}, {x: 40, y: 10}, {x: 60, y: 20}, {x: 50, y: 40}, {x: 80, y: 30}],
    lines: [[0, 1], [1, 2], [2, 3], [2, 4]],
    imageUrl: 'https://source.unsplash.com/800x600/?bull,astrology,nature',
    planetModelUrl: `${MODEL_BASE_URL}/venus.glb`,
    glyphModelUrl: `${MODEL_BASE_URL}/taurus-glyph.glb`,
    symbolModelUrl: `${MODEL_BASE_URL}/bull.glb`,
    interpretations: [
      {
        tradition: 'Hellenistic',
        symbol: '♉',
        history: 'Taurus, the Bull, is associated with the Greek myth of Zeus transforming into a bull to win the affection of Europa. It symbolizes strength, stability, and a connection to the earth, often appreciated for its love of luxury and comfort.',
        traits: {
          strengths: ['Reliable', 'Patient', 'Practical', 'Devoted'],
          weaknesses: ['Stubborn', 'Possessive', 'Uncompromising', 'Materialistic'],
        },
        rulingPlanet: 'Venus',
        element: 'Earth',
        symbolism: "The Bull represents strength, tenacity, and earthly pleasures. Its grounded stance signifies stability and a deep connection to the material world. The glyph ♉︎ depicts the Bull's head and horns, symbolizing determination and a sometimes stubborn nature. Taurus energy is about building solid foundations and enjoying the sensual rewards of hard work.",
        compatibility: {
            love: "Virgo, Capricorn, Cancer, Pisces",
            friendship: "Cancer, Leo, Pisces"
        },
        career: ["Chef", "Landscape Designer", "Financial Advisor", "Musician", "Real Estate Agent", "Art Curator"],
        health: "Taurus rules the throat, neck, and thyroid gland. This can make them prone to sore throats, stiff necks, and thyroid imbalances. Indulging in comforting, high-quality food is a Taurean trait, so maintaining a balanced diet is key. Gentle neck stretches and vocal exercises can be beneficial.",
        famousPeople: ["Dwayne 'The Rock' Johnson", "Adele", "George Clooney", "Queen Elizabeth II", "Mark Zuckerberg"],
      },
       {
        tradition: 'Babylonian',
        symbol: '𒀯𒄞𒀭𒈾',
        history: 'The Babylonians knew this constellation as MÚL.GUD.AN.NA, the "Bull of Heaven". It played a role in the Epic of Gilgamesh, where it was sent by the goddess Ishtar to attack the hero. Its appearance marked important agricultural seasons.',
        traits: {
          strengths: ['Resilient', 'Steadfast', 'Fertile', 'Protective'],
          weaknesses: ['Destructive', 'Unrelenting', 'Materialistic', 'Slow to act'],
        },
        rulingPlanet: 'Venus',
        element: 'Earth',
      },
      {
        tradition: 'Vedic',
        symbol: '♉︎',
        history: 'In Vedic astrology, Taurus is known as Vrishabha (वृषभ). It is ruled by Shukra (Venus) and represents the throat and face of the cosmic being. It embodies stability, material possessions, sensuality, and perseverance.',
        traits: {
          strengths: ['Grounded', 'Artistic', 'Patient', 'Loyal'],
          weaknesses: ['Obstinate', 'Indulgent', 'Resistant to change', 'Possessive'],
        },
        rulingPlanet: 'Venus (Shukra)',
        element: 'Earth (Prithvi)',
      }
    ]
  },
  {
    name: 'Gemini',
    dateRange: 'May 21 - Jun 20',
    stars: [{x: 20, y: 80}, {x: 25, y: 60}, {x: 30, y: 20}, {x: 70, y: 20}, {x: 75, y: 60}, {x: 80, y: 80}],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]],
    imageUrl: 'https://source.unsplash.com/800x600/?twins,astrology,sky',
    planetModelUrl: `${MODEL_BASE_URL}/mercury.glb`,
    glyphModelUrl: `${MODEL_BASE_URL}/gemini-glyph.glb`,
    symbolModelUrl: `${MODEL_BASE_URL}/twins.glb`,
    interpretations: [
      {
        tradition: 'Hellenistic',
        symbol: '♊',
        history: 'Represented by the celestial twins, Castor and Pollux of Greek mythology, Gemini embodies duality and communication. This air sign is known for its curious nature and ability to see both sides of any situation.',
        traits: {
          strengths: ['Gentle', 'Affectionate', 'Curious', 'Adaptable'],
          weaknesses: ['Nervous', 'Inconsistent', 'Indecisive', 'Superficial'],
        },
        rulingPlanet: 'Mercury',
        element: 'Air',
        symbolism: "The Twins, Castor and Pollux, represent duality, communication, and curiosity. Their two-sided nature signifies adaptability and the ability to see multiple perspectives. The glyph ♊︎ symbolizes the two pillars of knowledge and the human arms, linking intellect with action. Gemini energy is about gathering and disseminating information, connecting ideas and people.",
        compatibility: {
            love: "Libra, Aquarius, Aries, Leo",
            friendship: "Aries, Leo, Libra"
        },
        career: ["Journalist", "Teacher", "Marketing Specialist", "Translator", "Public Speaker", "Software Developer"],
        health: "Gemini rules the nervous system, arms, hands, and lungs. This can lead to anxiety, restlessness, and respiratory issues like asthma. Activities that engage both mind and body, such as yoga or playing a musical instrument, are excellent for Gemini's well-being. Practicing mindfulness and deep breathing can soothe their active nervous system.",
        famousPeople: ["Angelina Jolie", "Kanye West", "Johnny Depp", "Marilyn Monroe", "Donald Trump"],
      },
      {
        tradition: 'Babylonian',
        symbol: '𒀯𒈦kloudformation𒁀𒃲𒃲',
        history: 'Known as MÚL.MAŠ.TAB.BA.GAL.GAL, "The Great Twins," in Babylonian texts. They were seen as minor gods who protected travelers and sailors. The constellation was associated with trade, communication, and intellect.',
        traits: {
            strengths: ['Inquisitive', 'Communicative', 'Clever', 'Sociable'],
            weaknesses: ['Restless', 'Duplicitous', 'Easily bored', 'Unreliable'],
        },
        rulingPlanet: 'Mercury',
        element: 'Air',
      },
      {
        tradition: 'Vedic',
        symbol: '♊︎',
        history: 'In Vedic astrology, Gemini is known as Mithuna (मिथुन). It is ruled by Budha (Mercury) and represents the arms and hands of the cosmic being. It embodies intellect, communication, curiosity, and versatility.',
        traits: {
            strengths: ['Intelligent', 'Witty', 'Adaptable', 'Expressive'],
            weaknesses: ['Anxious', 'Inconsistent', 'Superficial', 'Cunning'],
        },
        rulingPlanet: 'Mercury (Budha)',
        element: 'Air (Vayu)',
      }
    ],
  },
  {
    name: 'Cancer',
    dateRange: 'Jun 21 - Jul 22',
    stars: [{x: 20, y: 50}, {x: 40, y: 30}, {x: 60, y: 30}, {x: 80, y: 50}, {x: 50, y: 70}],
    lines: [[0, 1], [1, 2], [2, 3], [1, 4], [2, 4]],
    imageUrl: 'https://source.unsplash.com/800x600/?crab,moon,astrology',
    planetModelUrl: `${MODEL_BASE_URL}/moon.glb`,
    glyphModelUrl: `${MODEL_BASE_URL}/cancer-glyph.glb`,
    symbolModelUrl: `${MODEL_BASE_URL}/crab.glb`,
    interpretations: [
      {
        tradition: 'Hellenistic',
        symbol: '♋',
        history: 'Cancer, the Crab, is linked to the giant crab that fought Hercules in Greek myths. Ruled by the Moon, this sign is deeply connected to emotions, family, and the comforts of home, possessing a nurturing yet protective nature.',
        traits: {
          strengths: ['Tenacious', 'Highly imaginative', 'Loyal', 'Emotional'],
          weaknesses: ['Moody', 'Pessimistic', 'Suspicious', 'Insecure'],
        },
        rulingPlanet: 'Moon',
        element: 'Water',
        symbolism: "The Crab represents protection, emotional depth, and a connection to home and family. Its hard outer shell protects a sensitive interior, symbolizing their nurturing yet defensive nature. The glyph ♋︎ can be seen as the Crab's claws or as a representation of the nurturing embrace. Ruled by the Moon, Cancer energy is deeply intuitive and tied to the cycles of emotion.",
        compatibility: {
            love: "Scorpio, Pisces, Taurus, Virgo",
            friendship: "Taurus, Virgo, Scorpio"
        },
        career: ["Therapist", "Chef", "Historian", "Interior Designer", "Social Worker", "Real Estate Agent"],
        health: "Cancer rules the chest, breasts, and stomach. Emotional distress can often manifest as digestive issues or stomach problems for this sensitive sign. Creating a comforting home environment and maintaining a healthy diet are vital. Nurturing activities like cooking, gardening, or spending time with loved ones can be deeply healing.",
        famousPeople: ["Tom Hanks", "Meryl Streep", "Princess Diana", "Elon Musk", "Ariana Grande"],
      },
      {
        tradition: 'Babylonian',
        symbol: '𒀯𒀠',
        history: 'In Babylonian star catalogues, this constellation was known as MÚL.AL.LUL, "The Crayfish". It marked the summer solstice and was associated with the feminine, nurturing aspects of life and the home.',
        traits: {
            strengths: ['Protective', 'Nurturing', 'Intuitive', 'Resourceful'],
            weaknesses: ['Clingy', 'Defensive', 'Over-emotional', 'Withdrawn'],
        },
        rulingPlanet: 'Moon',
        element: 'Water',
      },
      {
        tradition: 'Vedic',
        symbol: '♋︎',
        history: 'In Vedic astrology, Cancer is known as Karka (कर्क). It is ruled by Chandra (the Moon) and represents the heart of the cosmic being. It embodies emotions, motherly love, home, and intuition.',
        traits: {
            strengths: ['Caring', 'Sensitive', 'Devoted', 'Imaginative'],
            weaknesses: ['Hypersensitive', 'Insecure', 'Possessive', 'Moody'],
        },
        rulingPlanet: 'Moon (Chandra)',
        element: 'Water (Jala)',
      }
    ],
  },
  {
    name: 'Leo',
    dateRange: 'Jul 23 - Aug 22',
    stars: [{x: 20, y: 60}, {x: 40, y: 70}, {x: 50, y: 50}, {x: 70, y: 40}, {x: 85, y: 20}, {x: 60, y: 20}],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [3, 5]],
    imageUrl: 'https://source.unsplash.com/800x600/?lion,sun,astrology',
    planetModelUrl: `${MODEL_BASE_URL}/sun.glb`,
    glyphModelUrl: `${MODEL_BASE_URL}/leo-glyph.glb`,
    symbolModelUrl: `${MODEL_BASE_URL}/lion.glb`,
    interpretations: [
      {
        tradition: 'Hellenistic',
        symbol: '♌',
        history: 'Leo, the Lion, is associated with the Nemean Lion, a fearsome beast from Greek mythology. Ruled by the Sun, Leos are natural leaders, known for their vibrant energy, dramatic flair, and generous spirit.',
        traits: {
          strengths: ['Creative', 'Passionate', 'Generous', 'Warm-hearted'],
          weaknesses: ['Arrogant', 'Stubborn', 'Self-centered', 'Lazy'],
        },
        rulingPlanet: 'Sun',
        element: 'Fire',
        symbolism: "The Lion represents royalty, courage, and creative expression. Its majestic presence symbolizes leadership and a warm, generous heart. The glyph ♌︎ depicts the Lion's mane and tail, signifying vitality and nobility. Ruled by the Sun, Leo energy is about shining brightly, inspiring others, and taking center stage with confidence and flair.",
        compatibility: {
            love: "Aries, Sagittarius, Gemini, Libra",
            friendship: "Gemini, Libra, Sagittarius"
        },
        career: ["Actor", "CEO", "Fashion Designer", "Motivational Speaker", "Event Planner", "Politician"],
        health: "Leo rules the heart, spine, and upper back. It's crucial for Leos to maintain cardiovascular health through regular exercise and a heart-healthy diet. Their love for drama can sometimes lead to stress that affects the heart. Activities that allow for creative self-expression, like dancing or theater, are excellent for their overall well-being.",
        famousPeople: ["Barack Obama", "Jennifer Lopez", "Madonna", "Arnold Schwarzenegger", "Meghan Markle"],
      },
      {
        tradition: 'Babylonian',
        symbol: '𒀯𒌨𒄖𒆷',
        history: 'Known as MÚL.UR.GU.LA, "The Great Lion," this was a major constellation for the Babylonians, associated with kingship and royal power. Its rising in midsummer signified the height of heat and regal authority.',
        traits: {
            strengths: ['Authoritative', 'Regal', 'Brave', 'Protective'],
            weaknesses: ['Domineering', 'Prideful', 'Demanding of attention', 'Dramatic'],
        },
        rulingPlanet: 'Sun',
        element: 'Fire',
      },
      {
        tradition: 'Vedic',
        symbol: '♌︎',
        history: 'In Vedic astrology, Leo is known as Simha (सिंह). It is ruled by Surya (the Sun) and represents the stomach of the cosmic being. It embodies the soul (atma), ego, leadership, creativity, and royalty.',
        traits: {
            strengths: ['Charismatic', 'Noble', 'Confident', 'Ambitious'],
            weaknesses: ['Egotistical', 'Controlling', 'Boastful', 'Attention-seeking'],
        },
        rulingPlanet: 'Sun (Surya)',
        element: 'Fire (Tejas)',
      }
    ],
  },
  {
    name: 'Virgo',
    dateRange: 'Aug 23 - Sep 22',
    stars: [{x: 20, y: 20}, {x: 30, y: 40}, {x: 50, y: 50}, {x: 60, y: 70}, {x: 80, y: 60}, {x: 70, y: 30}],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5]],
    imageUrl: 'https://source.unsplash.com/800x600/?maiden,wheat,astrology',
    planetModelUrl: `${MODEL_BASE_URL}/mercury.glb`,
    glyphModelUrl: `${MODEL_BASE_URL}/virgo-glyph.glb`,
    symbolModelUrl: `${MODEL_BASE_URL}/maiden.glb`,
    interpretations: [
      {
        tradition: 'Hellenistic',
        symbol: '♍',
        history: 'Virgo is often depicted as a maiden holding a shaft of wheat, symbolizing wisdom and agriculture. This earth sign is meticulous, analytical, and practical, with a deep-seated desire to be of service to others.',
        traits: {
          strengths: ['Loyal', 'Analytical', 'Kind', 'Hardworking'],
          weaknesses: ['Shyness', 'Worry', 'Overly critical', 'All work and no play'],
        },
        rulingPlanet: 'Mercury',
        element: 'Earth',
        symbolism: "The Maiden, often holding a sheaf of wheat, represents purity, service, and practicality. The wheat symbolizes the harvest and the rewards of diligent work. The glyph ♍︎ is thought to represent the intestines or a serpent of wisdom, highlighting their focus on health, analysis, and hidden details. Virgo energy is about creating order, improving systems, and being of service to the world.",
        compatibility: {
            love: "Taurus, Capricorn, Cancer, Scorpio",
            friendship: "Cancer, Scorpio, Capricorn"
        },
        career: ["Editor", "Accountant", "Health Inspector", "Data Analyst", "Nutritionist", "Librarian"],
        health: "Virgo rules the digestive system, particularly the intestines. They can be prone to digestive ailments and food sensitivities, often exacerbated by worry and stress. A clean, whole-foods diet is essential. Virgos benefit from grounding routines, such as regular meal times and mindfulness practices, to calm their analytical minds and support their physical health.",
        famousPeople: ["Beyoncé", "Keanu Reeves", "Michael Jackson", "Mother Teresa", "Freddie Mercury"],
      },
      {
        tradition: 'Babylonian',
        symbol: '𒀯𒀳',
        history: 'Known as MÚL.ABSIN, "The Furrow," representing a stalk of barley. It was associated with the goddess Shala, a deity of grain and compassion. The sign marked the time of harvest and was a symbol of fertility and diligent work.',
        traits: {
            strengths: ['Methodical', 'Helpful', 'Detailed', 'Pure'],
            weaknesses: ['Perfectionist', 'Anxious', 'Judgmental', 'Fussy'],
        },
        rulingPlanet: 'Mercury',
        element: 'Earth',
      },
      {
        tradition: 'Vedic',
        symbol: '♍︎',
        history: 'In Vedic astrology, Virgo is known as Kanya (कन्या). It is ruled by Budha (Mercury) and represents the intestines of the cosmic being. It symbolizes analysis, health, service, details, and purification.',
        traits: {
            strengths: ['Precise', 'Intelligent', 'Humble', 'Health-conscious'],
            weaknesses: ['Critical', 'Nervous', 'Pedantic', 'Obsessive'],
        },
        rulingPlanet: 'Mercury (Budha)',
        element: 'Earth (Prithvi)',
      }
    ],
  },
  {
    name: 'Libra',
    dateRange: 'Sep 23 - Oct 22',
    stars: [{x: 20, y: 60}, {x: 40, y: 40}, {x: 60, y: 40}, {x: 80, y: 60}, {x: 30, y: 70}, {x: 70, y: 70}],
    lines: [[1, 2], [0, 4], [4, 5], [5, 3]],
    imageUrl: 'https://source.unsplash.com/800x600/?scales,balance,astrology',
    planetModelUrl: `${MODEL_BASE_URL}/venus.glb`,
    glyphModelUrl: `${MODEL_BASE_URL}/libra-glyph.glb`,
    symbolModelUrl: `${MODEL_BASE_URL}/scales.glb`,
    interpretations: [
      {
        tradition: 'Hellenistic',
        symbol: '♎',
        history: 'Libra is represented by the Scales of Justice, the only inanimate object in the zodiac. It embodies balance, harmony, and fairness. Libras are known for their diplomatic nature and love for beauty and partnership.',
        traits: {
          strengths: ['Cooperative', 'Diplomatic', 'Gracious', 'Fair-minded'],
          weaknesses: ['Indecisive', 'Avoids confrontations', 'Will carry a grudge', 'Self-pity'],
        },
        rulingPlanet: 'Venus',
        element: 'Air',
        symbolism: "The Scales, the only inanimate object in the zodiac, represent balance, justice, and harmony. Their core function is to weigh and measure, signifying Libra's quest for fairness and equilibrium in all things. The glyph ♎︎ depicts the setting sun or the yoke of the scales, symbolizing partnership and the balance between self and other. Libra energy is about creating beauty, fostering relationships, and mediating conflict.",
        compatibility: {
            love: "Gemini, Aquarius, Leo, Sagittarius",
            friendship: "Leo, Sagittarius, Aquarius"
        },
        career: ["Diplomat", "Lawyer", "Art Dealer", "Graphic Designer", "HR Manager", "Wedding Planner"],
        health: "Libra rules the kidneys, lower back, and endocrine system. Maintaining balance is key to their health, and stress can lead to lower back pain or kidney issues. They thrive on harmony, so avoiding conflict and creating a beautiful environment is crucial. Activities that promote balance, like yoga or tai chi, are particularly beneficial.",
        famousPeople: ["Will Smith", "Kim Kardashian", "John Lennon", "Serena Williams", "Vladimir Putin"],
      },
      {
        tradition: 'Babylonian',
        symbol: '𒀯𒍣𒁀𒀭𒈾',
        history: 'Known as MÚL.ZI.BA.AN.NA, "The Scales," this sign was associated with the sun god Shamash, the dispenser of divine justice. It represented truth, fairness, and the weighing of deeds.',
        traits: {
            strengths: ['Just', 'Balanced', 'Sociable', 'Refined'],
            weaknesses: ['Hesitant', 'Superficial', 'People-pleasing', 'Uncommitted'],
        },
        rulingPlanet: 'Venus',
        element: 'Air',
      },
      {
        tradition: 'Vedic',
        symbol: '♎︎',
        history: 'In Vedic astrology, Libra is known as Tula (तुला). It is ruled by Shukra (Venus) and represents the lower abdomen of the cosmic being. It embodies relationships, harmony, justice, business, and agreements.',
        traits: {
            strengths: ['Charming', 'Idealistic', 'Peaceful', 'Artistic'],
            weaknesses: ['Indecisive', 'Vain', 'Codependent', 'Gullible'],
        },
        rulingPlanet: 'Venus (Shukra)',
        element: 'Air (Vayu)',
      }
    ],
  },
  {
    name: 'Scorpio',
    dateRange: 'Oct 23 - Nov 21',
    stars: [{x: 20, y: 20}, {x: 40, y: 30}, {x: 60, y: 25}, {x: 70, y: 50}, {x: 65, y: 70}, {x: 80, y: 80}],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]],
    imageUrl: 'https://source.unsplash.com/800x600/?scorpion,astrology,dark',
    planetModelUrl: `${MODEL_BASE_URL}/pluto.glb`,
    glyphModelUrl: `${MODEL_BASE_URL}/scorpio-glyph.glb`,
    symbolModelUrl: `${MODEL_BASE_URL}/scorpion.glb`,
    interpretations: [
      {
        tradition: 'Hellenistic',
        symbol: '♏',
        history: 'Scorpio, the Scorpion, comes from the myth of Orion, where a scorpion was sent to defeat the boastful hunter. This water sign is passionate, resourceful, and brave, known for its intensity and magnetic personality.',
        traits: {
          strengths: ['Resourceful', 'Brave', 'Passionate', 'A true friend'],
          weaknesses: ['Distrusting', 'Jealous', 'Secretive', 'Violent'],
        },
        rulingPlanet: 'Pluto, Mars',
        element: 'Water',
        symbolism: "The Scorpion represents transformation, power, and the mysteries of life and death. Its stinger symbolizes its ability to protect itself fiercely and penetrate to the core of any issue. The glyph ♏︎ includes the serpent's tail, representing potent life force energy and regeneration. Scorpio energy is about diving deep beneath the surface to uncover hidden truths and facilitate profound change.",
        compatibility: {
            love: "Cancer, Pisces, Virgo, Capricorn",
            friendship: "Virgo, Capricorn, Pisces"
        },
        career: ["Psychologist", "Detective", "Surgeon", "Researcher", "Financial Manager", "Forensic Scientist"],
        health: "Scorpio rules the reproductive and excretory systems. They are resilient but can hold onto emotional stress, which can affect their physical health. It is vital for them to have healthy outlets for their intense emotions. Transformative practices like intense workouts, therapy, or meditation can help them release pent-up energy and maintain their well-being.",
        famousPeople: ["Leonardo DiCaprio", "Bill Gates", "Katy Perry", "Hillary Clinton", "Ryan Gosling"],
      },
      {
        tradition: 'Babylonian',
        symbol: '𒀯𒄈𒋰',
        history: 'Known as MÚL.GIR.TAB, "The Scorpion," this constellation held significant power. It was associated with the goddess Ishara, who governed love and war, and symbolized intensity, death, and transformation.',
        traits: {
            strengths: ['Powerful', 'Penetrating', 'Determined', 'Loyal'],
            weaknesses: ['Vindictive', 'Suspicious', 'Controlling', 'Obsessive'],
        },
        rulingPlanet: 'Mars',
        element: 'Water',
      },
      {
        tradition: 'Vedic',
        symbol: '♏︎',
        history: 'In Vedic astrology, Scorpio is known as Vrischika (वृश्चिक). It is ruled by Mangala (Mars) and represents the reproductive organs of the cosmic being. It embodies transformation, secrets, intensity, and occult knowledge.',
        traits: {
            strengths: ['Magnetic', 'Courageous', 'Perceptive', 'Resilient'],
            weaknesses: ['Secretive', 'Jealous', 'Manipulative', 'Resentful'],
        },
        rulingPlanet: 'Mars (Mangala)',
        element: 'Water (Jala)',
      }
    ],
  },
  {
    name: 'Sagittarius',
    dateRange: 'Nov 22 - Dec 21',
    stars: [{x: 80, y: 20}, {x: 60, y: 40}, {x: 40, y: 30}, {x: 20, y: 50}, {x: 50, y: 60}],
    lines: [[0, 1], [1, 2], [2, 3], [1, 4], [2, 4]],
    imageUrl: 'https://source.unsplash.com/800x600/?archer,astrology,adventure',
    planetModelUrl: `${MODEL_BASE_URL}/jupiter.glb`,
    glyphModelUrl: `${MODEL_BASE_URL}/sagittarius-glyph.glb`,
    symbolModelUrl: `${MODEL_BASE_URL}/archer.glb`,
    interpretations: [
      {
        tradition: 'Hellenistic',
        symbol: '♐',
        history: 'Represented by the Archer (a centaur), Sagittarius is associated with Chiron, the wise centaur of mythology. This fire sign is driven by a quest for knowledge, travel, and truth, known for its optimism and sense of humor.',
        traits: {
          strengths: ['Generous', 'Idealistic', 'Great sense of humor', 'Philosophical'],
          weaknesses: ['Promises more than can deliver', 'Very impatient', 'Will say anything', 'Undiplomatic'],
        },
        rulingPlanet: 'Jupiter',
        element: 'Fire',
        symbolism: "The Archer, a centaur, represents the quest for knowledge, freedom, and truth. The half-human, half-horse form symbolizes the bridge between the primal and the civilized, intellect and instinct. The glyph ♐︎ is an arrow aimed high, signifying their optimistic and expansive vision. Sagittarius energy is about exploring the world, broadening horizons, and seeking meaning through philosophy and adventure.",
        compatibility: {
            love: "Aries, Leo, Libra, Aquarius",
            friendship: "Aries, Leo, Aquarius"
        },
        career: ["Professor", "Travel Blogger", "Publisher", "Philosopher", "Life Coach", "International Relations Specialist"],
        health: "Sagittarius rules the hips, thighs, and liver. Their adventurous spirit can lead to injuries from sports or travel. A love for indulgence can sometimes put stress on the liver. Maintaining an active lifestyle is natural for them, and they benefit from outdoor activities that satisfy their need for freedom. Balancing their optimism with moderation is key to long-term health.",
        famousPeople: ["Taylor Swift", "Brad Pitt", "Jay-Z", "Miley Cyrus", "Steven Spielberg"],
      },
      {
        tradition: 'Babylonian',
        symbol: '𒀯𒉺𒉋𒊕',
        history: 'Known as MÚL.PA.BIL.SAG, representing a centaur-like god with wings and two heads (one human, one panther). As a fierce archer, Pabilsag was a guardian figure, associated with travel, warfare, and foreign lands.',
        traits: {
            strengths: ['Adventurous', 'Wise', 'Independent', 'Protective'],
            weaknesses: ['Reckless', 'Restless', 'Argumentative', 'Uncommitted'],
        },
        rulingPlanet: 'Jupiter',
        element: 'Fire',
      },
      {
        tradition: 'Vedic',
        symbol: '♐︎',
        history: 'In Vedic astrology, Sagittarius is known as Dhanu (धनु). It is ruled by Guru (Jupiter) and represents the thighs of the cosmic being. It embodies philosophy, higher learning, law, travel, and optimism.',
        traits: {
            strengths: ['Honest', 'Enthusiastic', 'Spiritual', 'Knowledge-seeking'],
            weaknesses: ['Blunt', 'Careless', 'Over-confident', 'Preachy'],
        },
        rulingPlanet: 'Jupiter (Guru)',
        element: 'Fire (Tejas)',
      }
    ],
  },
  {
    name: 'Capricorn',
    dateRange: 'Dec 22 - Jan 19',
    stars: [{x: 20, y: 60}, {x: 40, y: 70}, {x: 60, y: 50}, {x: 80, y: 40}, {x: 70, y: 20}],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4]],
    imageUrl: 'https://source.unsplash.com/800x600/?sea-goat,mountain,astrology',
    planetModelUrl: `${MODEL_BASE_URL}/saturn.glb`,
    glyphModelUrl: `${MODEL_BASE_URL}/capricorn-glyph.glb`,
    symbolModelUrl: `${MODEL_BASE_URL}/sea-goat.glb`,
    interpretations: [
      {
        tradition: 'Hellenistic',
        symbol: '♑',
        history: 'Capricorn is depicted as the mythical Sea-Goat, a creature from Babylonian mythology. This earth sign is defined by its ambition, discipline, and practicality, often climbing the ladder of success with patience and responsibility.',
        traits: {
          strengths: ['Responsible', 'Disciplined', 'Self-control', 'Good manager'],
          weaknesses: ['Know-it-all', 'Unforgiving', 'Condescending', 'Expecting the worst'],
        },
        rulingPlanet: 'Saturn',
        element: 'Earth',
        symbolism: "The Sea-Goat represents ambition, discipline, and the ability to navigate both the material and emotional realms. The goat half climbs the highest mountains of achievement, while the fish tail navigates the deep waters of intuition and the subconscious. The glyph ♑︎ combines the goat's horn and the fish's tail, symbolizing their unique blend of practicality and wisdom. Capricorn energy is about building enduring structures and achieving mastery over time.",
        compatibility: {
            love: "Taurus, Virgo, Scorpio, Pisces",
            friendship: "Scorpio, Pisces, Taurus"
        },
        career: ["CEO", "Architect", "Politician", "Engineer", "Project Manager", "Financial Planner"],
        health: "Capricorn rules the bones, joints, and teeth, particularly the knees. They can be prone to stiffness, arthritis, and dental issues. Their disciplined nature can sometimes lead them to push their bodies too hard. It's important for them to incorporate flexibility training, like stretching or yoga, and to support their skeletal system with nutrients like calcium and vitamin D.",
        famousPeople: ["LeBron James", "Michelle Obama", "Jeff Bezos", "Kate Middleton", "Denzel Washington"],
      },
      {
        tradition: 'Babylonian',
        symbol: '𒀯𒋦𒄩',
        history: 'Known as MÚL.SUḪUR.MÁŠ, "The Goat-Fish," this is one of the oldest zodiacal constellations. It was associated with the god Ea (Enki), a deity of wisdom, magic, and creation who lived in the waters beneath the earth.',
        traits: {
            strengths: ['Ambitious', 'Wise', 'Prudent', 'Resourceful'],
            weaknesses: ['Pessimistic', 'Rigid', 'Cynical', 'Overly serious'],
        },
        rulingPlanet: 'Saturn',
        element: 'Earth',
      },
      {
        tradition: 'Vedic',
        symbol: '♑︎',
        history: 'In Vedic astrology, Capricorn is known as Makara (मकर). It is ruled by Shani (Saturn) and represents the knees of the cosmic being. It symbolizes discipline, structure, career, ambition, and public life.',
        traits: {
            strengths: ['Patient', 'Hardworking', 'Practical', 'Organized'],
            weaknesses: ['Melancholy', 'Distrustful', 'Materialistic', 'Inflexible'],
        },
        rulingPlanet: 'Saturn (Shani)',
        element: 'Earth (Prithvi)',
      }
    ],
  },
  {
    name: 'Aquarius',
    dateRange: 'Jan 20 - Feb 18',
    stars: [{x: 20, y: 40}, {x: 40, y: 50}, {x: 60, y: 30}, {x: 80, y: 50}, {x: 30, y: 70}, {x: 70, y: 70}],
    lines: [[0, 1], [1, 2], [2, 3], [1, 4], [2, 5]],
    imageUrl: 'https://source.unsplash.com/800x600/?water-bearer,stars,astrology',
    planetModelUrl: `${MODEL_BASE_URL}/uranus.glb`,
    glyphModelUrl: `${MODEL_BASE_URL}/aquarius-glyph.glb`,
    symbolModelUrl: `${MODEL_BASE_URL}/water-bearer.glb`,
    interpretations: [
      {
        tradition: 'Hellenistic',
        symbol: '♒',
        history: 'Aquarius, the Water Bearer, is often associated with Ganymede from Greek mythology, who poured nectar for the gods. This air sign is known for being progressive, independent, and humanitarian, often ahead of its time.',
        traits: {
          strengths: ['Progressive', 'Original', 'Independent', 'Humanitarian'],
          weaknesses: ['Runs from emotional expression', 'Temperamental', 'Uncompromising', 'Aloof'],
        },
        rulingPlanet: 'Uranus, Saturn',
        element: 'Air',
        symbolism: "The Water Bearer represents humanitarianism, innovation, and the flow of collective consciousness. They pour the waters of knowledge onto humanity, symbolizing their desire to uplift society. The glyph ♒︎ represents waves of water or electricity, signifying their connection to both universal energy and technological advancement. Aquarius energy is about social progress, intellectual breakthroughs, and celebrating individuality within the group.",
        compatibility: {
            love: "Gemini, Libra, Aries, Sagittarius",
            friendship: "Aries, Sagittarius, Gemini"
        },
        career: ["Scientist", "Social Activist", "Inventor", "Futurist", "Software Engineer", "Non-Profit Director"],
        health: "Aquarius rules the circulatory system and the ankles. This can lead to issues with circulation or sprained ankles. Their highly active minds need outlets to prevent nervous tension. They benefit from unconventional forms of exercise and group activities that align with their social nature. Staying grounded through practices like walking in nature can help balance their airy energy.",
        famousPeople: ["Oprah Winfrey", "Harry Styles", "Jennifer Aniston", "Michael Jordan", "Cristiano Ronaldo"],
      },
      {
        tradition: 'Babylonian',
        symbol: '𒀯𒄖𒆷',
        history: 'Known as MÚL.GU.LA, "The Great One," and depicted a man pouring water from a vase. This constellation was associated with the god Ea and represented the beneficial flooding of the rivers, bringing life and abundance to the community.',
        traits: {
            strengths: ['Communal', 'Innovative', 'Intelligent', 'Far-sighted'],
            weaknesses: ['Detached', 'Rebellious', 'Unpredictable', 'Stubbornly ideological'],
        },
        rulingPlanet: 'Saturn',
        element: 'Air',
      },
      {
        tradition: 'Vedic',
        symbol: '♒︎',
        history: 'In Vedic astrology, Aquarius is known as Kumbha (कुम्भ). It is ruled by Shani (Saturn) and represents the calves of the cosmic being. It embodies humanitarianism, social networks, large gains, and eccentricity.',
        traits: {
            strengths: ['Visionary', 'Altruistic', 'Socially conscious', 'Scientific'],
            weaknesses: ['Impersonal', 'Erratic', 'Fixed in opinion', 'Emotionally distant'],
        },
        rulingPlanet: 'Saturn (Shani)',
        element: 'Air (Vayu)',
      }
    ],
  },
  {
    name: 'Pisces',
    dateRange: 'Feb 19 - Mar 20',
    stars: [{x: 20, y: 50}, {x: 40, y: 30}, {x: 50, y: 50}, {x: 60, y: 70}, {x: 80, y: 60}],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4]],
    imageUrl: 'https://source.unsplash.com/800x600/?two-fish,ocean,astrology',
    planetModelUrl: `${MODEL_BASE_URL}/neptune.glb`,
    glyphModelUrl: `${MODEL_BASE_URL}/pisces-glyph.glb`,
    symbolModelUrl: `${MODEL_BASE_URL}/two-fish.glb`,
    interpretations: [
      {
        tradition: 'Hellenistic',
        symbol: '♓',
        history: 'Pisces is represented by two fish swimming in opposite directions, tied together. The myth involves Aphrodite and Eros transforming into fish to escape the monster Typhon. This water sign is compassionate, artistic, and deeply intuitive.',
        traits: {
          strengths: ['Compassionate', 'Artistic', 'Intuitive', 'Wise'],
          weaknesses: ['Fearful', 'Overly trusting', 'Sad', 'Desire to escape reality'],
        },
        rulingPlanet: 'Neptune, Jupiter',
        element: 'Water',
        symbolism: "The Two Fish, swimming in opposite directions but bound by a cord, represent the duality of spirit and matter, fantasy and reality. This symbolizes their connection to both the conscious and unconscious realms. The glyph ♓︎ depicts the two fish, representing their empathetic nature and ability to flow with the currents of life. Pisces energy is about compassion, intuition, and dissolving boundaries to connect with the universal whole.",
        compatibility: {
            love: "Cancer, Scorpio, Taurus, Capricorn",
            friendship: "Taurus, Cancer, Capricorn"
        },
        career: ["Artist", "Healer", "Musician", "Psychic", "Filmmaker", "Veterinarian"],
        health: "Pisces rules the feet and the lymphatic system. They can be prone to foot problems and a sensitive immune system. As they are highly empathetic, they can absorb the energies of others, which can be draining. It's crucial for them to practice energetic cleansing and grounding. Water-based activities like swimming, as well as creative outlets like painting or music, are deeply restorative for them.",
        famousPeople: ["Rihanna", "Albert Einstein", "Steve Jobs", "Justin Bieber", "Millie Bobby Brown"],
      },
      {
        tradition: 'Babylonian',
        symbol: '𒀯𒈨',
        history: 'Known as MÚL.ZIB.ME, "The Tails," representing two fish joined by a cord. This constellation marked the end of the agricultural year and was associated with the goddess Anunitum. It symbolized endings, the subconscious, and hidden realms.',
        traits: {
            strengths: ['Imaginative', 'Empathetic', 'Spiritual', 'Adaptable'],
            weaknesses: ['Escapist', 'Vague', 'Easily led', 'Pessimistic'],
        },
        rulingPlanet: 'Jupiter',
        element: 'Water',
      },
      {
        tradition: 'Vedic',
        symbol: '♓︎',
        history: 'In Vedic astrology, Pisces is known as Meena (मीन). It is ruled by Guru (Jupiter) and represents the feet of the cosmic being. It embodies spirituality, intuition, imagination, sacrifice, and moksha (liberation from the cycle of rebirth).',
        traits: {
            strengths: ['Selfless', 'Charitable', 'Mystical', 'Gentle'],
            weaknesses: ['Impractical', 'Confused', 'Victim-minded', 'Lacks boundaries'],
        },
        rulingPlanet: 'Jupiter (Guru)',
        element: 'Water (Jala)',
      }
    ],
  }
];

const RIDER_WAITE_MAJOR_ARCANA: TarotCard[] = [
    { name: 'The Fool', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/RWS_Tarot_00_Fool.jpg/399px-RWS_Tarot_00_Fool.jpg', description: 'New beginnings, innocence, spontaneity, a free spirit.' },
    { name: 'The Magician', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/RWS_Tarot_01_Magician.jpg/399px-RWS_Tarot_01_Magician.jpg', description: 'Manifestation, resourcefulness, power, inspired action.' },
    { name: 'The High Priestess', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/RWS_Tarot_02_High_Priestess.jpg/399px-RWS_Tarot_02_High_Priestess.jpg', description: 'Intuition, sacred knowledge, divine feminine, the subconscious mind.' },
    { name: 'The Empress', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/RWS_Tarot_03_Empress.jpg/399px-RWS_Tarot_03_Empress.jpg', description: 'Femininity, beauty, nature, nurturing, abundance.' },
    { name: 'The Emperor', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/RWS_Tarot_04_Emperor.jpg/399px-RWS_Tarot_04_Emperor.jpg', description: 'Authority, establishment, structure, a father figure.' },
    { name: 'The Hierophant', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/RWS_Tarot_05_Hierophant.jpg/399px-RWS_Tarot_05_Hierophant.jpg', description: 'Spiritual wisdom, religious beliefs, conformity, tradition.' },
    { name: 'The Lovers', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/RWS_Tarot_06_Lovers.jpg/399px-RWS_Tarot_06_Lovers.jpg', description: 'Love, harmony, relationships, values alignment, choices.' },
    { name: 'The Chariot', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/RWS_Tarot_07_Chariot.jpg/399px-RWS_Tarot_07_Chariot.jpg', description: 'Control, willpower, success, action, determination.' },
    { name: 'Strength', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/RWS_Tarot_08_Strength.jpg/399px-RWS_Tarot_08_Strength.jpg', description: 'Courage, persuasion, influence, compassion.' },
    { name: 'The Hermit', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/RWS_Tarot_09_Hermit.jpg/399px-RWS_Tarot_09_Hermit.jpg', description: 'Soul-searching, introspection, being alone, inner guidance.' },
    { name: 'Wheel of Fortune', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/RWS_Tarot_10_Wheel_of_Fortune.jpg/399px-RWS_Tarot_10_Wheel_of_Fortune.jpg', description: 'Good luck, karma, life cycles, destiny, a turning point.' },
    { name: 'Justice', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/RWS_Tarot_11_Justice.jpg/399px-RWS_Tarot_11_Justice.jpg', description: 'Fairness, truth, cause and effect, law.' },
    { name: 'The Hanged Man', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/RWS_Tarot_12_Hanged_Man.jpg/399px-RWS_Tarot_12_Hanged_Man.jpg', description: 'Pause, surrender, letting go, new perspectives.' },
    { name: 'Death', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/RWS_Tarot_13_Death.jpg/399px-RWS_Tarot_13_Death.jpg', description: 'Endings, change, transformation, transition.' },
    { name: 'Temperance', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/RWS_Tarot_14_Temperance.jpg/399px-RWS_Tarot_14_Temperance.jpg', description: 'Balance, moderation, patience, purpose.' },
    { name: 'The Devil', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/RWS_Tarot_15_Devil.jpg/399px-RWS_Tarot_15_Devil.jpg', description: 'Shadow self, attachment, addiction, restriction, sexuality.' },
    { name: 'The Tower', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/RWS_Tarot_16_Tower.jpg/399px-RWS_Tarot_16_Tower.jpg', description: 'Sudden change, upheaval, chaos, revelation, awakening.' },
    { name: 'The Star', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/RWS_Tarot_17_Star.jpg/399px-RWS_Tarot_17_Star.jpg', description: 'Hope, faith, purpose, renewal, spirituality.' },
    { name: 'The Moon', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/RWS_Tarot_18_Moon.jpg/399px-RWS_Tarot_18_Moon.jpg', description: 'Illusion, fear, anxiety, subconscious, intuition.' },
    { name: 'The Sun', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/RWS_Tarot_19_Sun.jpg/399px-RWS_Tarot_19_Sun.jpg', description: 'Positivity, fun, warmth, success, vitality.' },
    { name: 'Judgement', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/RWS_Tarot_20_Judgement.jpg/399px-RWS_Tarot_20_Judgement.jpg', description: 'Rebirth, inner calling, absolution, awakening.' },
    { name: 'The World', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/RWS_Tarot_21_World.jpg/399px-RWS_Tarot_21_World.jpg', description: 'Completion, integration, accomplishment, travel.' },
];

const MARSEILLE_MAJOR_ARCANA: TarotCard[] = [
    { name: 'Le Mat (The Fool)', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Marseille_Jean_Dodal_Le_Mat.jpg/399px-Marseille_Jean_Dodal_Le_Mat.jpg', description: 'Folly, mania, extravagance, intoxication, madness.' },
    { name: 'Le Bateleur (The Magician)', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Marseille_Jean_Dodal_Le_Bateleur.jpg/399px-Marseille_Jean_Dodal_Le_Bateleur.jpg', description: 'Skill, diplomacy, address, subtlety, willpower.' },
    { name: 'La Papesse (The High Priestess)', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Marseille_Jean_Dodal_La_Papesse.jpg/399px-Marseille_Jean_Dodal_La_Papesse.jpg', description: 'Secrets, mystery, the future as yet unrevealed, silence.' },
    { name: 'L\'Impératrice (The Empress)', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Marseille_Jean_Dodal_L%27Imp%C3%A9ratrice.jpg/399px-Marseille_Jean_Dodal_L%27Imp%C3%A9ratrice.jpg', description: 'Fruitfulness, action, initiative, length of days.' },
    { name: 'L\'Empereur (The Emperor)', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Marseille_Jean_Dodal_L%27Empereur.jpg/399px-Marseille_Jean_Dodal_L%27Empereur.jpg', description: 'Stability, power, protection, a great person.' },
    { name: 'Le Pape (The Hierophant)', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Marseille_Jean_Dodal_Le_Pape.jpg/399px-Marseille_Jean_Dodal_Le_Pape.jpg', description: 'Marriage alliance, captivity, servitude, mercy and goodness.' },
    { name: 'L\'Amoureux (The Lovers)', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Marseille_Jean_Dodal_L%27Amoureux.jpg/399px-Marseille_Jean_Dodal_L%27Amoureux.jpg', description: 'Attraction, love, beauty, trials overcome.' },
    { name: 'Le Chariot (The Chariot)', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Marseille_Jean_Dodal_Le_Chariot.jpg/399px-Marseille_Jean_Dodal_Le_Chariot.jpg', description: 'Providence, war, triumph, presumption, vengeance.' },
    { name: 'La Justice (Justice)', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Marseille_Jean_Dodal_La_Justice.jpg/399px-Marseille_Jean_Dodal_La_Justice.jpg', description: 'Equity, rightness, probity, executive.' },
    { name: 'L\'Hermite (The Hermit)', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Marseille_Jean_Dodal_L%27Hermite.jpg/399px-Marseille_Jean_Dodal_L%27Hermite.jpg', description: 'Prudence, treason, dissimulation, roguery, corruption.' },
    { name: 'La Roue de Fortune (Wheel of Fortune)', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Marseille_Jean_Dodal_La_Roue_de_Fortune.jpg/399px-Marseille_Jean_Dodal_La_Roue_de_Fortune.jpg', description: 'Destiny, fortune, success, elevation, luck.' },
    { name: 'La Force (Strength)', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Marseille_Jean_Dodal_La_Force.jpg/399px-Marseille_Jean_Dodal_La_Force.jpg', description: 'Power, energy, action, courage, magnanimity.' },
    { name: 'Le Pendu (The Hanged Man)', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Marseille_Jean_Dodal_Le_Pendu.jpg/399px-Marseille_Jean_Dodal_Le_Pendu.jpg', description: 'Wisdom, trials, circumspection, discernment, sacrifice.' },
    { name: 'L\'Arcane sans nom (Death)', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Marseille_Jean_Dodal_L%27Arcane_sans_nom.jpg/399px-Marseille_Jean_Dodal_L%27Arcane_sans_nom.jpg', description: 'End, failure, lethargy, petrification, sleep.' },
    { name: 'Tempérance (Temperance)', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Marseille_Jean_Dodal_Temp%C3%A9rance.jpg/399px-Marseille_Jean_Dodal_Temp%C3%A9rance.jpg', description: 'Economy, moderation, frugality, management.' },
    { name: 'Le Diable (The Devil)', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Marseille_Jean_Dodal_Le_Diable.jpg/399px-Marseille_Jean_Dodal_Le_Diable.jpg', description: 'Ravage, violence, vehemence, extraordinary efforts, fatality.' },
    { name: 'La Maison Dieu (The Tower)', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Marseille_Jean_Dodal_La_Maison_Dieu.jpg/399px-Marseille_Jean_Dodal_La_Maison_Dieu.jpg', description: 'Misery, distress, ruin, indigence, adversity.' },
    { name: 'L\'Étoile (The Star)', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Marseille_Jean_Dodal_L%27%C3%89toile.jpg/399px-Marseille_Jean_Dodal_L%27%C3%89toile.jpg', description: 'Loss, theft, privation, abandonment, hope.' },
    { name: 'La Lune (The Moon)', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Marseille_Jean_Dodal_La_Lune.jpg/399px-Marseille_Jean_Dodal_La_Lune.jpg', description: 'Hidden enemies, danger, calumny, darkness, terror.' },
    { name: 'Le Soleil (The Sun)', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Marseille_Jean_Dodal_Le_Soleil.jpg/399px-Marseille_Jean_Dodal_Le_Soleil.jpg', description: 'Material happiness, fortunate marriage, contentment.' },
    { name: 'Le Jugement (Judgement)', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Marseille_Jean_Dodal_Le_Jugement.jpg/399px-Marseille_Jean_Dodal_Le_Jugement.jpg', description: 'Change of position, renewal, outcome.' },
    { name: 'Le Monde (The World)', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Marseille_Jean_Dodal_Le_Monde.jpg/399px-Marseille_Jean_Dodal_Le_Monde.jpg', description: 'Assured success, route, voyage, emigration, flight.' },
];

const createPlayingCards = (): TarotCard[] => {
    const suits = ['Hearts', 'Diamonds', 'Clubs', 'Spades'];
    const ranks = ['Ace', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'Jack', 'Queen', 'King'];
    const suitMeanings = {
        Hearts: 'Love, emotions, relationships, and creativity.',
        Diamonds: 'Material world, finances, career, and security.',
        Clubs: 'Action, ambition, communication, and intellect.',
        Spades: 'Challenges, transformation, power, and truth.',
    };
    
    return suits.flatMap(suit => 
        ranks.map(rank => ({
            name: `${rank} of ${suit}`,
            imageUrl: '', // Will be rendered via component, not an image file
            description: `A card of ${suit.toLowerCase()}, representing ${suitMeanings[suit as keyof typeof suitMeanings]}`
        }))
    );
};

const PLAYING_CARDS_DECK: TarotCard[] = createPlayingCards();

export const TAROT_DECKS: TarotDeck[] = [
    {
        name: "Rider-Waite-Smith",
        type: 'rider-waite',
        description: "The classic 1909 deck, known for its iconic imagery and rich symbolism. The foundation for most modern tarot practices.",
        cards: RIDER_WAITE_MAJOR_ARCANA
    },
    {
        name: "Tarot de Marseille",
        type: 'marseille',
        description: "A historical pattern of tarot card dating from the 17th century. Known for its distinct, woodcut-style artwork.",
        cards: MARSEILLE_MAJOR_ARCANA
    },
    {
        name: "Playing Cards",
        type: 'playing-cards',
        description: "Learn the art of cartomancy by using a standard 52-card deck for divination. Each suit and number holds a unique meaning.",
        cards: PLAYING_CARDS_DECK
    }
];

export const TAROT_DATA: TarotCard[] = RIDER_WAITE_MAJOR_ARCANA;

export const RUNE_DATA: Rune[] = [
    { name: 'Fehu', symbol: 'ᚠ', keyword: 'Wealth, Abundance, Prosperity' },
    { name: 'Uruz', symbol: 'ᚢ', keyword: 'Strength, Vigor, Health' },
    { name: 'Thurisaz', symbol: 'ᚦ', keyword: 'Protection, Conflict, Thorn' },
    { name: 'Ansuz', symbol: 'ᚨ', keyword: 'Communication, Wisdom, Divine' },
    { name: 'Raidho', symbol: 'ᚱ', keyword: 'Journey, Travel, Progress' },
    { name: 'Kenaz', symbol: 'ᚲ', keyword: 'Knowledge, Illumination, Torch' },
    { name: 'Gebo', symbol: 'ᚷ', keyword: 'Gifts, Partnership, Generosity' },
    { name: 'Wunjo', symbol: 'ᚹ', keyword: 'Joy, Harmony, Fellowship' },
    { name: 'Hagalaz', symbol: 'ᚺ', keyword: 'Disruption, Change, Hail' },
    { name: 'Nauthiz', symbol: 'ᚾ', keyword: 'Need, Constraint, Necessity' },
    { name: 'Isa', symbol: 'ᛁ', keyword: 'Stillness, Standstill, Ice' },
    { name: 'Jera', symbol: 'ᛃ', keyword: 'Harvest, Cycles, Year' },
    { name: 'Eihwaz', symbol: 'ᛇ', keyword: 'Endurance, Yew Tree, Defense' },
    { name: 'Perthro', symbol: 'ᛈ', keyword: 'Mystery, Fate, Chance' },
    { name: 'Algiz', symbol: 'ᛉ', keyword: 'Protection, Higher Self, Elk' },
    { name: 'Sowilo', symbol: 'ᛊ', keyword: 'Success, Vitality, The Sun' },
    { name: 'Tiwaz', symbol: 'ᛏ', keyword: 'Justice, Honor, Leadership' },
    { name: 'Berkano', symbol: 'ᛒ', keyword: 'New Beginnings, Growth, Birch' },
    { name: 'Ehwaz', symbol: 'ᛖ', keyword: 'Movement, Partnership, Horse' },
    { name: 'Mannaz', symbol: 'ᛗ', keyword: 'Humanity, Self, Community' },
    { name: 'Laguz', symbol: 'ᛚ', keyword: 'Intuition, Flow, Water' },
    { name: 'Ingwaz', symbol: 'ᛜ', keyword: 'Fertility, True Love, New Phase' },
    { name: 'Dagaz', symbol: 'ᛞ', keyword: 'Breakthrough, Awakening, Day' },
    { name: 'Othala', symbol: 'ᛟ', keyword: 'Heritage, Home, Legacy' },
];


export const ENCYCLOPEDIA_DATA: EncyclopediaTopic[] = [
    {
        title: 'The Elements',
        content: `Astrology's four elements—Fire, Earth, Air, and Water—are the fundamental building blocks of the zodiac. They represent core energies and temperaments that shape our personalities. Each element has three signs, each expressing the element's qualities in a unique way.<br/><br/><strong>🔥 Fire Signs (Aries, Leo, Sagittarius)</strong><br/>The fire signs are spontaneous, reactive, and assertive. They are forces of creation and passion, driven by a desire to express themselves and make an impact on the world.<ul><li class="ml-4 list-disc"><strong>Nature:</strong> Passionate, energetic, enthusiastic, and courageous.</li><li class="ml-4 list-disc"><strong>In balance:</strong> They are inspiring, confident leaders who radiate warmth.</li><li class="ml-4 list-disc"><strong>Out of balance:</strong> They can be egoistic, impatient, and quick to anger.</li></ul><br/><strong>🌍 Earth Signs (Taurus, Virgo, Capricorn)</strong><br/>The earth signs are grounded, practical, and dependable. They are the builders and producers of the zodiac, focused on the material world, security, and creating tangible results.<ul><li class="ml-4 list-disc"><strong>Nature:</strong> Practical, stable, patient, and sensual.</li><li class="ml-4 list-disc"><strong>In balance:</strong> They are reliable, hardworking, and have a deep appreciation for life's comforts.</li><li class="ml-4 list-disc"><strong>Out of balance:</strong> They can become stubborn, materialistic, or overly cautious.</li></ul><br/><strong>💨 Air Signs (Gemini, Libra, Aquarius)</strong><br/>The air signs are the intellectuals and communicators of the zodiac. They are concerned with ideas, theories, and the flow of information, connecting the world through thought and social interaction.<ul><li class="ml-4 list-disc"><strong>Nature:</strong> Intellectual, social, communicative, and analytical.</li><li class="ml-4 list-disc"><strong>In balance:</strong> They are objective, fair-minded, and masters of language and relationships.</li><li class="ml-4 list-disc"><strong>Out of balance:</strong> They can be detached, indecisive, or lost in theory without action.</li></ul><br/><strong>💧 Water Signs (Cancer, Scorpio, Pisces)</strong><br/>The water signs are the emotional and intuitive heart of the zodiac. They operate from a place of feeling and are deeply connected to the subconscious, memory, and the collective human experience.<ul><li class="ml-4 list-disc"><strong>Nature:</strong> Intuitive, emotional, compassionate, and imaginative.</li><li class="ml-4 list-disc"><strong>In balance:</strong> They are nurturing, empathetic, and possess profound psychic depth.</li><li class="ml-4 list-disc"><strong>Out of balance:</strong> They can be moody, overly sensitive, or prone to absorbing others' negative energy.</li></ul>`
    },
    {
        title: 'The Qualities',
        content: `The three qualities, or "modalities," describe how the signs interact with the world and express their elemental energy. They are linked to the changing of the seasons: Cardinal signs begin them, Fixed signs sustain them, and Mutable signs conclude them.<br/><br/><strong>🚀 Cardinal Signs (Aries, Cancer, Libra, Capricorn)</strong><br/>These signs are the initiators and pioneers. They kick off each of the four seasons, bringing new energy and a desire to start projects and lead the way.<ul><li class="ml-4 list-disc"><strong>Role:</strong> To initiate and begin.</li><li class="ml-4 list-disc"><strong>Traits:</strong> Ambitious, enterprising, and action-oriented. They are natural leaders who are not afraid to forge new paths.</li><li class="ml-4 list-disc"><strong>Challenge:</strong> Sometimes they can have trouble with follow-through, as their excitement is in the beginning, not the middle.</li></ul><br/><strong>🏛️ Fixed Signs (Taurus, Leo, Scorpio, Aquarius)</strong><br/>These signs are the stabilizers and preservers. Occurring in the middle of each season, they possess the stamina and focus to see things through to completion.<ul><li class="ml-4 list-disc"><strong>Role:</strong> To sustain and build.</li><li class="ml-4 list-disc"><strong>Traits:</strong> Determined, persistent, and reliable. They are loyal and steadfast, providing a solid foundation for any endeavor.</li><li class="ml-4 list-disc"><strong>Challenge:</strong> Their great strength can become a weakness if it turns into stubbornness or resistance to necessary change.</li></ul><br/><strong>🌿 Mutable Signs (Gemini, Virgo, Sagittarius, Pisces)</strong><br/>These signs are the adapters and communicators. They arrive at the end of each season, preparing for the transition to the next. They are flexible and understand the art of change.<ul><li class="ml-4 list-disc"><strong>Role:</strong> To adapt and transition.</li><li class="ml-4 list-disc"><strong>Traits:</strong> Flexible, versatile, and resourceful. They can see situations from many angles and easily adjust to new circumstances.</li><li class="ml-4 list-disc"><strong>Challenge:</strong> Their adaptability can sometimes lead to being inconsistent, indecisive, or scattered.</li></ul>`
    },
    {
        title: 'The Planets',
        content: `In astrology, each zodiac sign is "ruled" by a planet or luminary (the Sun and Moon). This celestial body is the sign's main energetic influence, shaping its motivations and character. The planets represent different drives or functions within our psyche.<br/><br/><strong>☀️ The Sun (Rules Leo):</strong> Represents the core self, ego, consciousness, and vitality. It's your identity and life's purpose.<br/><strong>🌙 The Moon (Rules Cancer):</strong> Governs emotions, instincts, habits, and the subconscious. It represents your inner world and what you need to feel secure.<br/><strong>🧠 Mercury (Rules Gemini & Virgo):</strong> The planet of communication, intellect, logic, and reasoning. It dictates how you think, speak, and process information.<br/><strong>💖 Venus (Rules Taurus & Libra):</strong> Represents love, beauty, attraction, pleasure, and finances. It influences your romantic relationships and your appreciation for art and harmony.<br/><strong>⚔️ Mars (Rules Aries, traditionally Scorpio):</strong> The planet of action, desire, energy, and aggression. It's your drive, your passion, and how you assert yourself.<br/><strong>✨ Jupiter (Rules Sagittarius, traditionally Pisces):</strong> Represents growth, expansion, luck, optimism, and higher learning. It's where you seek knowledge and find abundance.<br/><strong>🪐 Saturn (Rules Capricorn, traditionally Aquarius):</strong> The planet of structure, discipline, responsibility, and karma. It teaches life's lessons and represents our limitations and ambitions.<br/><strong>⚡ Uranus (Rules Aquarius):</strong> Governs innovation, rebellion, sudden change, and humanitarianism. It's the "Great Awakener," bringing unexpected shifts.<br/><strong>🌊 Neptune (Rules Pisces):</strong> Represents dreams, intuition, spirituality, illusion, and compassion. It dissolves boundaries between reality and imagination.<br/><strong>⚫ Pluto (Rules Scorpio):</strong> The planet of transformation, power, death, and rebirth. It governs the subconscious depths and brings intense, evolutionary change.`
    },
    {
        title: 'The 12 Houses',
        content: `The birth chart is a snapshot of the heavens at your moment of birth, divided into 12 segments called houses. Each house represents a specific area of life. The planets in your chart fall into these houses, showing where their energies will most actively play out.<br/><br/><strong>1st House (House of Self):</strong> Your identity, personality, appearance, and the way you project yourself to the world. It begins with the Ascendant or Rising Sign.<br/><strong>2nd House (House of Possessions):</strong> Relates to your personal finances, material assets, values, and sense of self-worth.<br/><strong>3rd House (House of Communication):</strong> Governs communication, siblings, neighbors, short trips, and your immediate environment.<br/><strong>4th House (House of Home and Family):</strong> Represents your home, family, roots, ancestry, and emotional foundations. It's your private self.<br/><strong>5th House (House of Pleasure):</strong> The realm of creativity, romance, dating, children, fun, and self-expression.<br/><strong>6th House (House of Health and Service):</strong> Relates to daily routines, work, health, wellness, and acts of service to others.<br/><strong>7th House (House of Partnerships):</strong> Governs serious relationships, including marriage, business partnerships, and contracts. It describes what you seek in a partner.<br/><strong>8th House (House of Transformation):</strong> Deals with shared resources, intimacy, death, rebirth, and profound psychological change. It's a house of secrets.<br/><strong>9th House (House of Philosophy):</strong> The realm of higher education, long-distance travel, philosophy, belief systems, and personal growth.<br/><strong>10th House (House of Career):</strong> Represents your public life, career, reputation, ambitions, and your contribution to society. It's the highest point in the chart.<br/><strong>11th House (House of Friendships):</strong> Governs friendships, groups, communities, hopes, and wishes for the future. It's your social network.<br/><strong>12th House (House of the Unconscious):</strong> The realm of secrets, spirituality, karma, self-undoing, and the subconscious mind. It's what is hidden from view.`
    }
];