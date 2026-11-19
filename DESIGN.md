# The Living Archipelago
## Design System & Creative Direction

**Project Type:** Personal Portfolio Website  
**Platform:** Web  
**Framework Direction:** React  
**Design Philosophy:** Indonesian in Identity, Apple-grade in Execution  
**Working Concept:** The Living Archipelago

---

# 1. Creative Vision

## 1.1 Core Concept

**The Living Archipelago** is a personal digital world inspired by the natural landscapes, cultural heritage, philosophical wisdom, and creative spirit of the Indonesian archipelago.

It represents an exploration of nature, civilization, wisdom, and creation.

The website should not feel like a conventional developer portfolio. Instead, it should feel like entering an immersive world where visitors discover the person, philosophy, experiences, and creations behind the technology.

### Core Statement

> An exploration of nature, civilization, wisdom, and creation.

### Brand Philosophy

**Rooted in Wisdom, Shaped by Creation.**

The concept is built around five fundamental values:

1. **Balance** — Progress without losing harmony with ourselves and the surrounding world.
2. **Harmony** — Recognizing the relationship between humans, nature, and other forms of life.
3. **Responsibility** — Creating with awareness of the consequences of our actions.
4. **Wisdom** — Understanding before acting and considering perspectives beyond ourselves.
5. **Sustainability** — Building for the long term rather than pursuing short-lived progress.

## 1.2 Design Principles

- Nature is the protagonist.
- Civilization exists in harmony with nature.
- Cultural heritage provides meaning, not merely decoration.
- Technology represents creation and human capability.
- Visual storytelling should support usability, not replace it.
- Every interaction should have a purpose.
- The experience should feel timeless rather than follow temporary design trends.

---

# 2. Visual Identity

## 2.1 Art Direction

**Primary Art Direction: Nusantara Romanticism**

Inspired by 19th-century Romanticism landscape paintings, interpreted through authentic Indonesian geographical and cultural contexts.

The visual identity combines:

- Monumental natural landscapes.
- Atmospheric depth and dramatic lighting.
- Mist, clouds, rivers, forests, mountains, and oceans.
- Traditional Indonesian architecture and settlements.
- Subtle historical and archival aesthetics.
- Contemporary digital interface design.

### Master Artwork Extraction Pipeline (Mandatory Workflow)

Untuk menghasilkan hero yang kualitasnya konsisten, dilarang men-generate seluruh layer secara terpisah dari awal karena risiko distorsi perspektif, pencahayaan, dan inkonsistensi bentuk objek.

Gunakan workflow 7 langkah berikut:

1. **Generate master artwork dengan ImageGen:** Buat gambar utuh single canvas tanpa teks dan tanpa elemen UI.
2. **Tentukan komposisi final:** Pastikan gunung, kabut, candi, kapal pinisi, dan foreground berada di posisi yang tepat dengan rasio 70% Alam : 30% Peradaban.
3. **Extract layer dari master artwork:** Pisahkan elemen menggunakan Photoshop atau SAM 2 (Segment Anything Model 2).
4. **Perbaiki bagian yang tertutup (Inpainting / Reconstruction):** Ketika candi atau perahu dipisahkan dari background, area kanvas di belakangnya direkonstruksi secara mulus.
5. **Generate tambahan jika perlu:** Untuk elemen detail yang rumit dipisahkan (misal vegetasi pakis foreground).
6. **Composite dan color grading:** Harmonisasi seluruh layer agar tetap terlihat berasal dari satu kesatuan lukisan cat minyak Nusantara Romanticism.
7. **Implement parallax dengan CSS / Framer Motion:** Integrasikan layer transparan ke dalam viewport dengan physics spring damping `useScroll` dan `useSpring`.


### Important Artistic Characteristics

**Sublime Nature**
- Nature should feel vast, powerful, and monumental.
- Human figures should remain relatively small.
- Landscapes should evoke awe, contemplation, and curiosity.

**Atmospheric Perspective**
- Distant mountains and landscapes should have softer contrast.
- Mist and atmospheric layers create depth.
- Lighting should guide visual attention.

**Painterly Texture**
- Subtle oil painting and canvas characteristics.
- Organic imperfections and natural material textures.
- Avoid excessive grain, noise, and decorative effects.

**Cinematic Composition**
- Wide landscapes.
- Dramatic skies and natural lighting.
- Foreground, middle-ground, and background separation.
- Strong visual focal points.

## 2.2 Nature and Civilization Ratio

Target visual balance:

- **70% Nature**
- **30% Civilization**

Nature dominates the visual composition.

Civilization should appear naturally within the environment, such as:

- Traditional villages surrounded by mountains.
- Temples integrated with forests.
- Rice terraces following geographical contours.
- Traditional boats navigating coastal landscapes.
- Settlements near rivers and valleys.

Avoid treating cultural architecture as isolated decorative objects.

## 2.3 Landscape Categories

### I. The Sublime Highlands

Visual references:
- Indonesian volcanoes.
- Mountain ranges.
- Volcanic calderas.
- Highlands and valleys.

Atmosphere:
- Monumental.
- Dramatic.
- Mysterious.
- Cinematic.

Conceptual meaning:
Ambition, uncertainty, exploration, and courage.

### II. The Living Forest

Visual references:
- Tropical rainforests.
- Rivers and waterfalls.
- Dense vegetation.
- Natural ecosystems.

Atmosphere:
- Organic.
- Mysterious.
- Lush.
- Contemplative.

Conceptual meaning:
Harmony, interconnectedness, observation, and balance.

### III. The Endless Archipelago

Visual references:
- Indonesian coastlines.
- Islands and open seas.
- Traditional sailing vessels.
- Dramatic ocean horizons.

Atmosphere:
- Expansive.
- Adventurous.
- Cinematic.
- Atmospheric.

Conceptual meaning:
Exploration, curiosity, and possibility.

### IV. The Living Heritage

Visual references:
- Indonesian temples.
- Traditional villages.
- Rice terraces.
- Historical settlements.
- Traditional architecture.

Atmosphere:
- Timeless.
- Warm.
- Historical.
- Contemplative.

Conceptual meaning:
Wisdom, heritage, continuity, and responsibility.

---

# 3. Color System

## 3.1 Primary Palette

The palette combines deep forest colors, warm parchment, earthy terracotta, and muted natural accents.

| Color | Hex | Purpose |
|---|---|---|
| Forest Ink | #263A32 | Primary brand color |
| Warm Parchment | #EEE7D8 | Main background |
| Terracotta | #A96548 | Warm accent |
| Moss Green | #74816C | Supporting natural color |
| Sage Mist | #89947A | Secondary natural accent |
| Antique Gold | #C4A875 | Premium accent |
| Ocean Slate | #667985 | Landscape and secondary accent |
| Deep Charcoal | #242824 | Dark surfaces |
| Soft Ivory | #F7F3EA | Light surfaces |

## 3.2 Color Distribution

Initial visual distribution:

- 45% Warm Parchment
- 30% Forest Ink
- 12% Moss Green
- 8% Terracotta
- 5% Antique Gold

These proportions are directional rather than strict.

Landscape illustrations may introduce additional natural colors.

## 3.3 Color Usage

**Living Landscape**
- Forest Ink
- Moss Green
- Sage Mist
- Antique Gold

**Interactive Wayang Theatre**
- Deep Charcoal
- Forest Ink
- Terracotta
- Antique Gold

**Journey of Creation**
- Warm Parchment
- Soft Ivory
- Forest Ink
- Moss Green

**Navigation and UI**
- Forest Ink
- Warm Parchment
- Neutral borders
- Terracotta for selected emphasis

## 3.4 Color Accessibility

- Maintain readable foreground/background contrast.
- Avoid using gold for small body text.
- Use semantic colors consistently.
- Do not communicate interaction states through color alone.
- Validate contrast for both light and dark themes.

---

# 4. Typography

## 4.1 Font Pairing

The typography combines literary elegance with modern digital readability.

### Display Font: Cormorant Garamond

Usage:
- Hero titles.
- Main section headings.
- Editorial headings.
- Philosophical quotations.
- Wayang dialogue.
- Narrative storytelling.

Characteristics:
- Elegant.
- Literary.
- Classical.
- Romantic.
- Timeless.

### Primary Sans-serif: Manrope

Usage:
- Body text.
- Navigation.
- Buttons.
- UI labels.
- Project descriptions.
- Technical information.
- Forms and interactive controls.

Characteristics:
- Modern.
- Clean.
- Geometric.
- Readable.
- Professional.

### Monospace: Geist Mono

Usage:
- Code snippets.
- Technical metadata.
- Project identifiers.
- Architecture labels.
- Development-related information.

## 4.2 Typography Hierarchy

| Element | Font | Weight |
|---|---|---|
| Hero heading | Cormorant Garamond | 500 |
| Section heading | Cormorant Garamond | 500 |
| Subheading | Manrope | 600 |
| Body | Manrope | 400 |
| Navigation | Manrope | 500 |
| Buttons | Manrope | 600 |
| Project heading | Cormorant Garamond | 600 |
| Metadata | Manrope | 500 |
| Code | Geist Mono | 400 |

## 4.3 Typography Principles

- Use editorial typography for emotional and narrative content.
- Use sans-serif typography for functional content.
- Maintain clear visual hierarchy.
- Avoid excessive font sizes and weights.
- Use generous line-height for long-form text.
- Ensure readability across mobile and desktop.
- Use italics selectively for quotations and philosophical statements.

---

# 5. UI Design System

## 5.1 Design Philosophy

**Indonesian in Identity, Apple-grade in Execution.**

The visual identity should remain strongly inspired by Indonesian culture and landscapes, while interface components follow high-quality modern product design standards.

This does not mean copying Apple's visual appearance.

It means prioritizing:

- Precision.
- Consistency.
- Clarity.
- Accessibility.
- Responsiveness.
- Predictable interactions.
- Excellent component states.
- Performance.

## 5.2 UI Characteristics

- Clean and intentional layouts.
- Consistent spacing.
- Clear typography hierarchy.
- Subtle borders and surfaces.
- Restrained use of shadows.
- Organic visual elements used selectively.
- Generous negative space.
- Smooth but purposeful interactions.

## 5.3 Component Principles

All UI components should support:

- Default state.
- Hover state.
- Focus-visible state.
- Active state.
- Disabled state.
- Loading state where relevant.
- Error and success states where relevant.

Interactive elements must be keyboard accessible.

## 5.4 Component Aesthetic

Buttons:
- Clear visual hierarchy.
- Subtle transitions.
- Strong contrast.
- No excessive ornamental styling.

Cards:
- Warm surfaces.
- Subtle borders.
- Consistent radii.
- Image-led compositions where appropriate.

Navigation:
- Simple and intuitive.
- Persistent access to important portfolio sections.
- Clear active state.
- Avoid overly complex navigation metaphors.

Forms:
- Clear labels.
- Visible validation.
- Accessible focus states.
- Minimal friction.

## 5.5 Spacing and Shape

Use a consistent spacing scale based on 4px increments.

Recommended radius direction:
- Small controls: 6–8px.
- Standard cards: 12–16px.
- Large visual containers: 20–24px.

Avoid excessive rounded elements that make the experience feel generic.

## 5.6 Floating Surfaces & Apple Liquid Glass

Floating HUD and overlay surfaces—specifically the floating **Navbar**, **Wira Companion Bubble**, **Chat Panel**, and **Restore Pill**—use intentional **Apple-grade Liquid Glassmorphism** tuned to Nusantara tokens:

- **Material & Blur:** High-clarity translucency (`backdrop-blur-2xl backdrop-saturate-[1.8]`, or SVG displacement refraction on supported Chromium browsers for the Navbar) so underlying artwork and landscape colors remain softly legible without muddy haze.
- **Specular Rim & Elevation:** Crisp translucent outer border (`border-white/55` in light mode, `border-white/15` in dark mode), subtle top inner specular highlight (`inset 0 1px 1px`), and soft ambient shadow.
- **Adaptive Tinting & Contrast:**
  - *Light Mode:* Soft Ivory translucent frost (`bg-soft-ivory/68`) with Forest Ink (`#263A32`) typography to guarantee WCAG AA readability.
  - *Wayang Dark Mode:* Deep Charcoal translucent frost (`bg-[#1C201C]/68`) with Warm Parchment (`#EEE7D8`) typography and Antique Gold accents.
- **Clean Geometry:** Avoid jagged rotated border tails or overlapping double-blur layers; keep glass surfaces as clean, continuous floating capsules or rounded containers (`rounded-2xl` / `rounded-3xl` / `rounded-full`).
- **Motion:** Tactile spring transitions (`type: "spring"`) for active pill slides and bubble reveals, strictly honoring `prefers-reduced-motion`.

---

# 6. Core Website Experiences

The website consists of three primary experiential pillars.

## 6.1 Living Landscape

**Concept:** The world we belong to.

An interactive Romanticist interpretation of the Indonesian archipelago.

### Visual Experience
- Monumental landscapes.
- Layered atmospheric depth.
- Subtle fog and lighting.
- Natural environmental details.
- Civilization integrated into landscapes.

### Interactive Experience
- Parallax landscape layers.
- Subtle atmospheric movement.
- Scroll-based landscape transitions.
- Cursor-responsive depth where appropriate.
- Environmental discovery.
- Regional landscape transitions.

### Design Principle

The landscape should feel alive without becoming visually distracting.

Animations must remain subtle and lightweight.

## 6.2 Interactive Wayang Theatre

**Concept:** The wisdom that guides us.

A digital shadow theatre inspired by traditional Indonesian Wayang Kulit.

Wayang is a central cultural and philosophical feature, not merely decorative artwork.

### Visual Experience
- Authentic wayang kulit silhouettes.
- Traditional kelir-inspired presentation.
- Dramatic backlighting.
- Warm lighting and deep shadows.
- Subtle puppet movement.
- Traditional visual details.

### Interaction Concept

**The Theatre of Choices**

The visitor enters a digital theatre and encounters multiple characters.

Each character introduces philosophical values or moral dilemmas.

Possible experience stages:

1. The Gathering — The theatre introduces its characters.
2. The Encounter — A character presents a perspective.
3. The Choice — Visitors choose how to respond to a dilemma.
4. The Reflection — The experience reveals a philosophical interpretation.

### Character Inspirations

**Semar — Wisdom and Humility**
- Humility.
- Compassion.
- Wisdom.
- Understanding.

**Arjuna — Discipline and Focus**
- Self-control.
- Dedication.
- Learning.
- Concentration.

**Yudhistira — Integrity and Responsibility**
- Honesty.
- Moral principles.
- Accountability.
- Ethical decisions.

**Bima — Courage and Conviction**
- Courage.
- Strength.
- Determination.
- Action.

Character interpretations must respect the complexity of traditional wayang narratives.

### Interaction Principles

- Puppet movement should reflect traditional shadow theatre mechanics.
- Avoid generic 3D character animation.
- Sound must be optional.
- No autoplay audio.
- User choices should encourage reflection rather than create simplistic moral scores.

## 6.3 Journey of Creation

**Concept:** What we choose to create.

A personal archive of professional development, technical work, experiments, and projects.

### Visual Experience

Inspired by:
- Explorer journals.
- Historical archives.
- Scientific notebooks.
- Architectural sketches.
- Engineering documentation.

### Project Narrative Structure

Every major project should communicate:

1. The Question — What problem initiated the project?
2. The Observation — What was discovered through research?
3. The Blueprint — How was the solution designed?
4. The Construction — How was it implemented?
5. The Impact — What were the results and lessons?

### Interactive Features

- Interactive project timeline.
- Expandable architecture diagrams.
- Technical documentation.
- Experiment records.
- Project galleries.
- Demo and source code links.
- Development reflections.

The experience should demonstrate technical capability and critical thinking, not merely display technology logos.

---

# 7. Narrative Structure

The overall website follows a four-part narrative.

### ACT I — Belong

**The World We Inherit**

Introduces the natural world, civilization, and the relationship between humans and their environment.

Primary experience: Living Landscape.

### ACT II — Understand

**The Wisdom We Carry**

Explores philosophical values, moral dilemmas, and the importance of understanding before acting.

Primary experience: Interactive Wayang Theatre.

### ACT III — Create

**The Things We Build**

Introduces professional identity, technical capabilities, projects, and creative processes.

Primary experience: Journey of Creation.

### EPILOGUE — Leave a Legacy

**What We Leave Behind**

Reflects on long-term impact, responsibility, and meaningful contribution.

This section connects personal ambition with sustainability and responsibility.

---

# 8. Motion and Interaction Design

## 8.1 Motion Philosophy

Motion should communicate depth, atmosphere, transition, and feedback.

Avoid animation purely for decoration.

## 8.2 Motion Categories

**Environmental Motion**
- Clouds.
- Mist.
- Light.
- Water.
- Distant silhouettes.

**Narrative Motion**
- Landscape transitions.
- Wayang entrance and movement.
- Section transitions.
- Story progression.

**UI Motion**
- Hover feedback.
- Button interactions.
- Navigation transitions.
- Expandable content.
- Modal transitions.

## 8.3 Motion Guidelines

- Prefer subtle movement.
- Avoid excessive parallax.
- Avoid unnecessary scroll hijacking.
- Support reduced-motion preferences.
- Maintain smooth performance.
- Avoid animations that interfere with reading.
- Provide immediate interaction feedback.

---

# 9. Sustainability and Performance

Sustainability is both a philosophical and technical principle.

The website should reflect environmental awareness through efficient engineering.

Requirements:

- Optimize image formats and dimensions.
- Use responsive image delivery.
- Lazy-load noncritical assets.
- Avoid unnecessarily large background videos.
- Minimize JavaScript overhead.
- Use efficient animation techniques.
- Avoid excessive DOM complexity.
- Support low-powered devices.
- Maintain accessibility.
- Prioritize loading critical content.

The website should remain usable even when immersive effects are unavailable.

---

# 10. Responsive Design

The experience must adapt to desktop, tablet, and mobile.

### Desktop
- Full cinematic landscape compositions.
- Rich atmospheric layers.
- Expanded interactive theatre.
- Detailed project experiences.

### Tablet
- Reduced visual complexity.
- Simplified parallax.
- Adaptive content layouts.

### Mobile
- Prioritize readability and navigation.
- Simplify environmental animation.
- Use touch-friendly controls.
- Replace hover-only interactions.
- Preserve the core narrative.
- Provide accessible alternatives to complex visual experiences.

Do not force desktop interactions onto mobile devices.

---

# 11. Accessibility and Usability

The website must prioritize usability alongside visual identity.

Requirements:

- Semantic HTML.
- Keyboard navigation.
- Visible focus indicators.
- Accessible color contrast.
- Appropriate ARIA attributes.
- Descriptive alternative text.
- Reduced-motion support.
- Optional audio.
- Responsive typography.
- Clear navigation.
- No interaction dependent exclusively on color, hover, or sound.

Recruiters and visitors must be able to access professional information directly without completing the narrative experience.

---

# 12. Design Guardrails

## Always Do

- Preserve the Nusantara identity.
- Keep nature visually dominant.
- Integrate civilization naturally.
- Use authentic cultural references.
- Maintain clear UI hierarchy.
- Keep interactions meaningful.
- Balance artistic expression with usability.
- Use consistent typography and color tokens.
- Optimize performance.

## Avoid

- Generic tropical website aesthetics.
- Excessive batik patterns and ornamental decoration.
- Random cultural symbols without context.
- European Romanticism imagery with superficial tropical substitutions.
- Excessive paper textures.
- Overly decorative typography.
- Excessive parallax and scroll effects.
- Generic glassmorphism (flat blurry cards without specular rim, adaptive Nusantara tinting, or WCAG AA contrast discipline).
- Unnecessary gradients.
- Overly complex navigation.
- Turning the portfolio into a game that hides professional information.

---

# 13. Brand Essence

### Working Title

**The Living Archipelago**

### Core Statement

An exploration of nature, civilization, wisdom, and creation.

### Tagline

**Rooted in Wisdom, Shaped by Creation.**

### Design Philosophy

**Indonesian in Identity, Apple-grade in Execution.**

### Narrative

**Belong → Understand → Create → Leave a Legacy**

### Core Experience

1. Living Landscape — The world we belong to.
2. Interactive Wayang Theatre — The wisdom that guides us.
3. Journey of Creation — What we choose to create.

### Final Creative Direction

The Living Archipelago should feel like a living world inspired by the Indonesian archipelago, where monumental natural landscapes, cultural wisdom, and modern technological creation coexist.

It is not simply a showcase of technical skills.

It is a reflection of how the world shapes our perspective, how wisdom guides our decisions, and how our creations can contribute something meaningful to the world.