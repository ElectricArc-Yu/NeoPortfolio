
## Project Context & Goals

**Hackathon Exploration:**
A 5-day hackathon project at AdventureX with a 5-person team. Explored applying Large Language Models (LLMs) to electronic Tabletop RPGs (TRPGs) to lower barriers to entry while testing dynamic narrative mechanics.

## Core Design Solutions

**"Dynamic Living World" Architecture:**
*   Extended the role of the LLM beyond a singular Game Master (Keeper) to embody the broader story world, dynamically handling narration, environmental responses, and distinct NPC interactions
*   Faithfully preserved Call of Cthulhu (COC) mechanics including dice checks, skill tests, and Sanity (SAN) management to maintain strategic depth

**Prompt Engineering & Data Modeling:**
*   Engineered layered prompt structures to enforce narrative tone and strict adherence to rule constraints
*   Designed data schemas tracking character and world states to keep numeric parameters synchronized with generated narratives

**Tool Development - RAG Clue Tool:**
Authored a Python-based RAG clue management utility to visually map relationships between locations, timeframes, NPCs, and evidence, streamlining structured scenario data entry.

## Deliverables & Takeaways

**Outcomes:**
*   Delivered a functional, playable prototype within 5 days, receiving constructive reception during demo showcases
*   Gained practical insights into coupling LLM outputs with deterministic game state machines and data models
