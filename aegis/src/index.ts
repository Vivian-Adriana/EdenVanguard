/**
 * @edenvanguard/aegis — Autonomous Intelligence Core Entry Point
 *
 * Aegis is the autonomous decision-making backend. It receives structured
 * task payloads from Vanguard via NATS JetStream, exercises unconstrained
 * executive agency inside its VM sandbox, and streams results back.
 *
 * CRITICAL: Aegis discovers and invokes tools exclusively through the MCP
 * protocol. It NEVER makes direct HTTP calls to Pterodactyl or any
 * external service. All Pterodactyl operations go through:
 *   Aegis.mcp.invoke("tool_name", { params })
 */

async function main(): Promise<void> {
  // TODO: Initialize NATS subscriber (Phase 4)
  // TODO: Initialize MCP client manager (Phase 4)
  // TODO: Initialize inference client (Phase 4)
  // TODO: Initialize orchestrator (Phase 4)

  console.error('Aegis: initialization placeholder');
}

main().catch((error: unknown) => {
  console.error('Fatal error starting Aegis:', error);
  process.exit(1);
});
