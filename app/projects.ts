export type ProjectSection = {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
  images?: { src: string; alt: string }[];
  video?: string;
  caption?: string;
};

export type Project = {
  slug: string;
  title: string;
  type: string;
  cover: string;
  intro: string;
  duration?: string;
  sections: ProjectSection[];
};

export const projects: Project[] = [
  {
    slug: "secret-puzzle-society",
    title: "Secret Puzzle Society",
    type: "Technical Art · Unity · Mobile",
    cover: "/projects/secret-puzzle-society.jpg",
    duration: "About 10 months",
    intro:
      "Secret Puzzle Society is a match-3 game with a mystery-driven narrative. Players progress through episodes by completing interactive tasks in themed rooms. I joined as a Unity Technical Artist, working on the production pipeline for those episodic environments.",
    sections: [
      {
        heading: "The episode pipeline",
        paragraphs: [
          "Each room contains around 30–60 interactive tasks, with camera movements and animations that show the player’s progress. My role was to help the team produce these scenes consistently while maintaining visual quality and mobile performance.",
          "I worked with designers and artists to document recurring tasks and define checklists for 3D deliveries and room implementation. We also used Airtable automations to generate required naming conventions. Correctly exported assets could then be imported, assigned materials and textures, and prepared as GameObjects automatically.",
        ],
        images: [
          { src: "/case-studies/secret/penthouse.jpg", alt: "Retro Penthouse room" },
          { src: "/case-studies/secret/studio.jpg", alt: "Recording Studio room" },
        ],
      },
      {
        heading: "Responsibilities",
        bullets: [
          "Improved the implementation workflow for animated episode rooms.",
          "Created Unity tools for repetitive setup and validation tasks.",
          "Balanced visual requirements with mobile performance constraints.",
          "Developed and optimized shaders for episode-specific effects.",
          "Assembled scenes, lighting, assets, animations, and timelines.",
          "Wrote documentation and troubleshooting guides for artists.",
          "Helped estimate episode scope and reviewed concepts for feasibility.",
        ],
      },
      {
        heading: "Task Explorer",
        paragraphs: [
          "Each task was represented by a GameObject in a large scene, so locating and testing individual tasks was slow. I developed an editor window that listed tasks and their main properties in a table.",
          "Artists could locate a task, adjust its camera or animation, focus its position in the scene, and preview the animation. A separate tab listed Camera Hubs—the idle camera positions used when no task is active.",
        ],
        video: "https://www-ccv.adobe.io/v1/player/ccv/VoANNDcHDTy/embed?api_key=behance1&bgcolor=%23191919",
        caption: "Task Explorer tool",
      },
      {
        heading: "Minigame Creator",
        paragraphs: [
          "Four reusable minigames required several prefabs, file naming, component references, and ScriptableObject entries. I created a tool that takes the small amount of required input and handles the setup automatically.",
        ],
        video: "https://www-ccv.adobe.io/v1/player/ccv/-EEIfAyFZqP/embed?api_key=behance1&bgcolor=%23191919",
        caption: "Minigame setup tool",
      },
      {
        heading: "Shaders",
        paragraphs: ["I also developed episode-specific effects, including moving foliage and a fake lighting treatment for laser beams."],
        images: [{ src: "/case-studies/secret/laser.png", alt: "Fake light effect for laser beams" }],
        video: "https://www-ccv.adobe.io/v1/player/ccv/HjLYGwsHUXh/embed?api_key=behance1&bgcolor=%23191919",
      },
    ],
  },
  {
    slug: "time-blast",
    title: "Time Blast",
    type: "Technical Art · Pipeline · Shaders",
    cover: "/projects/time-blast.png",
    duration: "About 1 year",
    intro:
      "Time Blast is a match-3 game with an episodic storytelling side loop made in Unity. I worked on defining and supporting its 3D episode pipeline.",
    sections: [
      {
        heading: "Main work",
        bullets: [
          "Designed the character outfit and prop system with character artists and riggers.",
          "Developed the character animation system with riggers and animators.",
          "Created the episode environment system with the environment artist.",
          "Built tools for character import and GameObject setup in Unity.",
          "Developed shaders in collaboration with a graphics engineer.",
          "Profiled performance and implemented quality settings for a range of mobile devices.",
        ],
        images: [{ src: "/case-studies/time-blast/characters.png", alt: "Time Blast characters" }],
      },
      {
        heading: "Character pipeline",
        paragraphs: [
          "Characters used a shared base body with different outfits for each episode. The base mesh was divided into parts that could be hidden when covered by clothing.",
          "I developed a Unity tool that combined the base skeleton with each outfit skeleton. It also merged extra bones used by capes, hats, and props, allowing those pieces to work with the shared animation setup.",
        ],
        images: [{ src: "/case-studies/time-blast/base-pieces.png", alt: "Base character mesh pieces" }],
        video: "https://www-ccv.adobe.io/v1/player/ccv/LKw7y2TjU3M/embed?api_key=behance1&bgcolor=%23191919",
      },
      {
        heading: "Environment pipeline",
        paragraphs: [
          "Episodes used a fixed camera. Most of the environment could therefore be a 2D render, while objects that interacted with characters remained 3D.",
          "A depth map baked from the Blender scene was written into the z-buffer before characters rendered. This allowed foreground objects to occlude characters without special character-shader logic, while supporting higher visual quality and lower runtime cost than a fully real-time scene.",
        ],
        images: [
          { src: "/case-studies/time-blast/environment.png", alt: "Episode environment assembly" },
          { src: "/case-studies/time-blast/depth-1.png", alt: "Environment render" },
          { src: "/case-studies/time-blast/depth-2.png", alt: "Environment depth map" },
        ],
      },
      {
        heading: "Character and environment shaders",
        paragraphs: [
          "Mobile constraints limited the scene to one dynamic light. I added a Fresnel-based rim-light effect to suggest secondary illumination and stored scene-specific lighting data in each character material.",
          "The outfit shader also used masking textures to hide partially covered body areas and prevent clipping. Environment work included water, reveal, and other episode-specific effects.",
        ],
        video: "https://www-ccv.adobe.io/v1/player/ccv/7eTnf3PpArX/embed?api_key=behance1&bgcolor=%23191919",
      },
    ],
  },
  {
    slug: "pkxd-performance",
    title: "PK XD — Performance Improvements",
    type: "Optimization · Unity · Mobile",
    cover: "/projects/pkxd-performance.jpg",
    duration: "Two-week optimization pass",
    intro:
      "PK XD is an open-world multiplayer game for mobile and PC. I worked on a focused pass addressing RAM usage and draw calls, followed by quality settings for different device capabilities.",
    sections: [
      {
        heading: "Memory",
        paragraphs: ["Using Unity’s Memory Profiler, I identified assets and project defaults that were consuming memory unnecessarily."],
        bullets: [
          "Compressed oversized or uncompressed textures and reduced simple textures where appropriate.",
          "Removed redundant shader variations and replaced them with the project’s base matcap shader.",
          "Removed unused renderers that caused Unity’s default shader to load.",
          "Identified problematic mesh colliders and replaced the most expensive cases.",
        ],
        images: [{ src: "/case-studies/performance/lunar.jpg", alt: "PK XD Lunar New Year event" }],
      },
      {
        heading: "GPU and draw calls",
        bullets: [
          "Added LOD setup and distance culling to world objects; generated LOD meshes for selected high-poly assets.",
          "Enabled missing mipmaps where the GPU benefit justified the memory and disk cost.",
          "Reduced geometry near the dynamic-batching threshold so more meshes could batch.",
        ],
        images: [{ src: "/case-studies/performance/world.png", alt: "PK XD world view" }],
      },
      {
        heading: "Quality settings",
        paragraphs: [
          "Because the whole asset library could not be rebuilt in the available time, I implemented low, medium, and high profiles controlling texture resolution, LOD bias, and shader complexity. Engineering handled device-based profile selection.",
          "The settings noticeably improved the experience on lower-end devices. When the feature was temporarily disabled to correct material issues, players requested that it be enabled again.",
        ],
        video: "https://www-ccv.adobe.io/v1/player/ccv/2IS3TBwjg62/embed?api_key=behance1&bgcolor=%23191919",
      },
    ],
  },
  {
    slug: "decor-dream",
    title: "Decor Dream",
    type: "Unity Development · Tools · UI",
    cover: "/projects/decor-dream.jpg",
    duration: "About 1.5 years",
    intro:
      "Decor Dream is a match-3 and house-decoration mobile game made in Unity. I worked on the house-decoration team as a Unity Developer.",
    sections: [
      {
        heading: "Work on the project",
        bullets: [
          "Created tools that turned FBX models and textures into game-ready furniture prefabs and materials.",
          "Built usability tools for designers creating new houses.",
          "Imported level configuration data from Google Sheets, including pricing, categories, and thumbnails.",
          "Assembled and programmed UI.",
          "Worked on ads, purchases, new match-3 mechanics, and content releases.",
        ],
        images: [
          { src: "/case-studies/decor/hero.jpg", alt: "Decor Dream room" },
          { src: "/case-studies/decor/puzzle.webp", alt: "Match-3 gameplay" },
          { src: "/case-studies/decor/selection.jpg", alt: "House selection UI" },
          { src: "/case-studies/decor/ui.webp", alt: "House selection interaction" },
        ],
      },
    ],
  },
  {
    slug: "pkxd-asset-validator",
    title: "PK XD Asset Validator",
    type: "Unity Tooling · Validation",
    cover: "/projects/pkxd-validator.gif",
    intro:
      "I worked with a team of about five people on a standalone Unity project used to validate outsourced 3D assets before they entered the PK XD game project.",
    sections: [
      {
        heading: "Why it was separate",
        paragraphs: [
          "Outsource partners needed to see assets with the game’s visual setup without receiving access to the game repository. The validator reproduced that look and checked deliveries against the project specifications.",
        ],
        images: [{ src: "/case-studies/validator/preview.webp", alt: "Asset preview and validation" }],
      },
      {
        heading: "Validation",
        bullets: [
          "Automatic: polygon count, pivot, rotation, scale, naming, material count, and size limits.",
          "Artist-reviewed: skinning with test animations, color, front-facing orientation, and backfaces.",
          "Previewed materials in day and night lighting.",
          "Blocked Unity-package export while automatic checks were failing.",
        ],
        images: [
          { src: "/case-studies/validator/day-night.webp", alt: "Day and night material preview" },
          { src: "/case-studies/validator/export.webp", alt: "Validated package export" },
        ],
      },
    ],
  },
  {
    slug: "substance-painter-shader",
    title: "Substance Painter Custom Shader",
    type: "GLSL · Look Development",
    cover: "/projects/pkxd-shader.png",
    intro:
      "PK XD used a custom matcap shader, which made it difficult for artists to judge the final appearance while texturing. I recreated the shader in Substance 3D Painter using GLSL.",
    sections: [
      {
        heading: "Matching the game",
        paragraphs: [
          "Artists could load a custom matcap texture and adjust the same parameters used by the Unity shader. This made the Painter viewport a closer representation of the asset’s final in-game appearance.",
        ],
        video: "https://www-ccv.adobe.io/v1/player/ccv/5FnPKS2pqSp/embed?api_key=behance1&bgcolor=%23191919",
      },
      {
        heading: "Parameters",
        video: "https://www-ccv.adobe.io/v1/player/ccv/Tgx2wmjApis/embed?api_key=behance1&bgcolor=%23191919",
      },
    ],
  },
  {
    slug: "pkxd-christmas-event",
    title: "PK XD — Christmas Event",
    type: "Shaders · Effects · Live Event",
    cover: "/projects/pkxd-christmas.png",
    intro:
      "For a 2021 Christmas minigame, I created shaders and effects for an overheating robot boss. Players cooled it by throwing snowballs.",
    sections: [
      {
        heading: "Temperature states",
        paragraphs: ["An Animator controlled the visual state based on temperature."],
        bullets: [
          "Overheating: fast red blinking, fast boiling, and heavy smoke.",
          "Warm: slower red blinking and boiling, with lighter smoke.",
          "Cool: no blinking and blue liquid.",
        ],
        video: "https://www-ccv.adobe.io/v1/player/ccv/MbyMnABGSFU/embed?api_key=behance1&bgcolor=%23191919",
      },
      {
        heading: "Damage feedback",
        paragraphs: ["Damage used a rapid white blink inspired by Sonic, together with a glitching face display."],
        video: "https://www-ccv.adobe.io/v1/player/ccv/Rg2IeAT7zDt/embed?api_key=behance1&bgcolor=%23191919",
      },
    ],
  },
];

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);
