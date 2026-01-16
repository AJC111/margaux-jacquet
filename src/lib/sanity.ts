import { createClient } from '@sanity/client'

export const sanityReadClient = createClient({
  projectId: 'ujmup2s8',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
})

if (!process.env.SANITY_API_TOKEN) {
  throw new Error('SANITY_API_TOKEN manquant')
}

export const sanityWriteClient = createClient({
  projectId: 'ujmup2s8',
  dataset: 'production',
  apiVersion: '2024-01-01',
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
})
