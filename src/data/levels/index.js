// Auto-aggregates every levelNN.js file in this folder, sorted by id.
// Drop a new level file in and it appears in the app automatically.
const modules = import.meta.glob('./level*.js', { eager: true })

const levels = Object.values(modules)
  .map((m) => m.default)
  .filter(Boolean)
  .sort((a, b) => a.id - b.id)

export default levels

export const levelById = (id) => levels.find((l) => l.id === id)
