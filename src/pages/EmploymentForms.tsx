import { useState, useEffect } from 'react'

import {
  getEmploymentForms,
  deleteEmploymentForm,
} from '../api/employmentForms'
import { API_BASE_URL } from '../config/api'
import type { EmploymentFormItem, EmploymentFormsMeta } from '../types/employmentForm'
import { employmentFormLabels } from '../constants/employmentFormLabels'
import { FileText, Printer, Trash2, ChevronRight, ChevronLeft } from 'lucide-react'

const MARITAL_STATUS: Record<string, string> = {
  single: 'أعزب',
  married: 'متزوج',
  divorced: 'مطلق',
  widowed: 'أرمل',
}

const DESIRED_JOB_TYPE: Record<string, string> = {
  field: 'ميداني',
  service: 'خدمي',
  technical: 'تقني',
  administrative: 'إداري',
  office: 'مكتبي',
  media: 'إعلامي',
}

const PREFERRED_WORK_TIME: Record<string, string> = {
  administrative: 'دوام إداري',
  shifts: 'دوام بالورديات',
}

const DAMASCUS_STREETS_KNOWLEDGE: Record<string, string> = {
  none: 'لا يوجد',
  normal: 'معرفة عادية',
  main_roads_only: 'الطرق الرئيسية فقط',
  excellent: 'أعرفها كلها بشكل ممتاز',
}

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString('ar-SY', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    })
  } catch {
    return iso
  }
}

function formatLanguages(languages: { language: string; rating: string }[]) {
  if (!languages?.length) return '—'
  return languages.map((l) => `${l.language} (${l.rating})`).join('، ')
}

function formatList(arr: string[] | null | undefined) {
  if (!arr?.length) return '—'
  return arr.join('، ')
}

function getCellValue(
  row: EmploymentFormItem,
  key: keyof EmploymentFormItem
): string | number {
  const v = row[key]
  if (v === null || v === undefined) return '—'
  if (key === 'maritalStatus') return MARITAL_STATUS[String(v)] ?? String(v)
  if (key === 'desiredJobType') return DESIRED_JOB_TYPE[String(v)] ?? String(v)
  if (key === 'preferredWorkTime')
    return PREFERRED_WORK_TIME[String(v)] ?? String(v)
  if (key === 'damascusStreetsKnowledge')
    return DAMASCUS_STREETS_KNOWLEDGE[String(v)] ?? String(v)
  if (key === 'revolutionaryActivities') return formatList(v as string[])
  if (key === 'languages') return formatLanguages(v as { language: string; rating: string }[])
  if (key === 'visitedCountries') return formatList(v as string[])
  if (key === 'birthDate' || key === 'createdAt' || key === 'updatedAt')
    return formatDate(String(v))
  if (typeof v === 'boolean') return v ? 'نعم' : 'لا'
  if (key === 'personalPhoto' && typeof v === 'string') return v || '—'
  if (typeof v === 'object') return formatList(v as string[])
  return String(v)
}

// Header Component


export default function EmploymentFormsPage() {
  const [data, setData] = useState<EmploymentFormItem[]>([])
  const [meta, setMeta] = useState<EmploymentFormsMeta | null>(null)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<number | null>(null)

  const load = async (p: number) => {
    setLoading(true)
    setError(null)
    try {
      const res = await getEmploymentForms(p)
      setData(res.data)
      setMeta(res.meta)
    } catch (e: unknown) {
      const msg =
        e && typeof e === 'object' && 'response' in e
          ? (e as { response?: { data?: { message?: string } } }).response?.data
              ?.message
          : null
      setError(msg || 'فشل تحميل البيانات')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load(page)
  }, [page])

  const handleDelete = async (id: number) => {
    if (!window.confirm('هل أنت متأكد من حذف هذا النموذج؟')) return
    setDeletingId(id)
    try {
      await deleteEmploymentForm(id)
      await load(page)
    } catch (e: unknown) {
      const msg =
        e && typeof e === 'object' && 'response' in e
          ? (e as { response?: { data?: { message?: string } } }).response?.data
              ?.message
          : null
      alert(msg || 'فشل الحذف')
    } finally {
      setDeletingId(null)
    }
  }

  const handlePrint = (row: EmploymentFormItem) => {
    const val = (key: keyof EmploymentFormItem) => {
      const v = row[key]
      if (v === null || v === undefined) return '—'
      if (key === 'maritalStatus') return MARITAL_STATUS[String(v)] ?? String(v)
      if (key === 'desiredJobType') return DESIRED_JOB_TYPE[String(v)] ?? String(v)
      if (key === 'preferredWorkTime') return PREFERRED_WORK_TIME[String(v)] ?? String(v)
      if (key === 'damascusStreetsKnowledge')
        return DAMASCUS_STREETS_KNOWLEDGE[String(v)] ?? String(v)
      if (key === 'revolutionaryActivities') return formatList(v as string[])
      if (key === 'languages') return formatLanguages(v as { language: string; rating: string }[])
      if (key === 'visitedCountries') return formatList(v as string[])
      if (key === 'birthDate' || key === 'createdAt' || key === 'updatedAt')
        return formatDate(String(v))
      if (typeof v === 'boolean') return v ? 'نعم' : 'لا'
      if (key === 'personalPhoto' && typeof v === 'string') return v ? '✓ مرفقة' : '—'
      if (typeof v === 'object') return formatList(v as string[])
      return String(v)
    }
    const r = (label: string, value: string) =>
      `<tr><td class="lbl">${label}</td><td class="val">${value}</td></tr>`
    const photoUrl = row.personalPhoto?.startsWith('http')
      ? row.personalPhoto
      : row.personalPhoto
        ? `${API_BASE_URL.replace(/\/$/, '')}${row.personalPhoto.startsWith('/') ? '' : '/'}${row.personalPhoto}`
        : null
    const photoCell = photoUrl
      ? `<img src="${photoUrl}" alt="الصورة الشخصية" class="photo-img" />`
      : `<div class="no-photo">لا توجد<br/>صورة</div>`
    const html = `
<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>نموذج توظيف - ${val('fullName')}</title>
  <style>
    @page { size: A4; margin: 12mm 14mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Segoe UI', Tahoma, Arial, sans-serif; font-size: 10pt; line-height: 1.55; color: #1a1a1a; background: #fff; }
    .page { max-width: 182mm; margin: 0 auto; }

    /* ── الترويسة ── */
    .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #059669; padding-bottom: 10px; margin-bottom: 12px; }
    .header-right { text-align: right; }
    .min-name { font-size: 16pt; font-weight: bold; color: #059669; }
    .min-dept { font-size: 11pt; color: #047857; margin-top: 3px; }
    .logo-wrap { display: flex; flex-direction: column; align-items: center; gap: 4px; }
    .logo-img { width: 80px; height: 80px; object-fit: contain; }

    /* ── صف العنوان + الصورة ── */
    .title-row { display: flex; justify-content: space-between; align-items: center; background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%); border: 1px solid #6ee7b7; border-radius: 8px; padding: 10px 16px; margin-bottom: 14px; }
    .form-title { font-size: 21pt; font-weight: bold; color: #065f46; letter-spacing: 1px; }
    .form-sub   { font-size: 9pt; color: #059669; margin-top: 4px; font-style: italic; }
    .photo-img  { width: 125px; height: 125px; object-fit: cover; border: 2px solid #059669; border-radius: 6px; display: block; }
    .no-photo   { width: 125px; height: 125px; border: 2px dashed #6ee7b7; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 8pt; color: #9ca3af; text-align: center; background: #f9fafb; }

    /* ── الأقسام ── */
    .section { margin-bottom: 12px; page-break-inside: avoid; }
    .sec-title { font-size: 10.5pt; font-weight: bold; color: #fff; background: linear-gradient(to left, #059669, #047857); padding: 5px 12px; border-radius: 4px 4px 0 0; }
    table.data { width: 100%; border-collapse: collapse; border: 1px solid #d1fae5; border-top: none; }
    table.data tr:nth-child(even) td { background: #f0fdf4; }
    table.data td { padding: 4px 10px; border: 1px solid #d1fae5; vertical-align: top; font-size: 9.5pt; }
    table.data .lbl { width: 40%; font-weight: 600; color: #065f46; background: #ecfdf5; }
    table.data .val { color: #1f2937; }

    /* ── التوقيعات ── */
    .sigs { display: flex; justify-content: space-between; margin-top: 28px; padding-top: 10px; }
    .sig-box { text-align: center; font-size: 9pt; color: #374151; }
    .sig-line { width: 130px; border-bottom: 1px solid #374151; margin: 0 auto 5px; }

    /* ── التذييل ── */
    .footer { margin-top: 14px; padding-top: 8px; border-top: 1px solid #d1fae5; display: flex; justify-content: space-between; font-size: 8pt; color: #9ca3af; }

    @media print { .no-print { display: none !important; } }
  </style>
</head>
<body>
<div class="page">

  <!-- الترويسة: النص يميناً، اللوغو يساراً -->
  <div class="header">
    <div class="header-right">
      <div class="min-name">وزارة الداخلية</div>
      <div class="min-dept">إدارة التعاون الدولي</div>
    </div>
    <div class="logo-wrap">
      <img src="/logo.png" alt="شعار وزارة الداخلية" class="logo-img" />
    </div>
  </div>

  <!-- صف العنوان + الصورة الشخصية -->
  <div class="title-row">
    <div>
      <div class="form-title">نموذج توظيف</div>
      <div class="form-sub">Employment Application Form</div>
    </div>
    <div>${photoCell}</div>
  </div>

  <!-- البيانات الشخصية -->
  <div class="section">
    <div class="sec-title">البيانات الشخصية الأساسية</div>
    <table class="data">
      ${r('الاسم الثلاثي', val('fullName'))}
      ${r('اسم ونسبة الأم', val('motherFullName'))}
      ${r('مكان الولادة', val('birthPlace'))}
      ${r('تاريخ الولادة', val('birthDate'))}
      ${r('الرقم الوطني', val('nationalId'))}
      ${r('مكان القيد', val('registrationPlace'))}
      ${r('رقم القيد', val('registrationNumber'))}
      ${r('الأمانة', val('trust'))}
      ${r('الحالة الاجتماعية', val('maritalStatus'))}
      ${r('عدد الزوجات', val('wivesCount'))}
      ${r('عدد الأولاد', val('childrenCount'))}
    </table>
  </div>

  <!-- الإقامة -->
  <div class="section">
    <div class="sec-title">الإقامة</div>
    <table class="data">
      ${r('الإقامة السابقة', val('previousResidence'))}
      ${r('الإقامة الحالية', val('currentResidence'))}
    </table>
  </div>

  <!-- البيانات الصحية -->
  <div class="section">
    <div class="sec-title">البيانات الصحية</div>
    <table class="data">
      ${r('زمرة الدم', val('bloodType'))}
      ${r('أمراض مزمنة', val('chronicDiseases'))}
    </table>
  </div>

  <!-- الشهادة والمهارات -->
  <div class="section">
    <div class="sec-title">الشهادة والاختصاص والمهارات</div>
    <table class="data">
      ${r('الشهادة العلمية', val('educationLevel'))}
      ${r('الاختصاص', val('specialization'))}
      ${r('اللغات', val('languages'))}
      ${r('إتقان الأوفيس', val('officeSkillsLevel'))}
      ${r('دورات أخرى', val('otherCourses'))}
      ${r('الدول التي زارها', val('visitedCountries'))}
      ${r('قيادة السيارات الخفيفة', val('lightCarDrivingSkill'))}
      ${r('معرفة شوارع دمشق', val('damascusStreetsKnowledge'))}
    </table>
  </div>

  <!-- أرقام التواصل -->
  <div class="section">
    <div class="sec-title">أرقام التواصل</div>
    <table class="data">
      ${r('رقم الهاتف', val('phoneNumber'))}
      ${r('رقم واتساب', val('whatsappNumber'))}
      ${r('معرف تلغرام', val('telegramUsername'))}
      ${r('البريد الإلكتروني', val('email'))}
      ${r('فيسبوك', val('facebookAccount'))}
      ${r('انستغرام', val('instagramAccount'))}
      ${r('تيك توك', val('tiktokAccount'))}
      ${r('تويتر', val('twitterAccount'))}
      ${r('حسابات أخرى', val('otherSocialAccounts'))}
    </table>
  </div>

  <!-- البيانات المالية -->
  <div class="section">
    <div class="sec-title">البيانات المالية والممتلكات</div>
    <table class="data">
      ${r('الثروة المالية (دولار أمريكي)', val('wealthValue'))}
      ${r('حساب شام كاش', val('shamCashAccount'))}
      ${r('الممتلكات في الداخل والخارج', val('assetsDetails'))}
    </table>
  </div>

  <!-- الأعمال الثورية -->
  <div class="section">
    <div class="sec-title">الأعمال الثورية السابقة قبل وبعد التحرير</div>
    <table class="data">
      ${(() => {
        const acts = row.revolutionaryActivities
        if (!acts || !acts.length || (acts.length === 1 && !acts[0])) {
          return r('الأعمال الثورية', '—')
        }
        return acts
          .filter(a => a && a.trim())
          .map((a, i) => r(`العمل الثوري ${i + 1}`, a))
          .join('')
      })()}
    </table>
  </div>

  <!-- العمل والانتماء -->
  <div class="section">
    <div class="sec-title">العمل والانتماء</div>
    <table class="data">
      ${r('هل عمل لدى الحكومة السورية السابقة', val('workedInGovernment'))}
      ${r('الجهة الحكومية', val('governmentEntity'))}
      ${r('هل عضو في حزب أو جماعة سياسية', val('partyMembership'))}
      ${r('جهة الحزب', val('partyName'))}
      ${r('هل توجد قضايا قانونية في دولة معينة', val('legalIssues'))}
      ${r('تفاصيل المشكلة القانونية', val('legalIssueDetails'))}
      ${r('الأعمال السابقة في القطاع الخاص', val('privateSectorExperience'))}
    </table>
  </div>

  <!-- نوع العمل والراتب -->
  <div class="section">
    <div class="sec-title">نوع العمل والراتب</div>
    <table class="data">
      ${r('نوع العمل المرغوب', val('desiredJobType'))}
      ${r('أوقات العمل', val('preferredWorkTime'))}
      ${r('متفرغ للعمل', val('isFullyAvailable'))}
      ${r('الراتب المتوقع', val('expectedSalary'))}
    </table>
  </div>

  <!-- بيانات إضافية -->
  <div class="section">
    <div class="sec-title">بيانات إضافية – علاقات وأصدقاء</div>
    <table class="data">
      ${r('أصدقاء/أقارب في الحكومة السورية السابقة (الاسم الثلاثي، المكان، المسمى الوظيفي)', val('previousRegimeContacts'))}
      ${r('أصدقاء/أقارب في الحكومة السورية الحالية (الاسم الثلاثي، المكان، المسمى الوظيفي)', val('currentRegimeContacts'))}
    </table>
  </div>

  <!-- مشاكل مع الحكومة -->
  <div class="section">
    <div class="sec-title">  قضايا شخصية مع العاملين في الحكومة</div>
    <table class="data">
      ${r('قضايا مع عاملين في الحكومة السابقة (النظام البائد) (الاسم، المسمى، الزمان)', val('previousGovernmentIssues'))}
      ${r('قضايا مع عاملين في الحكومة الحالية (الاسم، المسمى، الزمان)', val('currentGovernmentIssues'))}
    </table>
  </div>

 

  <!-- التذييل -->
  <div class="footer">
    <span>تاريخ الطباعة: ${new Date().toLocaleDateString('ar-SY')}</span>
    <span>وزارة الداخلية – إدارة التعاون الدولي</span>
  </div>

</div>

<div class="no-print" style="position:fixed;bottom:20px;left:50%;transform:translateX(-50%);display:flex;gap:10px;z-index:999;">
  <button onclick="window.print()" style="padding:10px 28px;font-size:14px;cursor:pointer;background:#059669;color:#fff;border:none;border-radius:8px;font-family:inherit;">طباعة</button>
  <button onclick="window.close()" style="padding:10px 28px;font-size:14px;cursor:pointer;background:#6b7280;color:#fff;border:none;border-radius:8px;font-family:inherit;">إغلاق</button>
</div>
</body>
</html>`
    const w = window.open('', '_blank')
    if (w) {
      w.document.write(html)
      w.document.close()
    }
  }

  const columns: (keyof EmploymentFormItem)[] = [
    'id',
    'fullName',
    'motherFullName',
    'birthPlace',
    'birthDate',
    'nationalId',
    'registrationPlace',
    'registrationNumber',
    'trust',
    'maritalStatus',
    'wivesCount',
    'childrenCount',
    'previousResidence',
    'currentResidence',
    'bloodType',
    'chronicDiseases',
    'educationLevel',
    'specialization',
    'languages',
    'officeSkillsLevel',
    'otherCourses',
    'visitedCountries',
    'lightCarDrivingSkill',
    'damascusStreetsKnowledge',
    'phoneNumber',
    'whatsappNumber',
    'telegramUsername',
    'email',
    'facebookAccount',
    'instagramAccount',
    'tiktokAccount',
    'twitterAccount',
    'otherSocialAccounts',
    'wealthValue',
    'shamCashAccount',
    'assetsDetails',
    'workedInGovernment',
    'governmentEntity',
    'partyMembership',
    'partyName',
    'legalIssues',
    'legalIssueDetails',
    'revolutionaryActivities',
    'privateSectorExperience',
    'desiredJobType',
    'preferredWorkTime',
    'isFullyAvailable',
    'expectedSalary',
    'previousRegimeContacts',
    'currentRegimeContacts',
    'previousGovernmentIssues',
    'currentGovernmentIssues',
    'personalPhoto',
    'createdAt',
    'updatedAt',
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      {/* <PageHeader /> */}

      {/* Main Content */}
      <div className="max-w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Top Section */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-xl shadow-md border border-gray-200">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <FileText className="w-7 h-7 text-emerald-600" />
                نماذج التوظيف / الموظفين
              </h2>
              <p className="text-gray-600 text-sm mt-1">إدارة وعرض نماذج التوظيف الخاصة بالموظفين</p>
            </div>
           
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border-r-4 border-red-600 text-red-700 px-6 py-4 rounded-lg shadow-sm">
              <p className="font-medium">خطأ</p>
              <p className="text-sm mt-1">{error}</p>
            </div>
          )}

          {/* Data Table */}
          <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
            {loading ? (
              <div className="p-16 text-center">
                <div className="inline-flex flex-col items-center gap-3">
                  <div className="animate-spin">
                    <FileText className="w-10 h-10 text-emerald-600" />
                  </div>
                  <p className="text-gray-500 font-medium">جاري تحميل البيانات...</p>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-max divide-y divide-gray-200 w-full">
                  <thead className="bg-gradient-to-l from-emerald-50 to-emerald-25 sticky top-0 z-20">
                    <tr>
                      {columns.map((key) => (
                        <th
                          key={key}
                          className="px-4 py-3 text-right text-xs font-bold text-emerald-900 uppercase tracking-wider whitespace-nowrap min-w-[120px] border-b-2 border-emerald-200"
                        >
                          {employmentFormLabels[key] ?? key}
                        </th>
                      ))}
                      <th className="px-3 pr-20 py-3 text-right text-xs font-bold text-emerald-900 uppercase tracking-wider w-32 sticky end-0 bg-emerald-50 z-10 border-b-2 border-emerald-200">
                        عمليات
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {data.length === 0 ? (
                      <tr>
                        <td
                          colSpan={columns.length + 1}
                          className="px-4 py-12 text-center"
                        >
                          <div className="flex flex-col items-center gap-3">
                            <FileText className="w-12 h-12 text-gray-300" />
                            <p className="text-gray-500 font-medium">لا توجد بيانات لعرضها</p>
                            <p className="text-gray-400 text-sm">قم بإنشاء نموذج جديد للبدء</p>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      data.map((row) => (
                        <tr key={row.id} className="hover:bg-emerald-50 transition-colors">
                          {columns.map((key) => {
                            const val = getCellValue(row, key)
                            const isPhoto = key === 'personalPhoto' && val !== '—' && typeof val === 'string'
                            return (
                              <td
                                key={key}
                                className="px-4 py-3 text-sm text-gray-800 min-w-[120px] max-w-[280px] align-top break-words"
                                title={typeof val === 'string' ? val : String(val)}
                              >
                                {isPhoto ? (
                                  <a
                                    href={val as string}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-emerald-600 hover:text-emerald-800 hover:underline truncate block max-w-full font-medium"
                                  >
                                    عرض الصورة
                                  </a>
                                ) : (
                                  val
                                )}
                              </td>
                            )
                          })}
                          <td className="px-4 py-3 whitespace-nowrap sticky end-0 bg-white hover:bg-emerald-50 z-10 border-r border-gray-200 transition-colors">
                            <div className="flex gap-3 items-center justify-end">
                              <button
                                type="button"
                                onClick={() => handlePrint(row)}
                                title="طباعة النموذج"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-emerald-600 hover:text-emerald-800 hover:bg-emerald-50 rounded-md text-sm font-medium transition-colors"
                              >
                                <Printer className="w-4 h-4" />
                                <span className="hidden sm:inline">طباعة</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDelete(row.id)}
                                disabled={deletingId === row.id}
                                title="حذف النموذج"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-md text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                <Trash2 className="w-4 h-4" />
                                <span className="hidden sm:inline">{deletingId === row.id ? 'جاري...' : 'حذف'}</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}

            {/* Pagination */}
            {meta && meta.last_page > 1 && (
              <div className="px-4 sm:px-6 py-4 bg-gray-50 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-gray-700 font-medium">
                  عرض <span className="text-emerald-600 font-bold">{meta.from}</span> إلى <span className="text-emerald-600 font-bold">{meta.to}</span> من <span className="text-emerald-600 font-bold">{meta.total}</span>
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page <= 1}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:border-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    <ChevronRight className="w-4 h-4" />
                    السابق
                  </button>
                  <div className="flex items-center gap-2 px-4">
                    <span className="text-sm font-bold text-gray-900">{meta.current_page}</span>
                    <span className="text-gray-400">/</span>
                    <span className="text-sm text-gray-600">{meta.last_page}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPage((p) => Math.min(meta.last_page, p + 1))}
                    disabled={page >= meta.last_page}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:border-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    التالي
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}