export default function PageHeader() {
  return (
    <header
      className="flex items-center justify-between gap-4 px-6 py-4 bg-white border-b border-gray-200 shadow-sm"
      style={{ backgroundColor: '#012623' }}
      dir="rtl"
    >
      <h1 className="text-lg sm:text-xl font-bold text-white">
        وزارة الداخلية - إدارة التعاون الدولي
      </h1>
      <img
        src="/logo.png"
        alt="شعار الجمهورية العربية السورية"
        className="h-12 sm:h-14 w-auto flex-shrink-0"
      />
    </header>
  )
}
