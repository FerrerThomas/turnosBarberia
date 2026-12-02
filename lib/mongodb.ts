import { MongoClient } from "mongodb"

// Si no hay MONGODB_URI, clientPromise queda rechazada y la API usa el modo demo (lib/demo.ts)
const uri = process.env.MONGODB_URI || ""
const options = {}

let client
let clientPromise: Promise<MongoClient>

if (!uri) {
  clientPromise = Promise.reject(new Error('Falta la variable de entorno "MONGODB_URI"'))
} else if (process.env.NODE_ENV === "development") {
  // En desarrollo, usa una variable global para preservar el valor
  // a través de module reloads causados por HMR (Hot Module Replacement).
  const globalWithMongo = global as typeof globalThis & {
    _mongoClientPromise?: Promise<MongoClient>
  }

  if (!globalWithMongo._mongoClientPromise) {
    client = new MongoClient(uri, options)
    globalWithMongo._mongoClientPromise = client.connect()
  }
  clientPromise = globalWithMongo._mongoClientPromise
} else {
  // En producción, es mejor no usar una variable global.
  client = new MongoClient(uri, options)
  clientPromise = client.connect()
}

// Evita el aviso de "unhandled rejection" cuando la base no está disponible
clientPromise.catch(() => {})

// Exporta una MongoClient promise en modo singleton
export default clientPromise
