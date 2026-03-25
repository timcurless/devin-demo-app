/**
 * In-memory user store.
 * Simulates a small database for demo purposes.
 */
const users = [
  { id: 1, name: "Alice Nakamura",  email: "alice@example.com",  role: "admin",     active: true  },
  { id: 2, name: "Bob Okonkwo",     email: "bob@example.com",    role: "developer", active: true  },
  { id: 3, name: "Carol Mendes",    email: "carol@example.com",  role: "developer", active: false },
  { id: 4, name: "David Reyes",     email: "david@example.com",  role: "viewer",    active: true  },
  { id: 5, name: "Eva Lindström",   email: "eva@example.com",    role: "admin",     active: true  },
  { id: 6, name: "Frank Osei",      email: "frank@example.com",  role: "developer", active: true  },
  { id: 7, name: "Grace Tanaka",    email: "grace@example.com",  role: "viewer",    active: false },
];

const VALID_ROLES = ["admin", "developer", "viewer"];

module.exports = { users, VALID_ROLES };
