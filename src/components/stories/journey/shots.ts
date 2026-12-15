// Camera width, elevation, orbit and height. Each shot is a complete resting pose.
type Shot = {
  camera: [number, number, number, number]
  desk?: boolean
  projects?: boolean
  code?: boolean
  site?: boolean
  network?: boolean
  book?: boolean
  open?: boolean
  question?: boolean
  ticket?: boolean
  strike?: boolean
  free?: boolean
  stack?: number
  scattered?: boolean
  laptop?: boolean
  lid?: boolean
}

export const shots = {
  desk:   { camera: [8.95, 22, 26, 1.58], desk: true, book: true, stack: 2 },
  projects: { camera: [5.95, 10, -10, 1.94], desk: true, projects: true },
  code:   { camera: [6.4, 13, -13, 1.96], desk: true, code: true },
  cover:  { camera: [4.95, 55, 25, .26], book: true },
  origin: { camera: [5.4, 38, -18, .33], book: true },
  study:  { camera: [6.7, 62, -13, .34], book: true, open: true },
  notes:  { camera: [7.6, 42, 12, 1.1], book: true, stack: 5 },
  question: { camera: [6.65, 62, 18, .33], book: true, open: true },
  missing:  { camera: [6.1, 69, -13, .4], book: true, open: true, question: true },
  tuition:  { camera: [5.4, 47, 19, .42], book: true, ticket: true },
  price:    { camera: [5.05, 75, 8, .3], book: true, ticket: true },
  refuse:   { camera: [4.55, 60, -9, .4], book: true, ticket: true, strike: true },
  idea:     { camera: [5.5, 37, 19, 1.05], book: true, ticket: true, strike: true },
  free:     { camera: [5.1, 61, 9, .63], book: true, ticket: true, free: true },
  team:     { camera: [5.6, 38, -23, .58], book: true, stack: 2 },
  write:    { camera: [6.25, 48, 13, .85], book: true, stack: 4 },
  equal:    { camera: [6.4, 21, 22, 1.24], book: true, stack: 5 },
  library:  { camera: [7.2, 27, -21, 1.52], book: true, stack: 7 },
  spread:   { camera: [8.6, 33, 12, 1.82], book: true, stack: 7, scattered: true },
  site:     { camera: [6.2, 12, -16, 1.94], desk: true, site: true },
  network:  { camera: [5.6, 8, 9, 1.98], desk: true, network: true },
  end:      { camera: [8.95, 22, 26, 1.58], desk: true, book: true, stack: 2 },
  enkode:      { camera: [6.65, 48, 23, .34], laptop: true },
  classroom:    { camera: [7.3, 22, -14, 1.17], laptop: true, lid: true },
  handoff:      { camera: [6.6, 16, 8, 1.48], laptop: true, lid: true },
  clutter:      { camera: [7.5, 21, -16, 1.43], laptop: true, lid: true },
  shutdown:     { camera: [5.45, 12, 0, 1.85], laptop: true, lid: true },
  alternatives: { camera: [7.7, 23, 20, 1.26], laptop: true, lid: true },
  newProject:   { camera: [5.8, 16, -8, 1.64], laptop: true, lid: true },
  runButton:    { camera: [6.65, 19, 15, 1.33], laptop: true, lid: true },
  workspace:    { camera: [7.2, 21, 14, 1.19], laptop: true, lid: true },
  editor:      { camera: [5.45, 14, -10, 1.85], laptop: true, lid: true },
  tests:       { camera: [5.35, 10, 6, 1.85], laptop: true, lid: true },
  history:     { camera: [5.4, 15, -6, 1.85], laptop: true, lid: true },
  frontend:    { camera: [6.65, 17, -15, 1.5], laptop: true, lid: true },
  backend:     { camera: [6.3, 12, 5, 1.75], laptop: true, lid: true },
  sandbox:     { camera: [6.45, 17, 17, 1.49], laptop: true, lid: true },
  testBuilder: { camera: [5.5, 13, -9, 1.81], laptop: true, lid: true },
  teacher:     { camera: [6.75, 19, 13, 1.24], laptop: true, lid: true },
  hours:       { camera: [7.8, 26, -19, 1.05], laptop: true, lid: true },
  feedback:    { camera: [5.7, 12, -5, 1.76], laptop: true, lid: true },
  hello:       { camera: [6.6, 14, 0, 1.36], laptop: true, lid: true },
} satisfies Record<string, Shot>

export type SceneName = keyof typeof shots
export const shot = (name: SceneName): Shot => shots[name]
