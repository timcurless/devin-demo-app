const express = require("express");
const { users, VALID_ROLES } = require("../data/users");

const router = express.Router();

/**
 * GET /users
 *
 * Returns a list of users. Supports optional query params:
 *   ?role=admin|developer|viewer  — filter by role
 *   ?active=true|false            — filter by active status
 *
 * BUG: When `role` is omitted, `role.toLowerCase()` throws:
 *   TypeError: Cannot read properties of undefined (reading 'toLowerCase')
 *   → HTTP 500
 *
 * Expected behaviour: if `role` is not provided, return all users
 * (optionally filtered by `active`).
 */
router.get("/", (req, res) => {
  const { role, active } = req.query;

  // ❌ BUG IS HERE — no guard before calling .toLowerCase()
  //    Should be: const normalizedRole = role ? role.toLowerCase() : null;
  const normalizedRole = role.toLowerCase();

  if (!VALID_ROLES.includes(normalizedRole)) {
    return res.status(400).json({
      error: `Invalid role. Must be one of: ${VALID_ROLES.join(", ")}`,
    });
  }

  let result = users.filter((u) => u.role === normalizedRole);

  if (active !== undefined) {
    const isActive = active === "true";
    result = result.filter((u) => u.active === isActive);
  }

  res.json({ count: result.length, users: result });
});

/**
 * GET /users/:id
 * Returns a single user by numeric ID.
 */
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);

  if (isNaN(id)) {
    return res.status(400).json({ error: "Invalid user ID" });
  }

  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({ error: `User ${id} not found` });
  }

  res.json(user);
});

module.exports = router;
