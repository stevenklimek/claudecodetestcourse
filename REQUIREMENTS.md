# Coffee Personality Quiz - Requirements

## Overview
A personality quiz that recommends a coffee drink based on user answers. Fun, engaging, and visually striking.

---

## Personality → Coffee Pairings (6 results)

| Personality | Coffee | Tagline |
|-------------|--------|---------|
| Bold Adventurer | Double Espresso | "You live for intensity" |
| Cozy Classic | Medium Roast Drip | "Comfort in every cup" |
| Sweet Enthusiast | Caramel Latte | "Life's too short for bitter" |
| Social Butterfly | Cappuccino | "Coffee is better with company" |
| Practical Pragmatist | Large Drip, Whatever's Fresh | "Just make it work" |
| Indulgent Treat | Mocha with Whip | "Coffee is dessert" |

---

## Result Display
**Single recommendation** - Show only the top matching personality and coffee.
Example: "You're a Bold Adventurer! Your coffee: Double Espresso."

---

## Visual Style
**Style 3: Bold & Dramatic**
- Dark background (#0a0a0a)
- High contrast
- Amber/gold accent color (#f59e0b)
- Space Grotesk font (or similar bold sans-serif)
- Clean, striking typography
- Minimal but impactful

---

## Images
- Use placeholder images for now (gray boxes or simple icons)
- Will add real coffee photos later
- Each result should have a spot for an image

---

## Icons
- Yes, include icons next to each answer option
- Use simple, recognizable icons that match the answer meaning
- Keep consistent with the bold/dramatic style

---

## Quiz Questions (6 total)

### Q1: Pick a superpower
| Answer | Maps to |
|--------|---------|
| Super strength | Bold Adventurer |
| Invisibility | Cozy Classic |
| Mind reading | Social Butterfly |
| Time travel | Practical Pragmatist |
| Flight | Sweet Enthusiast |
| Shapeshifting | Indulgent Treat |

### Q2: Your ideal weekend morning
| Answer | Maps to |
|--------|---------|
| Crack-of-dawn adventure | Bold Adventurer |
| Sleep in, cozy blankets | Cozy Classic |
| Brunch with the whole crew | Social Butterfly |
| Whatever gets me moving efficiently | Practical Pragmatist |
| Pancakes and cartoons | Sweet Enthusiast |
| Full breakfast spread, no rush | Indulgent Treat |

### Q3: Pick a Netflix vibe
| Answer | Maps to |
|--------|---------|
| Intense thriller | Bold Adventurer |
| Comfort rewatch | Cozy Classic |
| Reality TV with friends | Social Butterfly |
| Documentary, learn something useful | Practical Pragmatist |
| Animated or rom-com | Sweet Enthusiast |
| Prestige drama with snacks | Indulgent Treat |

### Q4: You find $100 on the ground. You:
| Answer | Maps to |
|--------|---------|
| Treat myself to something wild | Bold Adventurer |
| Save it for a rainy day | Cozy Classic |
| Dinner's on me tonight! | Social Butterfly |
| Finally buy that thing I needed | Practical Pragmatist |
| Candy shopping spree | Sweet Enthusiast |
| Spa day, no regrets | Indulgent Treat |

### Q5: Pick a travel style
| Answer | Maps to |
|--------|---------|
| Backpacking, no itinerary | Bold Adventurer |
| Cabin in the woods | Cozy Classic |
| Group trip, the more the merrier | Social Butterfly |
| Efficient city trip, hit the highlights | Practical Pragmatist |
| Theme park vacation | Sweet Enthusiast |
| All-inclusive resort | Indulgent Treat |

### Q6: Your phone battery is at 5%. You:
| Answer | Maps to |
|--------|---------|
| Live dangerously, keep scrolling | Bold Adventurer |
| Already have a charger nearby | Cozy Classic |
| Text everyone "dying brb" | Social Butterfly |
| Immediately find an outlet | Practical Pragmatist |
| Panic slightly | Sweet Enthusiast |
| Eh, I'll deal with it later | Indulgent Treat |

---

## Technical Notes
- Framework: Next.js
- Single page app flow: Start → Questions (1-6) → Result
- Track answers and tally personality matches
- Show winning personality at end
