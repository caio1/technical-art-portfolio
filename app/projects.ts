export type ProjectSection = {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
  images?: { src: string; alt: string }[];
  clips?: { src: string; poster: string; caption: string }[];
  imageLayout?: "lead";
  video?: string;
  caption?: string;
};

export type Project = {
  slug: string;
  title: string;
  type: string;
  cover: string;
  intro: string;
  gameplay?: { src: string; poster: string; caption: string };
  duration?: string;
  sections: ProjectSection[];
};

export const projects: Project[] = [
  {
    slug: "wildlife-ai-tools",
    title: "Midas Merge & Paradise Paws",
    type: "AI-assisted workflows · Unity tooling · Technical Art",
    cover: "/case-studies/wildlife/garden-midas-merge.png",
    duration: "Wildlife Studios · 2025—Now",
    intro:
      "Midas Merge is a live mobile merge game set in a fantasy garden. Players combine items and eggs, collect creatures, and gradually restore and expand the Gardens of Gold. I work across Midas Merge and its sister title Paradise Paws as a Technical Artist, connecting art production, Unity implementation, rendering, and tools.",
    sections: [
      {
        heading: "The game and my role",
        paragraphs: [
          "The board is a layered 2.5D environment filled with mergeable objects, animated creatures, water, terrain, VFX, and live content. A single garden can contain dozens of item chains and many visual systems, all of which must remain readable and performant on mobile devices.",
          "My work focuses on the production systems behind that experience: improving how assets move from source art into Unity, building tools for artists, implementing gardens and items, and reducing rendering cost without flattening the visual result.",
        ],
        clips: [
          {
            src: "/case-studies/wildlife/video/gameplay.webm",
            poster: "/case-studies/wildlife/video/gameplay.jpg",
            caption: "Midas Merge gameplay — merging items, interacting with creatures, and restoring the garden",
          },
        ],
      },
      {
        heading: "Case study — AI-assisted pipeline improvements",
        paragraphs: [
          "I use Claude Code and Cursor to build Unity tools and automate repeated implementation tasks. I also created AI skills that contain project rules and checklists, helping the assistant follow the same process used by the team.",
          "For the item pipeline, I reviewed each step from the source artwork to a working merge item in Unity. I then automated repeated setup and validation work. This reduced the implementation time for a typical item from about 60 minutes to around 10 minutes. An artist still reviews the final result.",
        ],
        bullets: [
          "Check source files and naming before Unity setup.",
          "Export item art from PSD files at the required resolution.",
          "Replace updated Spine exports without breaking asset references.",
          "Use project-specific AI skills to guide Unity implementation.",
          "Apply consistent placement, scale, identifiers, and validation checks.",
        ],
        clips: [
          {
            src: "/case-studies/wildlife/video/item-position-pipeline.webm",
            poster: "/case-studies/wildlife/video/item-position-pipeline.jpg",
            caption: "Item-position workflow using source PSD data to support Unity implementation",
          },
        ],
      },
      {
        heading: "Case study — Web-based item catalog",
        paragraphs: [
          "The item library was difficult to inspect without opening Unity and searching through prefabs. I built an internal browser-based catalog so art, design, and production could see what already existed and find implementation information without loading the game project.",
          "The system starts inside Unity, where an exporter and batch-capture tool render item previews and collect project data. A small build pipeline packages the exports, associates tags and art sources, and produces per-game catalog data. The web interface then provides visual search, filters, merge-chain navigation, preview downloads, and the metadata needed for implementation.",
          "The catalog is game-agnostic: the application is shared, while each game supplies its own data and presentation. That allowed the same workflow to support both Midas Merge and Paradise Paws.",
        ],
        images: [
          { src: "/case-studies/wildlife/catalog-overview.png", alt: "Item Catalog overview with search and filters" },
          { src: "/case-studies/wildlife/catalog-detail-redacted.png", alt: "Redacted Item Catalog detail view showing production metadata and item relationships" },
        ],
      },
      {
        heading: "Case study — Unity tools and production automation",
        paragraphs: [
          "The common thread across these tools is pipeline ownership: I first map the manual workflow with the artists using it, separate creative decisions from mechanical setup, and then automate the repeatable work. The result is less time spent navigating project structure, copying configuration, or testing content through slow in-game paths.",
        ],
        bullets: [
          "Garden Creator — creates the folder structure, addressables, tuning references, and configuration required for a new garden.",
          "Merge Item Editor — prepares sprite bounds and scale, generates colliders, places grow slots, and configures water support.",
          "Hexagon Border Tool — generates terrain-edge placement that previously required more than two hours of manual work.",
          "Creature Animation Tester — previews every animation on a selected creature without entering play mode, with camera framing, speed controls, shortcuts, and persistent state.",
          "Map Edges Editor — provides tile and colour controls, item filtering, live map reload, and previews of pre-placed content.",
          "Cloud Decoration Tool — places and adjusts cloud coverage around garden sections during environment assembly.",
          "Premium-land Capture Tool — standardizes per-garden marketing captures and replaces images in place.",
          "Batch Screenshot Tool — renders consistent item previews used by the web catalog.",
          "Staging Scene Creator — prepares repeatable scenes for asset review and capture.",
        ],
        images: [
          { src: "/case-studies/wildlife/cloud-tool.png", alt: "Cloud decoration and garden staging work in Unity" },
        ],
        clips: [
          {
            src: "/case-studies/wildlife/video/cloud-decoration-tool.webm",
            poster: "/case-studies/wildlife/video/cloud-decoration-tool.jpg",
            caption: "Cloud Decoration Tool — placing cloud coverage around garden sections",
          },
          {
            src: "/case-studies/wildlife/video/hexagon-border-tool.webm",
            poster: "/case-studies/wildlife/video/hexagon-border-tool.jpg",
            caption: "Hexagon Border Tool — generating and adjusting terrain edges in the Unity editor",
          },
        ],
      },
      {
        heading: "Case study — Graphics optimization and draw calls",
        paragraphs: [
          "A Paradise Paws garden was reaching roughly 1,000 draw calls. The problem was not a single expensive effect: it was the interaction between plant materials, sprite-atlas layout, render order, and the conditions Unity needs to batch compatible renderers.",
          "Working with a graphics engineer, I applied an optimized plant shader, reorganized sprite atlases, and reordered renderers so more objects could share state and batch correctly. The resulting garden rendered at roughly 700 draw calls—a reduction of about 30%—and the approach was reused across both games.",
          "The video below shows a separate optimization pass on Garden 03 in Midas Merge. I use Unity's Frame Debugger to inspect render events, see where batches are being split, and check the effect of material and render-order changes. It demonstrates the analysis process, but it is not the Paradise Paws garden used for the 1,000-to-700 measurement.",
          "I treated draw calls as one part of the mobile budget rather than an isolated score. Related passes addressed texture memory, build size, shader cost, and the amount of work retained for lower device tiers.",
        ],
        bullets: [
          "Repacked atlases to support batching and removed packing options that created poor runtime tradeoffs.",
          "Disabled unnecessary mipmaps, then retained them selectively where minification quality and GPU behavior justified the memory cost.",
          "Compressed environment and creature textures and removed redundant atlas content.",
          "Enabled Spine mesh optimization to avoid shipping baked preview meshes that were not needed at runtime.",
          "Added or extended quality tiers so objects and costly shader features degrade by device capability.",
          "Reviewed render order, material compatibility, LOD opportunities, and common VFX prefabs as part of ongoing garden passes.",
        ],
        clips: [
          {
            src: "/case-studies/wildlife/video/garden-03-frame-debug.webm",
            poster: "/case-studies/wildlife/video/garden-03-frame-debug.jpg",
            caption: "Midas Merge Garden 03 — inspecting render events and batching with Unity's Frame Debugger",
          },
        ],
      },
      {
        heading: "Case study — Garden and asset implementation",
        paragraphs: [
          "I support seasonal and event content across both games through environment assembly, item and creature implementation, UI, VFX, addressables, terrain work, and the layering needed to keep a 2.5D board readable.",
          "These images show implementation work rather than sole authorship of every asset: the environments are collaborative productions made with artists, designers, and engineers.",
        ],
        images: [
          { src: "/case-studies/wildlife/garden-midas-merge.png", alt: "Implemented garden environment in Midas Merge" },
          { src: "/case-studies/wildlife/garden-paradise-paws.png", alt: "Garden implementation in Paradise Paws" },
        ],
      },
    ],
  },
  {
    slug: "secret-puzzle-society",
    title: "Secret Puzzle Society",
    type: "Technical Art · Unity · Mobile",
    cover: "/projects/secret-puzzle-society.jpg",
    gameplay: {
      src: "/case-studies/secret/video/gameplay.mp4",
      poster: "/case-studies/secret/video/gameplay.poster.jpg",
      caption: "Society Archives gameplay: finding objects, building a UV light, revealing a hidden code, and completing the room. Recorded in the editor using the game’s task cameras and timelines; UI and match-3 levels are not shown.",
    },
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
    gameplay: {
      src: "/case-studies/time-blast/video/gameplay.mp4",
      poster: "/case-studies/time-blast/video/gameplay.poster.jpg",
      caption: "A short story-mode session: spending stars on tasks, watching the characters react, and completing the episode. Recorded in the editor through the game’s UI; repeated tasks are cut. Match-3 levels are not shown.",
    },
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
        imageLayout: "lead",
      },
      {
        heading: "Character shader",
        paragraphs: [
          "I wrote the custom character shader in HLSL for Unity URP. It combines base colour, baked ambient occlusion, a skin-thickness tint, specular highlights, metallic reflections, rim lighting, and emissive details to keep the characters readable against each episode’s painted environment.",
          "With one dynamic light available on mobile, a Fresnel-based rim suggests secondary illumination. Scene-specific lighting values in each material help the real-time characters sit within the pre-rendered scene. Masking textures hide body areas beneath outfits to prevent clipping.",
          "These captures switch the features on one at a time on temporary material copies in play mode. Bob’s breakdown ends with the emissive print on his sweater; Emma’s shows the same lighting treatment on her skin and metallic helmet. Shader by me; character art and animation by the Time Blast team.",
        ],
        clips: [
          {
            src: "/case-studies/time-blast/video/character-shader-bob.mp4",
            poster: "/case-studies/time-blast/video/character-shader-bob.poster.jpg",
            caption: "Future Bob — base colour, ambient occlusion, skin tint, specular, metallic reflections, rim light, and emission.",
          },
          {
            src: "/case-studies/time-blast/video/character-shader-emma.mp4",
            poster: "/case-studies/time-blast/video/character-shader-emma.poster.jpg",
            caption: "Future Emma — the character shader building up through the final rim-light pass.",
          },
        ],
      },
      {
        heading: "Environment shaders",
        paragraphs: [
          "Environment work included water, reveal, and other episode-specific effects, developed to fit the game’s mobile rendering budget.",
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
