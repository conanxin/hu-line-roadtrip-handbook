import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const nativeRequire = createRequire(import.meta.url)
const ts = nativeRequire('typescript')
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const moduleCache = new Map()
const errors = []

function resolveModule(request, baseDir) {
  if (!request.startsWith('.')) {
    return request
  }

  const rawPath = path.resolve(baseDir, request)
  const candidates = [
    rawPath,
    `${rawPath}.ts`,
    `${rawPath}.tsx`,
    `${rawPath}.js`,
    `${rawPath}.mjs`,
    path.join(rawPath, 'index.ts'),
  ]

  const match = candidates.find((candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile())
  if (!match) {
    throw new Error(`Cannot resolve module ${request} from ${baseDir}`)
  }
  return match
}

function loadTsModule(filePath) {
  const resolved = path.resolve(filePath)
  if (moduleCache.has(resolved)) {
    return moduleCache.get(resolved).exports
  }

  const source = fs.readFileSync(resolved, 'utf8')
  const output = ts.transpileModule(source, {
    compilerOptions: {
      esModuleInterop: true,
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
    fileName: resolved,
  }).outputText

  const module = { exports: {} }
  moduleCache.set(resolved, module)
  const dirname = path.dirname(resolved)
  const localRequire = (request) => {
    const target = resolveModule(request, dirname)
    return target.startsWith('.') ? nativeRequire(target) : fs.existsSync(target) ? loadTsModule(target) : nativeRequire(target)
  }

  const script = new vm.Script(
    `(function (exports, require, module, __filename, __dirname) {\n${output}\n})`,
    { filename: resolved },
  )
  script.runInThisContext()(module.exports, localRequire, module, resolved, dirname)
  return module.exports
}

function fail(message) {
  errors.push(message)
}

function requireString(value, label) {
  if (typeof value !== 'string' || value.trim().length === 0) {
    fail(`${label} must be a non-empty string`)
  }
}

function requireArray(value, label) {
  if (!Array.isArray(value) || value.length === 0) {
    fail(`${label} must be a non-empty array`)
  }
}

function validateUnique(items, label) {
  const seen = new Set()
  items.forEach((item) => {
    if (seen.has(item)) {
      fail(`${label} has duplicate id: ${item}`)
    }
    seen.add(item)
  })
}

const itineraryModule = loadTsModule(path.join(repoRoot, 'src/data/itinerary.ts'))
const imagesModule = loadTsModule(path.join(repoRoot, 'src/data/images.ts'))
const readingsModule = loadTsModule(path.join(repoRoot, 'src/data/readings.ts'))
const routeSegmentsModule = loadTsModule(path.join(repoRoot, 'src/data/routeSegments.ts'))
const sourcesModule = loadTsModule(path.join(repoRoot, 'src/data/sources.ts'))

const { itinerary, fastRouteStopIds, phaseGroups } = itineraryModule
const { images } = imagesModule
const { readings } = readingsModule
const { getRouteSegmentsByMode } = routeSegmentsModule
const { sourceNotes } = sourcesModule

const stopIds = itinerary.map((stop) => stop.id)
const stopIdSet = new Set(stopIds)
const phaseIds = new Set(phaseGroups.map((phase) => phase.id))
const imageIds = new Set(Object.keys(images))
const difficulties = new Set(['easy', 'moderate', 'hard'])

validateUnique(stopIds, 'itinerary')
validateUnique(Object.keys(images), 'images')
validateUnique(readings.map((reading) => reading.id), 'readings')

itinerary.forEach((stop) => {
  const prefix = `stop ${stop.id}`
  requireString(stop.id, `${prefix}.id`)
  requireString(stop.city, `${prefix}.city`)
  requireString(stop.phaseGroup, `${prefix}.phaseGroup`)
  requireString(stop.whyHuLine, `${prefix}.whyHuLine`)
  requireString(stop.roadNotes, `${prefix}.roadNotes`)
  requireString(stop.navigationKeywords, `${prefix}.navigationKeywords`)
  requireString(stop.bestSeason, `${prefix}.bestSeason`)
  requireString(stop.fuelAndRest, `${prefix}.fuelAndRest`)
  requireString(stop.recommendedArrival, `${prefix}.recommendedArrival`)
  requireArray(stop.observe, `${prefix}.observe`)
  requireArray(stop.fieldNotes, `${prefix}.fieldNotes`)
  requireArray(stop.sights, `${prefix}.sights`)
  requireArray(stop.food, `${prefix}.food`)
  requireArray(stop.questions, `${prefix}.questions`)
  requireArray(stop.readings, `${prefix}.readings`)
  if (!phaseIds.has(stop.phaseGroup)) {
    fail(`${prefix}.phaseGroup references missing phase: ${stop.phaseGroup}`)
  }
  if (!imageIds.has(stop.imageId)) {
    fail(`${prefix}.imageId references missing image: ${stop.imageId}`)
  }
  if (!difficulties.has(stop.difficulty)) {
    fail(`${prefix}.difficulty is invalid: ${stop.difficulty}`)
  }
  if (typeof stop.lat !== 'number' || typeof stop.lng !== 'number') {
    fail(`${prefix}.lat/lng must be numbers`)
  }
})

fastRouteStopIds.forEach((stopId) => {
  if (!stopIdSet.has(stopId)) {
    fail(`fastRouteStopIds references missing stop: ${stopId}`)
  }
})

Object.entries(images).forEach(([imageId, image]) => {
  const prefix = `image ${imageId}`
  requireString(image.title, `${prefix}.title`)
  requireString(image.src, `${prefix}.src`)
  requireString(image.source, `${prefix}.source`)
  requireString(image.caption, `${prefix}.caption`)
  if (!image.license && !image.usageNote) {
    fail(`${prefix} must have license or usageNote`)
  }
})

for (const mode of ['deep45', 'fast28']) {
  getRouteSegmentsByMode(mode).forEach((segment) => {
    const prefix = `routeSegment ${mode} ${segment.id}`
    if (!stopIdSet.has(segment.fromId)) {
      fail(`${prefix}.fromId references missing stop: ${segment.fromId}`)
    }
    if (!stopIdSet.has(segment.toId)) {
      fail(`${prefix}.toId references missing stop: ${segment.toId}`)
    }
    requireString(segment.distance, `${prefix}.distance`)
    requireString(segment.driveTime, `${prefix}.driveTime`)
    requireString(segment.corridor, `${prefix}.corridor`)
    requireArray(segment.focus, `${prefix}.focus`)
    if (!difficulties.has(segment.difficulty)) {
      fail(`${prefix}.difficulty is invalid: ${segment.difficulty}`)
    }
  })
}

readings.forEach((reading) => {
  const prefix = `reading ${reading.id}`
  requireString(reading.title, `${prefix}.title`)
  requireString(reading.author, `${prefix}.author`)
  requireString(reading.type, `${prefix}.type`)
  requireString(reading.difficulty, `${prefix}.difficulty`)
  requireString(reading.readWhen, `${prefix}.readWhen`)
  requireString(reading.quoteIdea, `${prefix}.quoteIdea`)
  requireArray(reading.keywords, `${prefix}.keywords`)
  if (!Array.isArray(reading.relatedStops) && !Array.isArray(reading.phases)) {
    fail(`${prefix} must have relatedStops or phases`)
  }
  reading.relatedStops.forEach((stopId) => {
    if (!stopIdSet.has(stopId)) {
      fail(`${prefix}.relatedStops references missing stop: ${stopId}`)
    }
  })
  reading.phases.forEach((phase) => {
    if (phase !== '全线' && !phaseIds.has(phase)) {
      fail(`${prefix}.phases references missing phase: ${phase}`)
    }
  })
})

sourceNotes.forEach((source, index) => {
  requireString(source.title, `sourceNotes[${index}].title`)
  requireString(source.body, `sourceNotes[${index}].body`)
  requireString(source.url, `sourceNotes[${index}].url`)
})

if (errors.length > 0) {
  console.error(`Data check failed with ${errors.length} issue(s):`)
  errors.forEach((error) => console.error(`- ${error}`))
  process.exit(1)
}

console.log(`Data check passed: ${itinerary.length} stops, ${readings.length} readings, ${Object.keys(images).length} images.`)
