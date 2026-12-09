# Changelog

All notable changes to this project are documented in this file.

## [0.2.2.0] - 2026-12-09

### Changed

- Show work experience newest-first, from the 2026 TMT role back to the 2021 Bazic role.
- Correct the CarNow tenure to 2024 - 2025.
- Replace the Toyota Alphard review with the newly supplied YouTube short.
- Carry the supplied TMT eVAN 76 title, role line, and description on that review card.
- Label the experience reel `VIDEO INTRO` instead of behind-the-scenes footage.
- Move VJ / Content Creator ahead of Video Quảng Cáo, swapping both slides and their navigation entries.

## [0.2.1.0] - 2026-12-08

### Changed

- Group product reviews with VJ / Content Creator videos on one page, removing the separate navigation entry.
- Show all six creator and review videos in one three-column grid with no separate Review heading.
- Include VJ in the portfolio role labels and the TMT Media Specialist role.

## [0.2.0.0] - 2026-12-08

### Added

- Add a dedicated VJ / Content Creator page with three supplied short-form videos.
- Use the uploaded collage for softly blurred backgrounds across the portfolio sections.
- Add the TMT automotive media role and the supplied product-review content.

### Changed

- Reorder the portfolio navigation to keep product reviews and VJ work on separate pages.
- Update the introduction to describe content creation, hosting and video production.
- Make the expanded navigation fit more screen widths and stack review cards on phones.

## [0.1.1.0] - 2026-08-30

### Added

- Present S4 and S5 as paired horizontal YouTube showcases, S6 and S7 as paired portrait showcases, and S8 as a mixed horizontal-and-portrait showcase.
- Show a persistent title and description for every portfolio video, with click-to-load YouTube controls and verified sample content.

### Changed

- Make production Vite builds target the `/portfolio/` GitHub Pages project path by default while keeping local development at `/`.

### Fixed

- Recover from invalid or blocked YouTube embeds by loading a browser-accessible native video fallback without changing the requested stage ratio.

## [0.1.0.1] - 2026-08-30

### Changed

- Make full-slide navigation settle with shorter travel and a natural decelerating arrival.
- Let the non-sticky header follow section scrolling through a damped spring instead of snapping immediately.
- Preserve effectively instant transitions when reduced motion is requested.

## [0.1.0.0] - 2026-08-30

### Added

- Publish the filmmaker portfolio automatically to GitHub Pages from `main`.
- Present an original responsive golden-portal backdrop across every portfolio section.
- Provide a contrast-aware fine-pointer trail, accessible mobile navigation, and keyboard-friendly experience controls.
- Verify shared navigation, media, cursor, and reduced-motion behavior with dependency-free tests.

### Changed

- Standardize project videos on responsive 16:9 stages while preserving portrait footage with contained framing.
- Load native and YouTube media only for the active slide to avoid hidden playback and network work.
- Make the full-width navigation scroll away with each section instead of remaining fixed.
- Reduce the portrait build asset from 16.6 MB to approximately 61 kB and keep portal assets below 44 kB each.

### Fixed

- Preserve keyboard scrolling inside long sections before changing slides.
- Trap and restore focus correctly in the mobile navigation drawer.
- Keep visible focus indicators on primary controls and timeline entries.
