import { Router } from "express";
import type { Pool } from "pg";
import { requireAuth, allowRoles } from "../security/sessions.js";

const toolCatalog = [
  {
    name: "inventory.stock_summary",
    description: "Aggregate active-product and zero-stock counts.",
    riskTier: "T0_READ",
    dataClass: "internal_aggregate",
    readOnly: true,
  },
  {
    name: "inventory.expiry_summary",
    description: "Aggregate expired and next-30-day expiry batch counts and quantities; no batch or supplier details.",
    riskTier: "T0_READ",
    dataClass: "internal_aggregate",
    readOnly: true,
  },
] as const;

const toolLoaders = {
  "inventory.stock_summary": () => import("../agent/servers/inventory/stock-summary.js"),
  "inventory.expiry_summary": () => import("../agent/servers/inventory/expiry-summary.js"),
};

export function agentToolRoutes(pool: Pool) {
  const router = Router();
  router.use(requireAuth(pool), allowRoles("owner", "manager"));

  router.get("/", (_req, res) => res
    .setHeader("Cache-Control", "no-store")
    .json({
      tools: toolCatalog,
      discovery: "Tool implementation is loaded only when invoked.",
      policy: {
        readOnly: true,
        writeActionsEnabled: false,
        externalProviderConnected: false,
        customerDataReturned: false,
      },
    }));

  router.post("/", async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    const toolName = typeof req.body?.tool === "string" ? req.body.tool : "";
    const loadTool = toolLoaders[toolName as keyof typeof toolLoaders];
    if (!loadTool) return res.status(404).json({ error: "Unknown tool." });
    try {
      const tool = await loadTool();
      const result = await tool.run(pool);
      return res.json({ ok: true, tool: tool.name, result, bounded: true, readOnly: true, actorId: req.user!.id });
    } catch {
      return res.status(503).json({ error: "Tool execution failed." });
    }
  });
  return router;
}
