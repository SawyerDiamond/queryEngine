# Dashboard Style Guide

A comprehensive styling reference for the Query Engine dashboard, derived from the HomePage design system. This guide ensures visual consistency across all dashboard components.

---

## Design Philosophy

The design follows a **space/sci-fi aesthetic** with a technical, data-driven feel. Key characteristics:

- **Dark, immersive backgrounds** with deep void colors
- **Monospace typography** for a technical/terminal aesthetic
- **Subtle glows and gradients** for visual hierarchy
- **Wide letter-spacing** on labels for a futuristic feel
- **Minimalist borders** and corner brackets as decorative elements

---

## Color Palette

### Core Colors

| Token                 | Value                       | Usage                                   |
| --------------------- | --------------------------- | --------------------------------------- |
| `--color-void`        | `#08090b`                   | Primary background                      |
| `--color-void-depth`  | `#020202`                   | Deeper background for nested elements   |
| `--color-starlight`   | `#c0b08e`                   | Primary text, borders, icons            |
| `--color-mars-glow`   | `#e06c2d`                   | Accent for IDs, warnings, active states |
| `--color-nebula-teal` | `#3eb489`                   | Success, values, positive actions       |
| `--color-faint-line`  | `rgba(192, 176, 142, 0.15)` | Subtle borders, dividers                |
| `--color-strong-line` | `rgba(192, 176, 142, 0.4)`  | Emphasized borders (table headers)      |

### Color Usage Guidelines

```
┌─────────────────────────────────────────────────────────────────┐
│  BACKGROUND HIERARCHY                                           │
│                                                                 │
│  void-depth ← Deepest (inputs, code blocks)                    │
│  void       ← Standard background                              │
│  black/20-30← Panels, overlays                                 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│  TEXT COLOR SEMANTICS                                           │
│                                                                 │
│  starlight   ← Default text, labels                            │
│  mars-glow   ← IDs, references, hover states, warnings         │
│  nebula-teal ← Values, numbers, success states, CTAs           │
│  white/80    ← High emphasis (SQL keywords)                    │
└─────────────────────────────────────────────────────────────────┘
```

---

## Typography

### Font Family

```css
font-family: "Space Mono", monospace;
```

All text uses Space Mono for a consistent terminal/technical aesthetic.

### Font Sizes

| Size        | Usage                    |
| ----------- | ------------------------ |
| `28px`      | Large query input text   |
| `13px`      | SQL output, code         |
| `12px` (xs) | Table body, general text |
| `11px`      | Buttons                  |
| `10px`      | Secondary buttons, hints |
| `9px`       | Labels, badges, metadata |

### Letter Spacing

| Token            | Value    | Usage                     |
| ---------------- | -------- | ------------------------- |
| `tracking-wider` | `0.3em`  | Technical labels          |
| `tracking-wide`  | `0.2em`  | Buttons, hints            |
| `tracking-std`   | `0.05em` | Table cells, general text |
| `0.15em`         | —        | Table headers, badges     |
| `0.1em`          | —        | Small buttons, tooltips   |

---

## Component Patterns

### 1. Technical Labels

Used for section headers and metadata. Features a small square icon.

```tsx
<LabelTechnical>Section Name</LabelTechnical>
```

**Styling:**

- Font size: `9px`
- Letter spacing: `0.3em`
- Text transform: `uppercase`
- Opacity: `50%`
- Icon: `8x8px` bordered square
- Margin bottom: `1.5rem` (24px)

### 2. Panels/Cards

Panels use subtle borders and optional background tints.

```css
/* Standard panel */
.panel {
  border: 1px solid var(--color-faint-line);
  background: transparent;
  padding: 1.5rem;
}

/* Elevated panel (for code, inputs) */
.panel-elevated {
  background: rgba(0, 0, 0, 0.2); /* or bg-black/20 */
  border: 1px solid var(--color-faint-line);
}

/* Deep panel (for inputs, code blocks) */
.panel-deep {
  background: var(--color-void-depth) / 50%;
  border: 1px solid var(--color-faint-line);
  border-radius: 0.5rem;
}
```

### 3. Corner Brackets (Decorative)

Used on featured panels to create a framed, technical look.

```tsx
const CornerBracket = ({ position }) => (
  <div
    className={`absolute w-2 h-2 border border-starlight ${positionClasses}`}
  />
);
```

Position classes remove inner borders:

- `top-left`: `border-r-0 border-b-0`
- `top-right`: `border-l-0 border-b-0`
- `bottom-left`: `border-r-0 border-t-0`
- `bottom-right`: `border-l-0 border-t-0`

### 4. Buttons

#### Primary Button (Action)

```css
.process-btn {
  background: transparent;
  color: var(--color-starlight);
  border: 1px solid var(--color-starlight);
  padding: 1rem 2rem;
  font-size: 11px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  transition: all 0.3s ease-out;
}

.process-btn:hover {
  background: var(--color-starlight);
  color: var(--color-void);
  box-shadow: 0 0 20px rgba(192, 176, 142, 0.3);
}
```

#### Execute Button (Teal CTA)

```css
.execute-btn {
  background: rgba(62, 180, 137, 0.2); /* nebula-teal/20 */
  color: var(--color-nebula-teal);
  border: 1px solid rgba(62, 180, 137, 0.5);
  padding: 0.75rem 1.5rem;
  font-size: 11px;
  letter-spacing: 0.15em;
}

.execute-btn:hover {
  background: var(--color-nebula-teal);
  color: var(--color-void);
}
```

#### Toggle/Secondary Button

```css
.view-btn {
  background: transparent;
  color: rgba(192, 176, 142, 0.5); /* starlight/50 */
  border: 1px solid var(--color-faint-line);
  padding: 0.5rem 1rem;
  font-size: 10px;
  letter-spacing: 0.15em;
}

.view-btn.active {
  color: var(--color-nebula-teal);
  border-color: rgba(62, 180, 137, 0.5);
  background: rgba(62, 180, 137, 0.1);
}
```

### 5. Tables

```css
.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
}

.data-table th {
  text-align: left;
  font-weight: normal;
  color: var(--color-starlight);
  opacity: 0.5;
  font-size: 9px;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--color-strong-line);
}

.data-table td {
  padding: 1rem 0;
  border-bottom: 1px solid var(--color-faint-line);
  letter-spacing: 0.05em;
}

/* Hover state */
.data-table tr:hover td {
  color: var(--color-mars-glow);
  text-shadow: 0 0 8px rgba(224, 108, 45, 0.4);
}
```

**Cell Color Semantics:**

- ID/Reference columns: `text-mars-glow`
- Value/Amount columns: `text-nebula-teal`
- Standard columns: `text-starlight`

### 6. Inputs

```css
.nl-query-input {
  background: rgba(2, 2, 2, 0.5); /* void-depth/50 */
  border: 1px solid var(--color-faint-line);
  border-radius: 0.5rem;
  color: var(--color-starlight);
  font-family: "Space Mono", monospace;
  font-size: 1rem;
  padding: 1rem;
  resize: none;
  transition: all 0.2s;
}

.nl-query-input:focus {
  outline: none;
  border-color: rgba(192, 176, 142, 0.5);
}

.nl-query-input::placeholder {
  color: rgba(192, 176, 142, 0.3);
}
```

### 7. File Upload Zone

```css
.file-upload-zone {
  border: 2px dashed var(--color-faint-line);
  border-radius: 0.5rem;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}

.file-upload-zone:hover,
.file-upload-zone.dragging {
  border-color: var(--color-nebula-teal);
  background: rgba(62, 180, 137, 0.05);
}

.file-upload-zone.has-file {
  border-style: solid;
  border-color: rgba(62, 180, 137, 0.5);
}
```

### 8. Charts

```css
.chart-container {
  height: 150px;
  width: 100%;
  border: 1px solid var(--color-faint-line);
  display: flex;
  align-items: flex-end;
  padding: 1.25rem;
  gap: 0.25rem;
  position: relative;
}

.chart-bar {
  flex: 1;
  opacity: 0.6;
  transition: height 1s ease-out;
  background: linear-gradient(to top, var(--color-nebula-teal), transparent);
}
```

---

## Animations

### Blink (Cursor)

```css
@keyframes blink {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
}

.animate-blink {
  animation: blink 1s step-end infinite;
}
```

### Pulse (Mars Glow)

```css
@keyframes pulse-mars {
  0% {
    opacity: 0.6;
    transform: scale(1);
  }
  100% {
    opacity: 0.8;
    transform: scale(1.1);
  }
}

.animate-pulse-mars {
  animation: pulse-mars 10s infinite alternate ease-in-out;
}
```

### Text Glow

```css
.text-glow-mars {
  text-shadow: 0 0 8px rgba(224, 108, 45, 0.4);
}
```

---

## Layout Patterns

### Dashboard Grid (3-Column)

```css
.dashboard-page {
  display: grid;
  grid-template-columns: 280px 1fr 320px;
  height: 100%;
  overflow: hidden;
}
```

- **Left sidebar** (280px): Schema explorer, saved queries, file upload
- **Main content** (1fr): Query input, results table/chart
- **Right panel** (320px): Generated SQL display, stats

### Spacing Scale

| Tailwind | Pixels | Usage                     |
| -------- | ------ | ------------------------- |
| `p-6`    | 24px   | Standard panel padding    |
| `p-10`   | 40px   | Large panel padding       |
| `p-15`   | 60px   | Hero section padding      |
| `gap-6`  | 24px   | Between major elements    |
| `gap-4`  | 16px   | Between related elements  |
| `gap-2`  | 8px    | Between small elements    |
| `mb-6`   | 24px   | After section labels      |
| `mb-4`   | 16px   | Standard vertical spacing |

---

## Borders

| Type          | Value                                | Usage                   |
| ------------- | ------------------------------------ | ----------------------- |
| Faint         | `1px solid var(--color-faint-line)`  | Panels, table rows      |
| Strong        | `1px solid var(--color-strong-line)` | Table headers, dividers |
| Starlight     | `1px solid var(--color-starlight)`   | Buttons, active states  |
| Teal accent   | `1px solid rgba(62, 180, 137, 0.5)`  | Active toggles, success |
| Dashed upload | `2px dashed var(--color-faint-line)` | Upload zones            |

---

## SQL Syntax Highlighting

```tsx
// Keywords (SELECT, FROM, WHERE, etc.)
<span className="text-white font-bold opacity-80">SELECT</span>

// Functions (DATE_SUB, SUM, etc.)
<span className="text-starlight">DATE_SUB</span>

// Numbers and values
<span className="text-nebula-teal">5000</span>

// Blinking cursor
<span className="inline-block w-2.5 h-[1.2em] bg-mars-glow align-text-bottom animate-blink" />
```

---

## Best Practices

1. **Always use `tracking-` classes** for labels and buttons to maintain the technical aesthetic
2. **Use semantic color tokens** — mars-glow for IDs/warnings, nebula-teal for values/success
3. **Maintain low opacity** on secondary text (50% for labels, 30% for hints)
4. **Apply hover states** with color transitions and optional glow effects
5. **Use `cursor-crosshair`** on data rows for a technical feel
6. **Keep backgrounds dark** — use void-depth for inputs, black/20-30 for panels
7. **Add corner brackets** to feature panels for visual interest
8. **Use the LabelTechnical component** for all section headers

---

## Quick Reference: Common Classes

```
/* Text colors */
.text-starlight         — Primary text
.text-mars-glow         — IDs, warnings, hover
.text-nebula-teal       — Values, success

/* Borders */
.border-faint-line      — Subtle borders
.border-strong-line     — Emphasized borders
.border-starlight       — Button borders

/* Backgrounds */
.bg-void                — Primary background
.bg-void-depth          — Deeper background
.bg-black/20            — Panel overlay

/* Typography */
.font-mono              — Always (Space Mono)
.text-xs                — 12px body text
.text-[9px]             — Labels
.tracking-[0.3em]       — Technical labels
.tracking-[0.2em]       — Buttons
.uppercase              — Labels, buttons

/* Effects */
.text-glow-mars         — Orange glow on text
.animate-blink          — Cursor animation
.transition-all duration-200  — Smooth hovers
```

## Dashboard Feature Roadmap

This section outlines the functional components of the dashboard, categorized by their current implementation and planned future enhancements.

### 1. Data Ingestion & Context

| Feature                | Current State                                                | Potential Extensions                                                                       |
| :--------------------- | :----------------------------------------------------------- | :----------------------------------------------------------------------------------------- |
| **File Upload**        | CSV ingestion with basic schema extraction.                  | support for Parquet, JSON, and direct SQL connector integrations.                          |
| **Schema Explorer**    | Table/Column browsing with basic metadata (type, row count). | Relationship visualization (FK lines), column statistics (min/max/avg), and data previews. |
| **Context Management** | Static database context.                                     | Ability to "Pin" specific tables or columns to prioritize them in NL-to-SQL generation.    |

### 2. Querying & Generation

| Feature            | Current State                                            | Potential Extensions                                                                           |
| :----------------- | :------------------------------------------------------- | :--------------------------------------------------------------------------------------------- |
| **NL Input**       | Multiline textarea with basic "Execute" action.          | Autocomplete for table/column names within the natural language prompt.                        |
| **SQL Generation** | Real-time syntax highlighting with "terminal" aesthetic. | **Interactive SQL Editor**: Manual overrides of generated SQL to fine-tune results.            |
| **AI Explanation** | Basic SQL display.                                       | "Explanation" panel that breaks down the query logic in plain English for non-technical users. |

### 3. Data Visualization & Output

| Feature           | Current State                                              | Potential Extensions                                                                                               |
| :---------------- | :--------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------- |
| **Results Table** | Technical grid with crosshair focus and semantic coloring. | In-cell editing/filtering and column sorting.                                                                      |
| **Visual Charts** | Basic bar chart toggle.                                    | **Smart Visualizer**: Automatically suggests the best chart type (Line, Pie, Scatter) based on the data structure. |
| **Data Export**   | Basic .CSV download.                                       | Export to PDF reports, Excel with formatting, or live Google Sheets connections.                                   |

### 4. Workflow & Persistence

| Feature           | Current State                             | Potential Extensions                                                                           |
| :---------------- | :---------------------------------------- | :--------------------------------------------------------------------------------------------- |
| **Saved Queries** | Basic list with persistence and deletion. | **Folders/Tags**: Organizing queries by project or research theme.                             |
| **Query Stats**   | Execution time and row count metrics.     | **Resource Tracking**: Visualizing "Cost" or "Compute" units for heavy queries.                |
| **History**       | Transient session history.                | Visual timeline of all executed queries with the ability to "Time Travel" to previous results. |

---

## Future Design Extensions (Visual)

To further wring out the "Space/Sci-Fi" aesthetic in future updates, consider:

1.  **Dymaxion Layouts**: Non-standard grid arrangements for secondary data widgets.
2.  **Neon Overlays**: Occasional signal-interference or "glitch" animations for data loading states.
3.  **Active Monitoring**: Subtle background "ping" animations in the schema explorer to indicate live data connections.
4.  **Glassmorphism**: More aggressive use of `backdrop-filter: blur()` on modal overlays (e.g., when saving a query).
5.  **Soundscape (Optional)**: Low-frequency "hum" or mechanical "clicks" on button actions to reinforce the physical-interface feel.

---

_Generated from Query Engine HomePage design — Last updated February 2026_
