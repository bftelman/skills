# Figma MCP Integration Guide

The **Figma Model Context Protocol (MCP)** server allows AI assistants to interact directly with Figma design files. This guide details when and how to leverage Figma MCP alongside the primary Playwright DOM-first workflow.

---

## 1. When to Use Figma MCP vs. Playwright DOM Capture

| Workflow Need | Recommended Tool | Why |
|---|---|---|
| **Local App UI Mockups & Feature Proposals** | **Playwright DOM Capture** (Default) | 100% code fidelity. Uses actual rendered components, CSS variables, fonts, and SVG sprites. Zero cost, runs completely offline on `localhost`. |
| **Design System Token Synchronization** | **Figma MCP** | Extracts official color variables, typography styles, and spacing tokens directly from design system files into CSS/JSON. |
| **Translating Figma Specs into Production Code** | **Figma MCP** | Reads node trees, auto-layout hierarchies, and visual styles to inform front-end component implementations. |
| **Pushing AI Variants to Figma Canvas** | **Figma MCP (Remote Server)** | Creates new frames and components in a shared Figma team file for non-technical stakeholders to review. |

---

## 2. Configuration & Setup

### Option A: Official Figma MCP Server (Remote / Desktop Bridge)
Recommended by Figma for both reading design context and writing to the canvas.

1. **Prerequisites**:
   - A Figma account with API access.
   - For writing to the canvas: A remote server connection and an authorized Figma seat outside personal drafts.
2. **Client Configuration** (e.g., in Claude Code, Antigravity, or Cursor):
   ```json
   {
     "mcpServers": {
       "figma": {
         "command": "npx",
         "args": ["-y", "@figma/mcp-server"],
         "env": {
           "FIGMA_ACCESS_TOKEN": "<your-figma-personal-access-token>"
         }
       }
     }
   }
   ```

### Option B: Community Developer Context Server (`figma-developer-mcp`)
Lightweight read-only server specialized for design-to-code workflows.
```json
{
  "mcpServers": {
    "figma-developer": {
      "command": "npx",
      "args": ["-y", "figma-developer-mcp", "--stdio"],
      "env": {
        "FIGMA_API_KEY": "<your-figma-personal-access-token>"
      }
    }
  }
}
```

---

## 3. Core MCP Tool Operations

1. **`get_file_nodes` / `get_file`**:
   - Fetches the JSON AST of a Figma document or specific node ID.
   - Inspects auto-layout properties (`layoutMode: "HORIZONTAL" | "VERTICAL"`, `itemSpacing`, `paddingLeft`).
2. **`get_variables` / `get_styles`**:
   - Fetches design tokens (colors, font styles, border radii).
   - Generates or updates CSS custom properties in `styles.css`.
3. **`create_frame` / `update_node`** (Remote MCP only):
   - Generates native Figma shapes, text elements, and auto-layout frames from AI design specs.

---

## 4. Best Practices & Boundaries

1. **Never treat Figma as a substitute for the running browser**:
   - Figma renders with canvas/vector math; web browsers render with CSS box models, subpixel text rasterization, and responsive flex/grid scrollers.
   - Always verify the final visual outcome in a real browser viewport before signing off.
2. **Token Harmony**:
   - Ensure Figma variable names (e.g., `Color/Surface/Primary`, `Space/16`) map 1-to-1 with CSS tokens (e.g., `var(--surface)`, `var(--space-6)`).
