import { query, } from '$app/server'
import {
  bulletsLong,
  bulletsMedium,
  bulletsShort,
  type PinEntry,
  pinsLong,
  pinsMedium,
  pinsShort,
  proseLong,
  proseMedium,
  proseShort,
} from '$lib/copy/about.ts'
import { type, } from 'arktype'

const lengthSchema = type.enumerated('short', 'medium', 'long',)
export type Length = typeof lengthSchema.infer
export type Type = 'prose' | 'bullets' | 'pins'

export const getProse = query(lengthSchema, (length,) => {
  const map: Record<Length, string> = {
    short: proseShort,
    medium: proseMedium,
    long: proseLong,
  }
  return map[length]
},)

export const getBulletPoints = query(lengthSchema, (length,) => {
  const map: Record<Length, string[]> = {
    short: bulletsShort,
    medium: bulletsMedium,
    long: bulletsLong,
  }
  return map[length]
},)

export const getPins = query(lengthSchema, (length,) => {
  const map: Record<Length, PinEntry[]> = {
    short: pinsShort,
    medium: pinsMedium,
    long: pinsLong,
  }
  return map[length]
},)
