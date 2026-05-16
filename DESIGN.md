---
name: The Tactical Archive
description: A high-precision industrial portfolio for data expertise.
colors:
  primary: "#00ff41" # Phosphor Green
  neutral-ink: "#05070a" # Deep Ink Black
  neutral-bg: "#0a0c10"
  surface-grid: "#1a1c23"
  text-high: "#ffffff"
  text-muted: "#6b7280"
typography:
  display:
    fontFamily: "Syne, sans-serif"
    fontWeight: 800
    letterSpacing: "-0.04em"
  mono:
    fontFamily: "JetBrains Mono, monospace"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  none: "0px"
  sm: "2px"
spacing:
  grid: "1rem"
---

# Design System: The Tactical Archive

## 1. Overview

**Creative North Star: "The Technical Manual"**

This system is built on the logic of a physical technical manual or a high-precision blueprint. It rejects decorative elements in favor of structural honesty. Everything is gridded, measured, and high-contrast.

**Key Characteristics:**
- **Zero Radius**: Sharp edges only. Roundness is for consumers; precision is for analysts.
- **Visible Grid**: Use 1px rules to define sections and boundaries.
- **Industrial Accents**: Phosphor Green (#00ff41) signals "action" and "caution" (insight).

## 2. Colors

**Color Strategy: Drenched (Ink Black + High-Energy Green)**

### Primary
- **Phosphor Green** (#00ff41): Used exclusively for call-to-actions, status highlights, and critical insights. High energy, high authority.

### Neutral
- **Deep Ink Black** (#05070a): The primary canvas color. Solid, heavy, authoritative.
- **Surface Grid** (#1a1c23): For subtle rules and grid backgrounds.
- **High White** (#ffffff): For primary typography.

## 3. Typography

**Display Font:** Syne (Extra Bold)
**Body/Data Font:** JetBrains Mono

### Hierarchy
- **Display**: Syne (Extra Bold, 800). Large scale (6rem+). Tight tracking.
- **Headline**: Syne (Bold, 700). High weight contrast with body.
- **Body/Mono**: JetBrains Mono. All data, descriptions, and labels are in Mono to maintain the technical manual feel.

## 4. Elevation

**The Flat-Mechanical Rule.** This system does not use shadows. Depth is conveyed through "layered surfaces" (background color shifts) and "visible enclosures" (1px borders).

## 5. Components

### Buttons
- **Shape**: Sharp (0px radius).
- **Style**: Solid Phosphor Green or Heavy White border.
- **States**: Invert colors on hover. No transitions; instantaneous "mechanical" state change.

### Cards (Project Tiles)
- **Style**: Heavy 1px borders, labeled corners with "coordinates" or "metadata."
- **Background**: Deep Ink Black.

## 6. Do's and Don'ts

### Do:
- **Do** use `uppercase` for all small labels and metadata.
- **Do** use `border-t` and `border-l` to create visible grid intersections.
- **Do** treat "Business Impact" as a "Critical Alert" (Green background).

### Don't:
- **Don't** use border-radius > 2px.
- **Don't** use standard sans-serif (Inter/Arial) for body text; use Mono.
- **Don't** use soft shadows or blurred backgrounds.
