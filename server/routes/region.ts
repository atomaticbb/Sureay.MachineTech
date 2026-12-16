import { Router, Request, Response } from "express";
import geoip from "geoip-lite";
import { CONSENT_REQUIRED_COUNTRIES } from "../../shared/consent-region.js";

const router = Router();

/**
 * GET /api/region
 * Returns whether the visitor's country requires explicit consent.
 * Used by the client to decide whether to show the cookie banner.
 */
router.get("/region", (req: Request, res: Response) => {
  const forwarded = req.headers["x-forwarded-for"] as string | undefined;
  const ip =
    (forwarded ? forwarded.split(",")[0].trim() : null) ||
    req.socket.remoteAddress ||
    "";

  const geo = geoip.lookup(ip);
  const country = geo?.country ?? "XX";
  const requiresConsent = CONSENT_REQUIRED_COUNTRIES.has(country);

  // Cache for 24h — country doesn't change per visitor
  res.set("Cache-Control", "private, max-age=86400");
  res.json({ requiresConsent, country });
});

export default router;
