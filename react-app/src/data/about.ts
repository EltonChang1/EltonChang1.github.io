export const ABOUT_PHOTO = {
  src: "/images/elton.jpg",
  alt: "Elton sitting on the floor checking his phone while a white-and-gray cat on the couch behind him rests a paw on his head.",
  caption: "A very paws-on code review.",
  width: 1024,
  height: 1536,
} as const;

export const ABOUT_LEDE =
  "I studied computer science at UC Santa Cruz and data analytics at Carnegie Mellon. My independent research spans AI interpretability and tactile sensing.";

export const ABOUT_STORY =
  "I also build tools I use myself, including a Pokémon Go radar and a market dashboard.";

export const SELECTED_PAPERS = [
  {
    topic: "AI safety",
    papers: [
      {
        title: "Constitutional AI: Harmlessness from AI Feedback",
        href: "https://arxiv.org/abs/2212.08073",
      },
      {
        title: "Sleeper Agents: Training Deceptive LLMs that Persist Through Safety Training",
        href: "https://arxiv.org/abs/2401.05566",
      },
    ],
  },
  {
    topic: "Tactile sensing",
    papers: [
      {
        title: "DIGIT: A Novel Design for a Low-Cost Compact High-Resolution Tactile Sensor with Application to In-Hand Manipulation",
        href: "https://arxiv.org/abs/2005.14679",
      },
      {
        title: "AnySkin: Plug-and-play Skin Sensing for Robotic Touch",
        href: "https://arxiv.org/abs/2409.08276",
      },
    ],
  },
] as const;
