export interface LanguageItem {
  language: string
  rating: string
}

export interface EmploymentFormItem {
  id: number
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
  telegramUsername: string | null
  email: string
  facebookAccount: string | null
  instagramAccount: string | null
  tiktokAccount: string | null
  twitterAccount: string | null
  otherSocialAccounts: string | null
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
  personalPhoto: string | null
  createdAt: string
  updatedAt: string
}

export interface EmploymentFormsLinks {
  first: string
  last: string
  prev: string | null
  next: string | null
}

export interface EmploymentFormsMeta {
  current_page: number
  from: number
  last_page: number
  links: { url: string | null; label: string; page: number | null; active: boolean }[]
  path: string
  per_page: number
  to: number
  total: number
}

export interface EmploymentFormsResponse {
  data: EmploymentFormItem[]
  links: EmploymentFormsLinks
  meta: EmploymentFormsMeta
}
