import { useTranslate } from '@/core/i18n/locale'
import type { Text } from '@/core/i18n/text'
import { Button } from '@/ui'

const TITLE: Text = { en: 'This page stopped working', vi: 'Trang này đã gặp lỗi' }
const ADVICE: Text = {
  en: 'Your progress is saved. Reload to carry on.',
  vi: 'Tiến độ của bạn đã được lưu. Tải lại trang để tiếp tục.',
}
const RELOAD: Text = { en: 'Reload', vi: 'Tải lại' }

export const CrashMessage = () => {
  const t = useTranslate()

  return (
    <div role="alert" className="mx-auto flex max-w-[660px] flex-col items-start gap-4 p-6">
      <h2 className="text-3xl">{t(TITLE)}</h2>
      <p>{t(ADVICE)}</p>
      <Button variant="primary" onClick={() => window.location.reload()}>
        {t(RELOAD)}
      </Button>
    </div>
  )
}
