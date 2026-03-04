import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { createEmploymentForm } from '../api/employmentForms'

import type { EmploymentFormCreatePayload } from '../types/employmentFormCreate'

const MARITAL_OPTIONS = [
  { value: 'single', label: 'أعزب' },
  { value: 'married', label: 'متزوج' },
  { value: 'divorced', label: 'مطلق' },
  { value: 'widowed', label: 'أرمل' },
]

const OFFICE_SKILLS_OPTIONS = [
  { value: 'مبتدئ', label: 'مبتدئ' },
  { value: 'متوسط', label: 'متوسط' },
  { value: 'متقدم', label: 'متقدم' },
]

const DESIRED_JOB_OPTIONS = [
  { value: 'field', label: 'ميداني' },
  { value: 'service', label: 'خدمي' },
  { value: 'technical', label: 'تقني' },
  { value: 'administrative', label: 'إداري' },
  { value: 'office', label: 'مكتبي' },
  { value: 'media', label: 'إعلامي' },
]

const WORK_TIME_OPTIONS = [
  { value: 'administrative', label: 'دوام إداري' },
  { value: 'shifts', label: 'دوام بالورديات' },
]

const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

const DAMASCUS_STREETS_KNOWLEDGE_OPTIONS = [
  { value: 'none', label: 'لا يوجد' },
  { value: 'normal', label: 'معرفة عادية' },
  { value: 'main_roads_only', label: 'الطرق الرئيسية فقط' },
  { value: 'excellent', label: 'أعرفها كلها بشكل ممتاز' },
]

const defaultPayload: EmploymentFormCreatePayload = {
  fullName: '',
  motherFullName: '',
  birthPlace: '',
  birthDate: '',
  nationalId: '',
  registrationPlace: '',
  registrationNumber: '',
  trust: '',
  maritalStatus: 'single',
  wivesCount: 0,
  childrenCount: 0,
  previousResidence: '',
  currentResidence: '',
  bloodType: '',
  chronicDiseases: '',
  educationLevel: '',
  specialization: '',
  languages: [{ language: '', rating: '' }],
  officeSkillsLevel: 'متوسط',
  otherCourses: '',
  visitedCountries: [],
  phoneNumber: '',
  whatsappNumber: '',
  telegramUsername: '',
  email: '',
  facebookAccount: '',
  instagramAccount: '',
  tiktokAccount: '',
  twitterAccount: '',
  otherSocialAccounts: '',
  wealthValue: 0,
  shamCashAccount: '',
  assetsDetails: '',
  workedInGovernment: false,
  governmentEntity: null,
  partyMembership: false,
  partyName: null,
  legalIssues: false,
  legalIssueDetails: null,
  revolutionaryActivities: [''],
  privateSectorExperience: '',
  desiredJobType: 'technical',
  preferredWorkTime: 'administrative',
  isFullyAvailable: true,
  expectedSalary: 0,
  previousRegimeContacts: '',
  currentRegimeContacts: '',
  previousGovernmentIssues: '',
  currentGovernmentIssues: '',
  lightCarDrivingSkill: '',
  damascusStreetsKnowledge: 'none',
}

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <h2 className="text-lg font-semibold text-gray-900 px-6 py-4 border-b border-gray-100 bg-gray-50/80">
        {title}
      </h2>
      <div className="p-6">{children}</div>
    </div>
  )
}

function Field({
  label,
  required,
  children,
  className = '',
}: {
  label: string
  required?: boolean
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={className}>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
        {required && <span className="text-red-500 mr-1">*</span>}
      </label>
      {children}
    </div>
  )
}

function inputClass() {
  return 'w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-colors'
}

export default function EmploymentFormCreatePage() {
  const [form, setForm] = useState<EmploymentFormCreatePayload>(defaultPayload)
  const [visitedCountriesInput, setVisitedCountriesInput] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [personalPhotoFile, setPersonalPhotoFile] = useState<File | null>(null)
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    return () => {
      if (photoPreviewUrl) URL.revokeObjectURL(photoPreviewUrl)
    }
  }, [photoPreviewUrl])

  const update = <K extends keyof EmploymentFormCreatePayload>(
    key: K,
    value: EmploymentFormCreatePayload[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setError(null)
  }

  const updateLanguage = (index: number, field: 'language' | 'rating', value: string) => {
    setForm((prev) => {
      const next = [...prev.languages]
      next[index] = { ...next[index], [field]: value }
      return { ...prev, languages: next }
    })
  }

  const addLanguage = () => {
    setForm((prev) => ({
      ...prev,
      languages: [...prev.languages, { language: '', rating: '' }],
    }))
  }

  const removeLanguage = (index: number) => {
    setForm((prev) => ({
      ...prev,
      languages: prev.languages.filter((_, i) => i !== index),
    }))
  }

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) return
    if (photoPreviewUrl) URL.revokeObjectURL(photoPreviewUrl)
    setPersonalPhotoFile(file)
    setPhotoPreviewUrl(URL.createObjectURL(file))
  }

  const handlePhotoRemove = () => {
    if (photoPreviewUrl) URL.revokeObjectURL(photoPreviewUrl)
    setPersonalPhotoFile(null)
    setPhotoPreviewUrl(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handlePhotoDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (!file?.type.startsWith('image/')) return
    if (photoPreviewUrl) URL.revokeObjectURL(photoPreviewUrl)
    setPersonalPhotoFile(file)
    setPhotoPreviewUrl(URL.createObjectURL(file))
  }

  const handlePhotoDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    const payload: EmploymentFormCreatePayload = {
      ...form,
      visitedCountries: visitedCountriesInput
        ? visitedCountriesInput.split(/[,،]/).map((s) => s.trim()).filter(Boolean)
        : [],
      languages: form.languages.filter((l) => l.language.trim() || l.rating.trim()),
    }
    if (!payload.languages.length) payload.languages = [{ language: '', rating: '' }]
    try {
      await createEmploymentForm(payload, personalPhotoFile)
      setSuccess(true)
    } catch (err: unknown) {
      const msg =
        err && typeof err === 'object' && 'response' in err
          ? (err as { response?: { data?: { message?: string } } }).response?.data?.message
          : null
      setError(msg || 'فشل في إرسال النموذج. يرجى المحاولة مرة أخرى.')
    } finally {
      setSubmitting(false)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col" dir="rtl">
        
        <div className="flex-1 py-12 px-4">
          <div className="max-w-md mx-auto bg-white rounded-xl shadow-md border border-gray-200 p-8 text-center">
          <h1 className="text-xl font-bold text-gray-900 mb-2">تم إرسال النموذج بنجاح</h1>
          <p className="text-gray-600 mb-6">شكراً لتعبئتك النموذج. تم استلام بياناتك بنجاح.</p>
        
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col" dir="rtl">
      
      <div className="flex-1 py-8 px-4">
        <div className="space-y-6 max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h1 className="text-2xl font-bold text-gray-900">نموذج تعبئة البيانات</h1>
            
          </div>

      <div className="bg-amber-50/80 border border-amber-200 rounded-xl px-5 py-4 text-amber-900 text-sm">
        <p className="font-medium mb-1">تنبيه</p>
        <p>
          يرجى تعبئة جميع الحقول بالمعلومات الصحيحة والدقيقة. أي معلومات خاطئة قد تؤثر على معالجة طلبك.
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <Section title="البيانات الشخصية الأساسية">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Field label="الاسم الثلاثي" required>
              <input
                type="text"
                className={inputClass()}
                value={form.fullName}
                onChange={(e) => update('fullName', e.target.value)}
                placeholder="الاسم الكامل بالعربي"
                required
              />
            </Field>
            <Field label="اسم ونسبة الأم" required>
              <input
                type="text"
                className={inputClass()}
                value={form.motherFullName}
                onChange={(e) => update('motherFullName', e.target.value)}
                required
              />
            </Field>
            <Field label="مكان الولادة">
              <input
                type="text"
                className={inputClass()}
                value={form.birthPlace}
                onChange={(e) => update('birthPlace', e.target.value)}
              />
            </Field>
            <Field label="تاريخ الولادة" required>
              <input
                type="date"
                className={inputClass()}
                value={form.birthDate}
                onChange={(e) => update('birthDate', e.target.value)}
                required
              />
            </Field>
            <Field label="الرقم الوطني" required>
              <input
                type="text"
                className={inputClass()}
                value={form.nationalId}
                onChange={(e) => update('nationalId', e.target.value)}
                required
              />
            </Field>
            <Field label="مكان القيد">
              <input
                type="text"
                className={inputClass()}
                value={form.registrationPlace}
                onChange={(e) => update('registrationPlace', e.target.value)}
              />
            </Field>
            <Field label="رقم القيد">
              <input
                type="text"
                className={inputClass()}
                value={form.registrationNumber}
                onChange={(e) => update('registrationNumber', e.target.value)}
              />
            </Field>
            <Field label="الأمانة">
              <input
                type="text"
                className={inputClass()}
                value={form.trust}
                onChange={(e) => update('trust', e.target.value)}
              />
            </Field>
            <Field label="الحالة الاجتماعية" required>
              <select
                className={inputClass()}
                value={form.maritalStatus}
                onChange={(e) => update('maritalStatus', e.target.value)}
                required
              >
                {MARITAL_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="عدد الزوجات">
              <input
                type="number"
                min={0}
                className={inputClass()}
                value={form.wivesCount || ''}
                onChange={(e) => update('wivesCount', Number(e.target.value) || 0)}
              />
            </Field>
            <Field label="عدد الأولاد">
              <input
                type="number"
                min={0}
                className={inputClass()}
                value={form.childrenCount || ''}
                onChange={(e) => update('childrenCount', Number(e.target.value) || 0)}
              />
            </Field>
          </div>
        </Section>

        <Section title="الإقامة">
          <div className="grid grid-cols-1 gap-4">
            <Field label="الإقامة السابقة">
              <textarea
                className={inputClass() + ' min-h-[80px]'}
                value={form.previousResidence}
                onChange={(e) => update('previousResidence', e.target.value)}
                placeholder="العنوان الكامل"
              />
            </Field>
            <Field label="الإقامة الحالية">
              <textarea
                className={inputClass() + ' min-h-[80px]'}
                value={form.currentResidence}
                onChange={(e) => update('currentResidence', e.target.value)}
                placeholder="العنوان الكامل"
              />
            </Field>
          </div>
        </Section>

        <Section title="البيانات الصحية">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="زمرة الدم">
              <select
                className={inputClass()}
                value={form.bloodType}
                onChange={(e) => update('bloodType', e.target.value)}
              >
                <option value="">— اختر —</option>
                {BLOOD_TYPES.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="أمراض مزمنة" className="sm:col-span-2">
              <textarea
                className={inputClass() + ' min-h-[80px]'}
                value={form.chronicDiseases}
                onChange={(e) => update('chronicDiseases', e.target.value)}
                placeholder="لا يوجد أو التفاصيل"
              />
            </Field>
          </div>
        </Section>

        <Section title="الشهادة والاختصاص والدورات">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="الشهادة العلمية">
              <input
                type="text"
                className={inputClass()}
                value={form.educationLevel}
                onChange={(e) => update('educationLevel', e.target.value)}
                placeholder="مثال: بكالوريوس هندسة معلوماتية"
              />
            </Field>
            <Field label="الاختصاص">
              <input
                type="text"
                className={inputClass()}
                value={form.specialization}
                onChange={(e) => update('specialization', e.target.value)}
              />
            </Field>
            <Field label="قيادة السيارات الخفيفة">
              <input
                type="text"
                className={inputClass()}
                value={form.lightCarDrivingSkill}
                onChange={(e) => update('lightCarDrivingSkill', e.target.value)}
                placeholder="مثال: ممتاز، جيد، 80%"
              />
            </Field>
            <Field label="إتقان الأوفيس">
              <select
                className={inputClass()}
                value={form.officeSkillsLevel}
                onChange={(e) => update('officeSkillsLevel', e.target.value)}
              >
                {OFFICE_SKILLS_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="دورات أخرى" className="sm:col-span-2">
              <textarea
                className={inputClass() + ' min-h-[80px]'}
                value={form.otherCourses}
                onChange={(e) => update('otherCourses', e.target.value)}
                placeholder="دورات أو شهادات إضافية"
              />
            </Field>
            <Field label="معرفتك في شوارع دمشق" className="sm:col-span-2">
              <select
                className={inputClass()}
                value={form.damascusStreetsKnowledge}
                onChange={(e) =>
                  update('damascusStreetsKnowledge', e.target.value as any)
                }
              >
                {DAMASCUS_STREETS_KNOWLEDGE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </Field>
          </div>
        </Section>

        <Section title="اللغات">
          <div className="space-y-3">
            {form.languages.map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end"
              >
                <input
                  type="text"
                  className={inputClass()}
                  value={item.language}
                  onChange={(e) => updateLanguage(index, 'language', e.target.value)}
                  placeholder="اللغة"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    className={inputClass()}
                    value={item.rating}
                    onChange={(e) => updateLanguage(index, 'rating', e.target.value)}
                    placeholder="مستوى الإتقان (لغة أم، جيد جداً، ...)"
                  />
                  {form.languages.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeLanguage(index)}
                      className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg text-sm"
                    >
                      حذف
                    </button>
                  )}
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={addLanguage}
              className="text-sm text-amber-700 hover:text-amber-800 font-medium"
            >
              + إضافة لغة
            </button>
          </div>
        </Section>

        <Section title="الدول التي زارها">
          <Field label="اذكر الدول العربية والأجنبية التي قمت بزيارتها مع ذكر الزمان والبلد الذي أقمت به مع نوع الإقامة 
(إقامة عمل , منحة دراسية , لجوء)">
            <input
              type="text"
              className={inputClass()}
              value={visitedCountriesInput}
              onChange={(e) => setVisitedCountriesInput(e.target.value)}
              placeholder="تركيا، لبنان، الأردن"
            />
          </Field>
        </Section>

        <Section title="أرقام التواصل">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Field label="رقم الهاتف" required>
              <input
                type="tel"
                className={inputClass()}
                value={form.phoneNumber}
                onChange={(e) => update('phoneNumber', e.target.value)}
                required
              />
            </Field>
            <Field label="رقم واتساب">
              <input
                type="tel"
                className={inputClass()}
                value={form.whatsappNumber}
                onChange={(e) => update('whatsappNumber', e.target.value)}
              />
            </Field>
            <Field label="معرف تلغرام">
              <input
                type="text"
                className={inputClass()}
                value={form.telegramUsername}
                onChange={(e) => update('telegramUsername', e.target.value)}
                placeholder="@username"
                dir="ltr"
              />
            </Field>
            <Field label="البريد الإلكتروني" required className="sm:col-span-2 lg:col-span-1">
              <input
                type="email"
                className={inputClass()}
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                required
                dir="ltr"
              />
            </Field>
          </div>
        </Section>

        <Section title="حسابات التواصل الاجتماعي">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="فيسبوك">
              <input
                type="url"
                className={inputClass()}
                value={form.facebookAccount}
                onChange={(e) => update('facebookAccount', e.target.value)}
                dir="ltr"
              />
            </Field>
            <Field label="انستغرام">
              <input
                type="url"
                className={inputClass()}
                value={form.instagramAccount}
                onChange={(e) => update('instagramAccount', e.target.value)}
                dir="ltr"
              />
            </Field>
            <Field label="تيك توك">
              <input
                type="url"
                className={inputClass()}
                value={form.tiktokAccount}
                onChange={(e) => update('tiktokAccount', e.target.value)}
                dir="ltr"
              />
            </Field>
            <Field label="تويتر">
              <input
                type="url"
                className={inputClass()}
                value={form.twitterAccount}
                onChange={(e) => update('twitterAccount', e.target.value)}
                dir="ltr"
              />
            </Field>
            <Field label="حسابات أخرى" className="sm:col-span-2">
              <textarea
                className={inputClass() + ' min-h-[60px]'}
                value={form.otherSocialAccounts}
                onChange={(e) => update('otherSocialAccounts', e.target.value)}
                placeholder="مثال: LinkedIn: username"
              />
            </Field>
          </div>
        </Section>

        <Section title="البيانات المالية والممتلكات">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="الثروة المالية التي لديك (دولار أمريكي)">
              <input
                type="number"
                min={0}
                className={inputClass()}
                value={form.wealthValue || ''}
                onChange={(e) => update('wealthValue', Number(e.target.value) || 0)}
              />
            </Field>
            <Field label="حساب شام كاش مكون من 16 رقم ">
              <input
                type="text"
                className={inputClass()}
                value={form.shamCashAccount}
                onChange={(e) => update('shamCashAccount', e.target.value)}
                dir="ltr"
              />
            </Field>
            <Field label="المتتلكات في الداخل و الخارج" className="sm:col-span-2">
              <textarea
                className={inputClass() + ' min-h-[80px]'}
                value={form.assetsDetails}
                onChange={(e) => update('assetsDetails', e.target.value)}
                placeholder="شقة، سيارة، إلخ"
              />
            </Field>
          </div>
        </Section>

        <Section title="العمل والانتماء">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label=" هل عملت سابقاً لدى الحكومة السورية السابقة (النظام البائد):">
              <div className="flex gap-4 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    checked={form.workedInGovernment === false}
                    onChange={() => update('workedInGovernment', false)}
                  />
                  <span>لا</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    checked={form.workedInGovernment === true}
                    onChange={() => update('workedInGovernment', true)}
                  />
                  <span>نعم</span>
                </label>
              </div>
            </Field>
            {form.workedInGovernment && (
              <Field label="هل أنت عضو أو منتمي إلى حزب أو جماعة سياسية معينة: " className="sm:col-span-2">
                <input
                  type="text"
                  className={inputClass()}
                  value={form.governmentEntity ?? ''}
                  onChange={(e) =>
                    update('governmentEntity', e.target.value || null)
                  }
                />
              </Field>
            )}
            <Field label=" هل أنت عضو أو منتمي إلى حزب أو جماعة سياسية معينة:">
              <div className="flex gap-4 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    checked={form.partyMembership === false}
                    onChange={() => update('partyMembership', false)}
                  />
                  <span>لا</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    checked={form.partyMembership === true}
                    onChange={() => update('partyMembership', true)}
                  />
                  <span>نعم</span>
                </label>
              </div>
            </Field>
            {form.partyMembership && (
              <Field label="جهة الحزب" className="sm:col-span-2">
                <input
                  type="text"
                  className={inputClass()}
                  value={form.partyName ?? ''}
                  onChange={(e) => update('partyName', e.target.value || null)}
                />
              </Field>
            )}
            <Field label=" هل توجد لديك مشاكل قانونية في دولة معينة/ ماهي؟">
              <div className="flex gap-4 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    checked={form.legalIssues === false}
                    onChange={() => update('legalIssues', false)}
                  />
                  <span>لا</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    checked={form.legalIssues === true}
                    onChange={() => update('legalIssues', true)}
                  />
                  <span>نعم</span>
                </label>
              </div>
            </Field>
            {form.legalIssues && (
              <Field label="جهة المشكلة" className="sm:col-span-2">
                <textarea
                  className={inputClass() + ' min-h-[80px]'}
                  value={form.legalIssueDetails ?? ''}
                  onChange={(e) =>
                    update('legalIssueDetails', e.target.value || null)
                  }
                />
              </Field>
            )}
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                الأعمال الثورية السابقة قبل وبعد التحرير
              </label>
              <div className="space-y-2">
                {form.revolutionaryActivities.map((item, idx) => (
                  <div key={idx} className="flex gap-2 items-center">
                    <input
                      type="text"
                      className={inputClass()}
                      value={item}
                      onChange={(e) => {
                        const next = [...form.revolutionaryActivities]
                        next[idx] = e.target.value
                        update('revolutionaryActivities', next)
                      }}
                      placeholder={`العمل الثوري ${idx + 1}`}
                    />
                    {form.revolutionaryActivities.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          update(
                            'revolutionaryActivities',
                            form.revolutionaryActivities.filter((_, i) => i !== idx)
                          )
                        }
                        className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg text-sm flex-shrink-0"
                      >
                        حذف
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    update('revolutionaryActivities', [...form.revolutionaryActivities, ''])
                  }
                  className="text-sm text-amber-700 hover:text-amber-800 font-medium"
                >
                  + إضافة عمل ثوري
                </button>
              </div>
            </div>
            <Field label="الأعمال السابقة في القطاع الخاص  " className="sm:col-span-2">
              <textarea
                className={inputClass() + ' min-h-[80px]'}
                value={form.privateSectorExperience}
                onChange={(e) =>
                  update('privateSectorExperience', e.target.value)
                }
                placeholder="الوظيفة، الشركة، المدة"
              />
            </Field>
          </div>
        </Section>

        <Section title="نوع العمل والراتب">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="نوع العمل المرغوب">
              <select
                className={inputClass()}
                value={form.desiredJobType}
                onChange={(e) => update('desiredJobType', e.target.value)}
              >
                {DESIRED_JOB_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="أوقات العمل">
              <select
                className={inputClass()}
                value={form.preferredWorkTime}
                onChange={(e) => update('preferredWorkTime', e.target.value)}
              >
                {WORK_TIME_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="متفرغ للعمل">
              <div className="flex gap-4 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    checked={form.isFullyAvailable === false}
                    onChange={() => update('isFullyAvailable', false)}
                  />
                  <span>لا</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    checked={form.isFullyAvailable === true}
                    onChange={() => update('isFullyAvailable', true)}
                  />
                  <span>نعم</span>
                </label>
              </div>
            </Field>
            <Field label="الراتب المتوقع">
              <input
                type="number"
                min={0}
                className={inputClass()}
                value={form.expectedSalary || ''}
                onChange={(e) =>
                  update('expectedSalary', Number(e.target.value) || 0)
                }
              />
            </Field>
          </div>
        </Section>

        <Section title="بيانات إضافية">
          <div className="grid grid-cols-1 gap-4">
            <Field label="   هل لديك أصدقاء مقربين أو أقارب في الحكومة السورية السابقة (النظام البائد) مع ذكر الاسم الثلاثي  والمكان والمسمى الوظيفي لعملهم ">
              <textarea
                className={inputClass() + ' min-h-[60px]'}
                value={form.previousRegimeContacts}
                onChange={(e) =>
                  update('previousRegimeContacts', e.target.value)
                }
                placeholder="لا يوجد أو التفاصيل"
              />
            </Field>
            <Field label="هل لديك أصدقاء مقربين أو أقارب في الحكومة السورية الحالية مع ذكر الاسم الثلاثي والمكان والمسمى الوظيفي لعملهم   ">
              <textarea
                className={inputClass() + ' min-h-[60px]'}
                value={form.currentRegimeContacts}
                onChange={(e) =>
                  update('currentRegimeContacts', e.target.value)
                }
                placeholder="لا يوجد أو التفاصيل"
              />
            </Field>
          </div>
        </Section>

        <Section title="هل هناك مشاكل أو قضايا شخصية بينك وبين أحد العاملين في الحكومة السابقة أو الحالية مع ذكر الاسم الثلاثي والمسمى الوظيفي والزمان">
          <div className="grid grid-cols-1 gap-4">
            <Field label="مشاكل بالحكومة السابقة (النظام البائد)">
              <textarea
                className={inputClass() + ' min-h-[60px]'}
                value={form.previousGovernmentIssues}
                onChange={(e) =>
                  update('previousGovernmentIssues', e.target.value)
                }
                placeholder="لا يوجد أو التفاصيل"
              />
            </Field>
            <Field label="مشاكل بالحكومة الحالية">
              <textarea
                className={inputClass() + ' min-h-[60px]'}
                value={form.currentGovernmentIssues}
                onChange={(e) =>
                  update('currentGovernmentIssues', e.target.value)
                }
                placeholder="لا يوجد أو التفاصيل"
              />
            </Field>
          </div>
        </Section>

        <Section title="الصورة الشخصية">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="hidden"
          />
          {photoPreviewUrl ? (
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="relative flex-shrink-0">
                <img
                  src={photoPreviewUrl}
                  alt="معاينة الصورة"
                  className="w-32 h-32 sm:w-40 sm:h-40 object-cover rounded-xl border-2 border-gray-200 shadow-inner"
                />
                <button
                  type="button"
                  onClick={handlePhotoRemove}
                  className="absolute -top-2 -left-2 w-8 h-8 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center text-lg leading-none shadow-md"
                  title="إزالة الصورة"
                >
                  ×
                </button>
              </div>
              <div className="text-center sm:text-right flex-1">
                <p className="text-sm font-medium text-gray-700">
                  {personalPhotoFile?.name}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  انقر على × لإزالة الصورة أو اختر صورة أخرى أدناه
                </p>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-2 text-sm text-amber-600 hover:text-amber-700 font-medium"
                >
                  تغيير الصورة
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              onDrop={handlePhotoDrop}
              onDragOver={handlePhotoDragOver}
              className="w-full min-h-[160px] rounded-xl border-2 border-dashed border-gray-300 hover:border-amber-400 hover:bg-amber-50/50 transition-colors flex flex-col items-center justify-center gap-2 py-6 px-4 text-gray-500 hover:text-amber-700"
            >
              <span className="text-4xl opacity-70">📷</span>
              <span className="font-medium">اسحب الصورة هنا أو انقر للاختيار</span>
              <span className="text-xs">PNG, JPG أو GIF</span>
            </button>
          )}
        </Section>

        <div className="flex flex-col-reverse sm:flex-row gap-3 justify-end pt-4">
          <Link
            to="/"
            className="px-5 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 text-center"
          >
            إلغاء
          </Link>
          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-gray-900 font-medium rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {submitting ? 'جاري الإرسال...' : 'إرسال النموذج'}
          </button>
        </div>
      </form>
        </div>
      </div>
    </div>
  )
}
