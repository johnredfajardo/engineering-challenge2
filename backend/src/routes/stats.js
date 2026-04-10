const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();
const DATA_PATH = path.join(__dirname, "../../../data/items.json");

// Fix - Implement in-memory caching with TTL
let cache = null;
let cacheTime = 0;
const CACHE_TTL_MS = 60000; // 1 minute

function invalidateCache() {
  cache = null;
}

// GET /api/stats
router.get("/", async (_req, res, next) => {
  try {
    if (!cache || Date.now() - cacheTime > CACHE_TTL_MS) {
      const raw = await fs.promises.readFile(DATA_PATH, "utf8");
      const items = JSON.parse(raw);
      cache = {
        total: items.length,
        averagePrice:
          items.reduce((acc, cur) => acc + cur.price, 0) / items.length,
      };
      cacheTime = Date.now();
    }

    res.json(cache);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
module.exports.invalidateCache = invalidateCache;
