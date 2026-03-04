import apiClient from './client'
import type { EmploymentFormsResponse } from '../types/employmentForm'
import type { EmploymentFormCreatePayload } from '../types/employmentFormCreate'

const BASE = '/api/v1/employment-forms'

/**
 * GET employment forms list with pagination
 */
export async function getEmploymentForms(
  page = 1
): Promise<EmploymentFormsResponse> {
  const { data } = await apiClient.get<EmploymentFormsResponse>(BASE, {
    params: { page },
  })
  return data
}

/**
 * POST create a new employment form (with optional photo upload)
 */
export async function createEmploymentForm(
  payload: EmploymentFormCreatePayload,
  personalPhotoFile?: File | null
): Promise<unknown> {
  if (personalPhotoFile) {
    const formData = new FormData()
    formData.append('fullName', payload.fullName)
    formData.append('motherFullName', payload.motherFullName)
    formData.append('birthPlace', payload.birthPlace)
    formData.append('birthDate', payload.birthDate)
    formData.append('nationalId', payload.nationalId)
    formData.append('registrationPlace', payload.registrationPlace)
    formData.append('registrationNumber', payload.registrationNumber)
    formData.append('trust', payload.trust)
    formData.append('maritalStatus', payload.maritalStatus)
    formData.append('wivesCount', String(payload.wivesCount))
    formData.append('childrenCount', String(payload.childrenCount))
    formData.append('previousResidence', payload.previousResidence)
    formData.append('currentResidence', payload.currentResidence)
    formData.append('bloodType', payload.bloodType)
    formData.append('chronicDiseases', payload.chronicDiseases)
    formData.append('educationLevel', payload.educationLevel)
    formData.append('specialization', payload.specialization)
    // Laravel expects arrays as separate keys, not JSON string
    payload.languages.forEach((item, i) => {
      formData.append(`languages[${i}][language]`, item.language ?? '')
      formData.append(`languages[${i}][rating]`, item.rating ?? '')
    })
    formData.append('officeSkillsLevel', payload.officeSkillsLevel)
    formData.append('otherCourses', payload.otherCourses)
    payload.visitedCountries.forEach((country, i) => {
      formData.append(`visitedCountries[${i}]`, country)
    })
    formData.append('phoneNumber', payload.phoneNumber)
    formData.append('whatsappNumber', payload.whatsappNumber)
    formData.append('telegramUsername', payload.telegramUsername)
    formData.append('email', payload.email)
    formData.append('facebookAccount', payload.facebookAccount)
    formData.append('instagramAccount', payload.instagramAccount)
    formData.append('tiktokAccount', payload.tiktokAccount)
    formData.append('twitterAccount', payload.twitterAccount)
    formData.append('otherSocialAccounts', payload.otherSocialAccounts)
    formData.append('wealthValue', String(payload.wealthValue))
    formData.append('shamCashAccount', payload.shamCashAccount)
    formData.append('assetsDetails', payload.assetsDetails)
    formData.append('workedInGovernment', payload.workedInGovernment ? '1' : '0')
    formData.append('governmentEntity', payload.governmentEntity ?? '')
    formData.append('partyMembership', payload.partyMembership ? '1' : '0')
    formData.append('partyName', payload.partyName ?? '')
    formData.append('legalIssues', payload.legalIssues ? '1' : '0')
    formData.append('legalIssueDetails', payload.legalIssueDetails ?? '')
    payload.revolutionaryActivities.forEach((item, i) => {
      formData.append(`revolutionaryActivities[${i}]`, item)
    })
    formData.append('privateSectorExperience', payload.privateSectorExperience)
    formData.append('desiredJobType', payload.desiredJobType)
    formData.append('preferredWorkTime', payload.preferredWorkTime)
    formData.append('isFullyAvailable', payload.isFullyAvailable ? '1' : '0')
    formData.append('expectedSalary', String(payload.expectedSalary))
    formData.append('previousRegimeContacts', payload.previousRegimeContacts)
    formData.append('currentRegimeContacts', payload.currentRegimeContacts)
    formData.append('previousGovernmentIssues', payload.previousGovernmentIssues)
    formData.append('currentGovernmentIssues', payload.currentGovernmentIssues)
    formData.append('lightCarDrivingSkill', payload.lightCarDrivingSkill)
    formData.append('damascusStreetsKnowledge', payload.damascusStreetsKnowledge)
    formData.append('personalPhoto', personalPhotoFile)
    const { data } = await apiClient.post<unknown>(BASE, formData, {
      headers: { 'Content-Type': undefined },
    })
    return data
  }
  const { data } = await apiClient.post<unknown>(BASE, payload)
  return data
}

export async function deleteEmploymentForm(id: number): Promise<void> {
  await apiClient.delete(`${BASE}/${id}`)
}
