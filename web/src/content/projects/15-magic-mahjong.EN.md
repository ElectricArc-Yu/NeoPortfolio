
> **Project Note:** Due to development hardware migration, primary source archives were reorganized. The documentation below highlights core architectural design and logic prototypes.

## Architectural Overview

Designed with strict separation between gameplay logic and visual presentation layers (hybrid MVC / ECS-lite approach). Modular boundaries are enforced via Unity Assembly Definitions (.asmdef) to construct a high-performance, deterministic, and anti-cheat foundation for competitive tile games.

## Data Structures & Memory Optimization (DOD)

*   **Hand Management (HandList):** Applied Data-Oriented Design (DOD) principles, using Structure of Arrays (SoA) and bit-flags with virtual index mapping to achieve zero-allocation sorting during high-frequency manipulation
*   **Dynamic Serialization:** Engineered custom bit-field packing, compressing tile type, ownership, and special flags into a 32-bit composite to reduce bandwidth by ~60% compared to typical text formats
*   **Protocol Compaction:** Packed 10+ match rules and timer parameters into a compact 14-byte payload

## Networking & Synchronization

*   **Transport Layer:** Built on raw System.Net.Sockets TCP with custom Ring Buffer handling packet coalescing and fragmentation
*   **Deterministic Sync:** Utilized a shared RNG Seed + Salt architecture, ensuring client-side simulations strictly match authoritative server states to prevent client manipulation
*   **Batching Optimization:** Optimized initial tile dealing via chunked event sequences to reduce initial handshake overhead

## AI Decision Making (GOAP AI)

*   **Goal-Oriented Action Planning (GOAP):** Implemented `IGoalOrientedActionPlanning` with reverse-chaining algorithms to dynamically resolve optimal paths toward winning hands
*   **Hybrid Models:** Integrated Behavior Trees for deterministic sequence execution alongside reactive decision models

## Engineering Quality

*   **Test-Driven Quality:** Maintained high unit test coverage across serialization and RNG algorithms using NUnit
*   **Custom Tooling:** Authored reflection-based Unity Custom Inspector utilities to streamline inspection of nested generic structures
