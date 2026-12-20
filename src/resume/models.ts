/**
 * Normalized render model with in-memory JSON Pointer provenance per bullet.
 * Adapted from career-bank (MIT, commit 8756e38).
 */
import type { ResumeTemplateId } from './templates.ts'

export interface RenderBullet {
  readonly text: string
  /** Raw YAML JSON Pointer, e.g. `/sections/0/items/1/summary/0`. Memory-only. */
  readonly pointer: string
}

export interface RenderSocialLink {
  label: string
  url: string
}

export interface RenderHeader {
  name: string
  photo?: string
  headline: string
  contactLine1: string
  contactLine2: string
  contactLinks: RenderSocialLink[]
  summary: string[]
  summaryItems: RenderBullet[]
  socialLinks: RenderSocialLink[]
}

export interface RenderEntry {
  id: string
  title: string
  subtitle: string
  startDate: string
  endDate?: string
  bullets: string[]
  bulletItems: RenderBullet[]
  keywords: string[]
}

export interface RenderSkill {
  id: string
  name: string
  level: string
  keywords: string[]
}

export interface RenderCertificate {
  id: string
  name: string
  issuer: string
  date: string
}

export interface RenderAward {
  id: string
  name: string
  awarder: string
  date: string
  bullets: string[]
  bulletItems: RenderBullet[]
}

export interface RenderLabelRow {
  id: string
  label: string
  value: string
}

export interface EntriesSection {
  id: string
  title: string
  variant: 'entries'
  gap?: number
  entries: RenderEntry[]
}

export interface SkillsSection {
  id: string
  title: string
  variant: 'skills'
  skills: RenderSkill[]
}

export interface CertificatesSection {
  id: string
  title: string
  variant: 'certificates'
  certificates: RenderCertificate[]
}

export interface LangAndInterestsSection {
  id: string
  title: string
  variant: 'langAndInterests'
  rows: RenderLabelRow[]
}

export interface AwardsSection {
  id: string
  title: string
  variant: 'awards'
  awards: RenderAward[]
}

export type RenderSection =
  | EntriesSection
  | SkillsSection
  | CertificatesSection
  | LangAndInterestsSection
  | AwardsSection

export interface RenderModel {
  lang: string
  templateId: ResumeTemplateId
  documentTitle?: string
  fontFamily: string
  header: RenderHeader
  sections: RenderSection[]
}
