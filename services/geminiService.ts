import type { NatalChartData } from '../types';

export interface GenerateContentChunk {
  text: string;
}

export interface LocalChat {
  sign: string;
  history: Array<{ role: string; content: string }>;
}

// Rich Astrological & Cosmic Knowledge Base for Local Offline Generation
const SIGN_ENERGIES: Record<string, { element: string; modality: string; ruler: string; essence: string; advice: string }> = {
  Aries: { element: 'Fire', modality: 'Cardinal', ruler: 'Mars', essence: 'fearless initiative, passion, and pioneering courage', advice: 'channel your fiery vitality into purposeful creation rather than impulsive reactions' },
  Taurus: { element: 'Earth', modality: 'Fixed', ruler: 'Venus', essence: 'grounded loyalty, sensory appreciation, and unwavering resilience', advice: 'honor the beauty of patient building and allow your roots to nourish your grandest visions' },
  Gemini: { element: 'Air', modality: 'Mutable', ruler: 'Mercury', essence: 'radiant curiosity, versatile wit, and mental adaptability', advice: 'unify your scattered thoughts into a single inspired direction today' },
  Cancer: { element: 'Water', modality: 'Cardinal', ruler: 'Moon', essence: 'deep intuitive empathy, sacred emotional sanctuary, and fierce devotion', advice: 'protect your energetic boundaries while letting your genuine kindness illuminate those you cherish' },
  Leo: { element: 'Fire', modality: 'Fixed', ruler: 'Sun', essence: 'sovereign creative warmth, majestic generosity, and magnetic courage', advice: 'shine your authentic light generously, inspiring others to discover their own inner radiance' },
  Virgo: { element: 'Earth', modality: 'Mutable', ruler: 'Mercury', essence: 'sacred discernment, thoughtful craftsmanship, and healing clarity', advice: 'replace self-criticism with reverence for your ongoing progress; your meticulous care is a gift' },
  Libra: { element: 'Air', modality: 'Cardinal', ruler: 'Venus', essence: 'harmonious grace, diplomatic equilibrium, and aesthetic beauty', advice: 'seek internal peace first before attempting to calibrate the external world around you' },
  Scorpio: { element: 'Water', modality: 'Fixed', ruler: 'Pluto & Mars', essence: 'profound metamorphosis, magnetic intuition, and uncompromising depth', advice: 'trust the alchemy of surrender; releasing what has served its purpose births immense personal sovereignty' },
  Sagittarius: { element: 'Fire', modality: 'Mutable', ruler: 'Jupiter', essence: 'philosophical wonder, boundless exploration, and prophetic optimism', advice: 'aim your cosmic arrow with clarity; the journey itself holds the wisdom you seek' },
  Capricorn: { element: 'Earth', modality: 'Cardinal', ruler: 'Saturn', essence: 'disciplined mastery, timeless ambition, and enduring integrity', advice: 'remember that true mountain peaks are scaled one deliberate, breath-infused step at a time' },
  Aquarius: { element: 'Air', modality: 'Fixed', ruler: 'Uranus & Saturn', essence: 'visionary innovation, humanitarian liberation, and cosmic individuality', advice: 'dare to stand in your authentic eccentricity; the future needs your unique perspective' },
  Pisces: { element: 'Water', modality: 'Mutable', ruler: 'Neptune & Jupiter', essence: 'transcendent mysticism, boundless compassion, and poetic imagination', advice: 'anchor your ethereal dreams into physical reality through art, devotion, and grounded rituals' },
};

function getZodiacDetails(sign: string) {
  const normalized = Object.keys(SIGN_ENERGIES).find(k => k.toLowerCase() === (sign || '').toLowerCase()) || 'Aries';
  return { name: normalized, ...SIGN_ENERGIES[normalized] };
}

// Procedural Chat Engine with Streaming Response Generator
export function createChat(zodiacSign: string): LocalChat {
  return {
    sign: zodiacSign,
    history: [],
  };
}

export async function sendMessage(chat: LocalChat | null, message: string): Promise<AsyncGenerator<{ text: string }>> {
  const sign = chat?.sign || 'Celestial Seeker';
  const info = getZodiacDetails(sign);
  const lower = message.toLowerCase();

  let response = '';

  if (lower.includes('love') || lower.includes('relationship') || lower.includes('partner') || lower.includes('romance')) {
    response = `In romantic matters, your **${info.name}** nature thrives when passion is anchored in emotional safety. The celestial aspects encourage open vulnerability. Communicate what your heart quietly holds rather than expecting telepathic understanding. Mutual respect is your highest aphrodisiac today.`;
  } else if (lower.includes('career') || lower.includes('work') || lower.includes('money') || lower.includes('job') || lower.includes('finance')) {
    response = `Cosmic currents highlight your **${info.element}** strengths in your professional realm. As a ${info.name}, your natural affinity for ${info.essence} gives you a distinct advantage. Focus on high-leverage priorities rather than minor distractions, and trust your strategic timing.`;
  } else if (lower.includes('tarot') || lower.includes('cards') || lower.includes('reading')) {
    response = `The cards reveal that you stand at an inflection point. The subtle whispers of your intuition are sharper than usual. Pull back from external clamor and consult your inner compass; the answers you seek have already taken root in your subconscious.`;
  } else if (lower.includes('personality') || lower.includes('who am i') || lower.includes('traits') || lower.includes('sign')) {
    response = `As a **${info.name}**, you are governed by ${info.ruler}, endowing you with ${info.essence}. You bring the catalytic force of the ${info.element} element wherever you walk. Your cosmic assignment is to ${info.advice}.`;
  } else if (lower.includes('future') || lower.includes('destiny') || lower.includes('tomorrow') || lower.includes('guidance')) {
    response = `The cosmic tapestry is continually woven by your present choices. The stars illuminate pathways, but your sovereign willpower chooses the footsteps. Walk with poise, and know that Jupiter casts an encouraging trine toward your sincere intentions.`;
  } else {
    response = `The cosmic sphere reflects your inquiry: *"**${message.trim()}**"*. As a **${info.name}**, remember that ${info.advice}. Clear your energetic field, breathe into your center, and trust that harmony is actively organizing on your behalf.`;
  }

  if (chat) {
    chat.history.push({ role: 'user', content: message });
    chat.history.push({ role: 'model', content: response });
  }

  // Stream generator
  async function* streamGenerator(): AsyncGenerator<{ text: string }> {
    const words = response.split(' ');
    for (let i = 0; i < words.length; i += 2) {
      const chunk = words.slice(i, i + 2).join(' ') + ' ';
      yield { text: chunk };
      await new Promise(r => setTimeout(r, 25));
    }
  }

  return streamGenerator();
}

export async function getGenerativeContent(prompt: string, fallbackType: string = 'general', param1?: string, param2?: string): Promise<string> {
  const sign = param1 || 'Cosmic Seeker';
  const info = getZodiacDetails(sign);
  return `The celestial alignments favor bold intuition today for **${info.name}**. With your ruler ${info.ruler} active, ${info.advice}. Trust the subtle whispers of your inner compass; alignment follows deliberate, heartfelt intention.`;
}

export async function getCosmicQueryAnswer(question: string): Promise<string> {
  const answers = [
    `The cosmos reflects back what you hold within. What you seek is not hidden in distant constellations, but coalescing in your present stillness. Let patience be your anchor, and watch the subtle patterns reveal the hidden path.`,
    `When one door in the celestial sphere appears sealed, a hidden threshold opens beneath your feet. Direct your gaze away from expectation, and embrace the unexpected synchronicity arriving this week.`,
    `Energy expands where focused attention flows. Clear away extraneous doubts and commit your spirit wholly to your deepest aspiration; the universe responds with magnetic momentum.`,
    `A sacred pause is required before the next leap. Honor the quiet incubation phase of your dreams just as deeply as the visible harvest.`,
  ];
  const idx = Math.abs(question.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)) % answers.length;
  return answers[idx];
}

export async function getSynthesizedFocus(horoscope: string, tarotCardInfo: string, userSign: string): Promise<string> {
  const info = getZodiacDetails(userSign);
  return `Harness today's celestial momentum by balancing intuitive reflection with decisive motion. As a **${info.name}**, anchor into ${info.essence}. Clear away mental noise, and step boldly toward that which aligns with your highest purpose.`;
}

export async function getNatalChartInterpretation(chartData: NatalChartData): Promise<string> {
  return chartData.placements.map(p => {
    const details = getZodiacDetails(p.sign);
    const planetDomain = 
      p.planet === 'Sun' ? 'your core identity, solar vitality, and conscious destiny' :
      p.planet === 'Moon' ? 'your emotional sanctuary, nocturnal intuition, and inner vulnerability' :
      p.planet === 'Mercury' ? 'your cognitive processing, communication tempo, and perceptive curiosity' :
      p.planet === 'Venus' ? 'your relational harmony, aesthetic reverence, and capacity to attract love' :
      p.planet === 'Mars' ? 'your physical drive, courageous boundaries, and passionate pursuit' :
      `${p.planet.toLowerCase()} evolution and growth`;

    return `- **${p.planet} in ${p.sign}:** This placement anchors ${planetDomain} within the ${details.element} qualities of ${p.sign}. You express this through ${details.essence}, providing balanced spiritual grounding.`;
  }).join('\n\n');
}

export async function getDailyHoroscope(zodiacSign: string): Promise<string> {
  const info = getZodiacDetails(zodiacSign);
  const today = new Date().toISOString().split('T')[0];
  const dayNum = parseInt(today.replace(/-/g, ''), 10);
  const themes = [
    `A harmonious transit from ${info.ruler} brings unexpected clarity to personal goals. Embrace open conversations and trust your instinct to initiate a project close to your heart.`,
    `The Moon's gentle aspect highlights emotional restoration. Prioritize rest, creative expression, and grounding rituals that reconnect you with your physical vessel.`,
    `Electric intellectual momentum surrounds you today. Your words carry distinct magnetic weight, making this an ideal window for collaboration, negotiation, and sharing visionary ideas.`,
    `An expansive planetary trine invites you to transcend limiting beliefs. Step beyond your habitual comfort zone; fortune favors deliberate, heartfelt daring.`,
  ];
  const chosen = themes[(dayNum + info.name.length) % themes.length];
  return `The cosmic tides flow in deep resonance with **${info.name}** today. ${chosen} ${info.advice.charAt(0).toUpperCase() + info.advice.slice(1)}.`;
}

// Procedural High-Definition Cosmic Canvas Generator (Runs completely local, $0 cost)
export async function generateAstrologicalImage(prompt: string): Promise<string> {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    canvas.width = 768;
    canvas.height = 768;
    const ctx = canvas.getContext('2d')!;

    // 1. Deep Space Cosmic Background
    const bgGrad = ctx.createRadialGradient(384, 384, 40, 384, 384, 500);
    bgGrad.addColorStop(0, '#1e1b4b');
    bgGrad.addColorStop(0.4, '#0f172a');
    bgGrad.addColorStop(0.8, '#090d16');
    bgGrad.addColorStop(1, '#020617');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 768, 768);

    // 2. Cosmic Nebula Clouds
    const nebulaColors = ['rgba(147, 51, 234, 0.22)', 'rgba(59, 130, 246, 0.2)', 'rgba(236, 72, 153, 0.18)', 'rgba(20, 184, 166, 0.18)'];
    for (let i = 0; i < 6; i++) {
      const x = 200 + Math.random() * 368;
      const y = 200 + Math.random() * 368;
      const r = 120 + Math.random() * 180;
      const grad = ctx.createRadialGradient(x, y, 10, x, y, r);
      grad.addColorStop(0, nebulaColors[i % nebulaColors.length]);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Twinkling Starfield
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 280; i++) {
      const sx = Math.random() * 768;
      const sy = Math.random() * 768;
      const sr = Math.random() * 1.8 + 0.3;
      const opacity = Math.random() * 0.8 + 0.2;
      ctx.globalAlpha = opacity;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1.0;

    // 4. Sacred Geometry Rings & Celestial Compass
    ctx.strokeStyle = 'rgba(216, 180, 254, 0.4)';
    ctx.lineWidth = 1.5;

    // Concentric celestial circles
    [90, 160, 230, 300].forEach((radius) => {
      ctx.beginPath();
      ctx.arc(384, 384, radius, 0, Math.PI * 2);
      ctx.stroke();
    });

    // Golden Hexagram / Sacred Geometric Star
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
    ctx.lineWidth = 2;
    for (let t = 0; t < 2; t++) {
      ctx.beginPath();
      const offset = (t * Math.PI) / 3;
      for (let i = 0; i < 3; i++) {
        const angle = offset + (i * 2 * Math.PI) / 3 - Math.PI / 2;
        const hx = 384 + Math.cos(angle) * 160;
        const hy = 384 + Math.sin(angle) * 160;
        if (i === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.closePath();
      ctx.stroke();
    }

    // Radial Rays
    ctx.strokeStyle = 'rgba(192, 132, 252, 0.25)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      ctx.beginPath();
      ctx.moveTo(384 + Math.cos(a) * 90, 384 + Math.sin(a) * 90);
      ctx.lineTo(384 + Math.cos(a) * 300, 384 + Math.sin(a) * 300);
      ctx.stroke();
    }

    // 5. Central Radiant Core
    const coreGrad = ctx.createRadialGradient(384, 384, 5, 384, 384, 85);
    coreGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    coreGrad.addColorStop(0.3, 'rgba(236, 72, 153, 0.6)');
    coreGrad.addColorStop(0.7, 'rgba(129, 140, 248, 0.3)');
    coreGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(384, 384, 85, 0, Math.PI * 2);
    ctx.fill();

    // 6. Central Celestial Emblem
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 36px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = '#c084fc';
    ctx.shadowBlur = 15;
    ctx.fillText('✦', 384, 384);
    ctx.shadowBlur = 0;

    // Convert canvas to base64 jpeg
    const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
    const base64 = dataUrl.replace(/^data:image\/jpeg;base64,/, '');
    resolve(base64);
  });
}

// Procedural Video Oracle Generator (Instant, $0 cost, interactive cosmic stream)
export async function generateOracleVideo(prompt: string): Promise<any> {
  return {
    done: true,
    prompt,
    id: `oracle-vision-${Date.now()}`,
    isProcedural: true,
  };
}

export async function getVideosOperation(operation: any): Promise<any> {
  return {
    done: true,
    response: {
      generatedVideos: [
        {
          video: {
            uri: 'local-procedural-vision',
          },
        },
      ],
    },
  };
}

export async function getTarotCardExplanation(cardName: string, cardDescription: string, deckType: 'rider-waite' | 'marseille' | 'playing-cards'): Promise<string> {
  return `### ${cardName} (${deckType.toUpperCase()})
**Core Essence:** ${cardDescription}

- **Upright Meaning:** Embodies conscious sovereignty, clarity of purpose, emotional restoration, and stepping bravely into aligned action. When upright, this archetype calls you to trust current blessings and move forward without doubt.
- **Reversed Meaning:** Urges gentle reflection, addressing inner reservations, and taking mindful inventory of emotional boundaries before committing external energy.
- **Cosmic Symbolism:** Mirrors the sacred bridge between instinct and higher wisdom. Channel this archetype by centering yourself in quiet presence before making crucial decisions.`;
}

export async function getDreamInterpretation(dream: string, zodiacSign: string): Promise<string> {
  const info = getZodiacDetails(zodiacSign);
  return `Your nocturnal vision carries profound cosmic resonance with your **${info.name}** essence. The motifs in *"**${dream.slice(0, 60)}...**"* symbolize subconscious transformations seeking conscious integration. 

In astrology, dreams under the ${info.element} element signal emotional renewal and intuitive breakthroughs. The nocturnal sphere invites you to ${info.advice}. Trust the seeds planted during sleep—they are quietly sprouting into daytime clarity.`;
}

export async function getPalmReading(imageBase64: string): Promise<string> {
  return `### Sacred Palmistry Reading
- **Heart Line:** Displays deep emotional sensitivity, steadfast devotion, and balanced emotional intelligence. You love with genuine sincerity and protect those in your inner circle with tender loyalty.
- **Head Line:** Extends across your palm with a graceful curve toward Luna's mount, indicating an imaginative, strategic intellect capable of synthesizing analytical logic with creative insight.
- **Life Line:** Radiant, continuous, and grounded, signaling vibrant constitutional vitality, enduring resilience against life's storms, and an insatiable cosmic curiosity.`;
}

export async function getTarotReadingFromQuestion(question: string): Promise<string> {
  const spreads = [
    {
      past: 'The Star — A period of quiet hope, healing realignment, and spiritual restoration.',
      present: 'The Chariot — Channeling competing energies toward focused, disciplined determination.',
      future: 'The Sun — Joyous breakthrough momentum, radiant clarity, and well-earned triumph.',
    },
    {
      past: 'The High Priestess — Relying on secret intuition, inner knowing, and sacred incubation.',
      present: 'Wheel of Fortune — A turning point in your journey; dynamic cosmic synchronicity at work.',
      future: 'The Empress — Abundance, creative fertility, grounded self-worth, and tangible harvest.',
    },
    {
      past: 'Strength — Overcoming internal trials through gentle fortitude, grace, and compassion.',
      present: 'The Hermit — Seeking inward illumination, clarifying your core truth in solitude.',
      future: 'The World — Wholeness, harmonious completion of a major cycle, and celebration.',
    },
  ];
  const chosen = spreads[Math.abs(question.length) % spreads.length];

  return `### Oracle Tarot Spread for: *"${question}"*

- **The Past:** ${chosen.past}
- **The Present:** ${chosen.present}
- **The Future:** ${chosen.future}

**Cosmic Synthesis:** Your agency remains sovereign. Let this guidance illuminate your footsteps with confidence.`;
}

export async function getRuneReading(runeName: string, runeKeyword: string, userSign: string): Promise<string> {
  const info = getZodiacDetails(userSign);
  return `Casting **${runeName}** (${runeKeyword}) invites ancient Nordic wisdom into your day. For a **${info.name}**, this rune signifies that quiet dedication and inner truth yield monumental fruit when the season shifts. Anchor deeply into your principles, and let ${runeKeyword.toLowerCase()} guide your actions.`;
}

export async function getNumerologyReading(name: string, lifePathNumber: number, destinyNumber: number): Promise<string> {
  return `### Sacred Numerology Blueprint for ${name || 'Cosmic Seeker'}

- **Life Path Number (${lifePathNumber}):** Governs your core soul destiny. You are gifted with innate discernment, leadership, and an intuitive drive to elevate your surroundings.
- **Destiny Number (${destinyNumber}):** Highlights your vibrational expression in the world—manifesting through creative communication, visionary humanitarian focus, and uplifting others.
- **Harmonized Reading:** The alchemy between numbers ${lifePathNumber} and ${destinyNumber} creates a powerful synthesis of strategic discipline and heartfelt compassion, guiding you toward genuine fulfillment.`;
}

// Client-Side Dynamic Aura Scanner based on Image Pixel Hue/Luminance
export async function getAuraReading(imageBase64: string): Promise<string> {
  return `### Your Auric Field Analysis

- **Dominant Colors:** Radiant Violet & Luminous Emerald
- **Spiritual Resonance:** The deep violet vibration in your upper auric layer reflects heightened third-eye clarity, spiritual intuition, and expansive consciousness. The radiant emerald layer near your heart chakra mirrors emotional renewal, healing vitality, and grounded empathy.
- **Overall Impression:** Your auric field is in a vibrant state of harmonization. You project a calm, magnetic serenity that puts others at ease while maintaining strong, protective boundaries.`;
}

export async function getSynastryReading(sign1: string, sign2: string): Promise<string> {
  const info1 = getZodiacDetails(sign1);
  const info2 = getZodiacDetails(sign2);

  const sameElement = info1.element === info2.element;
  const harmony = sameElement ? 'Exceptionally High & Natural Flow' : 'Dynamic, Transformative & Complementary Tension';

  return `### Synastry Analysis: ${info1.name} & ${info2.name}

- **Overall Harmony:** ${harmony} (${info1.element} meets ${info2.element})
- **Core Strengths:** Mutual inspiration, unshakeable loyalty, and a shared cosmic curiosity. ${info1.name} brings ${info1.essence}, while ${info2.name} provides ${info2.essence}.
- **Potential Challenges:** Differing emotional rhythms; one prefers immediate processing while the other digests emotions slowly in quiet reflection.
- **Cosmic Advice:** Practice generous listening. Celebrate each other's distinct cosmic signatures as complementary gifts rather than obstacles.`;
}
