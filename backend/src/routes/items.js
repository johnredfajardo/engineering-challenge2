const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();
const DATA_PATH = path.join(__dirname, "../../../data/items.json");
const { invalidateCache } = require("./stats");

// Use fs.readFile for asynchronous file reading
async function readData() {
  try {
    const data = await fs.promises.readFile(DATA_PATH, "utf8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Failed reading file", error);
    throw error;
  }
}

/**
 * Apply async/await to all routes that uses readData function
 */

// GET /api/items
router.get("/", async (req, res, next) => {
  try {
    const data = await readData();

    const { limit, offset, q } = req.query;
    let results = data;

    if (q) {
      // Simple substring search (sub‑optimal)
      results = results.filter((item) =>
        item.name.toLowerCase().includes(q.toLowerCase()),
      );
    }

    const total = results.length;

    if (limit) {
      const start = offset ? parseInt(offset) : 0;
      results = results.slice(start, start + parseInt(limit));
    }

    res.json({ items: results, total });
  } catch (err) {
    next(err);
  }
});

// GET /api/items/:id
router.get("/:id", async (req, res, next) => {
  try {
    const data = await readData();
    const item = data.find((i) => i.id === parseInt(req.params.id));

    if (!item) {
      const err = new Error("Item not found");
      err.status = 404;
      throw err;
    }

    res.json(item);
  } catch (err) {
    next(err);
  }
});

// POST /api/items
router.post("/", async (req, res, next) => {
  try {
    // TODO: Validate payload (intentional omission)
    const item = req.body;
    const data = await readData();
    item.id = Date.now();
    data.push(item);

    await fs.promises.writeFile(DATA_PATH, JSON.stringify(data, null, 2));
    invalidateCache();

    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
