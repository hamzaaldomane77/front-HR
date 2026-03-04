import type { LanguageItem } from './employmentForm'

export interface EmploymentFormCreatePayload {
  fullName: string
  motherFullName: string
  birthPlace: string
  birthDate: string
  nationalId: string
  registrationPlace: string
  registrationNumber: string
  trust: string
  maritalStatus: string
  wivesCount: number
  childrenCount: number
  previousResidence: string
  currentResidence: string
  bloodType: string
  chronicDiseases: string
  educationLevel: string
  specialization: string
  languages: LanguageItem[]
  officeSkillsLevel: string
  otherCourses: string
  visitedCountries: string[]
  phoneNumber: string
  whatsappNumber: string
  telegramUsername: string
  email: string
  facebookAccount: string
  instagramAccount: string
  tiktokAccount: string
  twitterAccount: string
  otherSocialAccounts: string
  wealthValue: number
  shamCashAccount: string
  assetsDetails: string
  workedInGovernment: boolean
  governmentEntity: string | null
  partyMembership: boolean
  partyName: string | null
  legalIssues: boolean
  legalIssueDetails: string | null
  revolutionaryActivities: string[]
  privateSectorExperience: string
  desiredJobType: string
  preferredWorkTime: string
  isFullyAvailable: boolean
  expectedSalary: number
  previousRegimeContacts: string
  currentRegimeContacts: string
  previousGovernmentIssues: string
  currentGovernmentIssues: string
  lightCarDrivingSkill: string
  damascusStreetsKnowledge: string
}
