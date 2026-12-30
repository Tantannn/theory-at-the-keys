import { useRef, useState, type ChangeEvent } from 'react'
import { useTranslate } from '@/core/i18n/locale'
import type { Text } from '@/core/i18n/text'
import { readBackup, writeBackup } from '@/core/state/backup'
import { stopMusic } from '@/features/instrument'
import { Button, Dialog, Row } from '@/ui'

const TEXT = {
  open: { en: 'Backup', vi: 'Sao lưu' },
  title: { en: 'Back up your progress', vi: 'Sao lưu tiến độ' },
  close: { en: 'Close', vi: 'Đóng' },
  advice: {
    en: 'Progress is kept only in this browser, and some browsers clear it after a while. Save a file to keep it safe or move it to another device.',
    vi: 'Tiến độ chỉ được lưu trong trình duyệt này, và một số trình duyệt sẽ xóa nó sau một thời gian. Hãy lưu thành tệp để giữ an toàn hoặc chuyển sang thiết bị khác.',
  },
  save: { en: 'Save a file', vi: 'Lưu thành tệp' },
  choose: { en: 'Open a file', vi: 'Mở tệp' },
  replace: { en: 'Replace my progress', vi: 'Thay tiến độ của tôi' },
} as const satisfies Record<string, Text>

type Restore = { readonly kind: 'none' | 'damaged' | 'done' } | { readonly kind: 'ready'; readonly run: () => void }

const RESTORE_TEXT: Record<Restore['kind'], Text> = {
  none: '',
  damaged: { en: 'This is not a backup from this app, or it is damaged.', vi: 'Tệp này không phải bản sao lưu của ứng dụng, hoặc đã bị hỏng.' },
  ready: {
    en: 'This replaces the progress and settings in this browser. It cannot be undone.',
    vi: 'Thao tác này thay toàn bộ tiến độ và cài đặt trong trình duyệt này, và không thể hoàn tác.',
  },
  done: { en: 'Your progress is back.', vi: 'Đã khôi phục tiến độ.' },
}

/** Some browsers start reading the file only after the click is over. */
const KEEP_FILE_MS = 10_000

const downloadBackup = () => {
  const url = URL.createObjectURL(new Blob([writeBackup()], { type: 'application/json' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'theory-at-the-keys-backup.json'
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), KEEP_FILE_MS)
}

export const BackupControl = () => {
  const t = useTranslate()

  const fileRef = useRef<HTMLInputElement>(null)

  const [isOpen, setIsOpen] = useState(false)
  const [restore, setRestore] = useState<Restore>({ kind: 'none' })

  const open = () => {
    setRestore({ kind: 'none' })
    setIsOpen(true)
  }
  const chooseFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target
    const file = input.files?.[0]
    if (!file) return
    // An unreadable file is reported like a damaged one.
    const run = readBackup(await file.text().catch(() => ''))
    // Lets the same file be chosen again.
    input.value = ''
    setRestore(run ? { kind: 'ready', run } : { kind: 'damaged' })
  }
  const replace = (run: () => void) => {
    stopMusic()
    run()
    setRestore({ kind: 'done' })
  }

  return (
    <>
      <Button className="shrink-0 text-sm" onClick={open}>
        {t(TEXT.open)}
      </Button>
      {isOpen && (
        <Dialog title={t(TEXT.title)} closeLabel={t(TEXT.close)} onClose={() => setIsOpen(false)}>
          <p>{t(TEXT.advice)}</p>
          <p role="status" className="my-3 min-h-[1.55em] font-semibold">
            {t(RESTORE_TEXT[restore.kind])}
          </p>
          <input ref={fileRef} hidden type="file" accept="application/json,.json" onChange={(event) => void chooseFile(event)} />
          <Row>
            <Button onClick={downloadBackup}>{t(TEXT.save)}</Button>
            <Button onClick={() => fileRef.current?.click()}>{t(TEXT.choose)}</Button>
            {restore.kind === 'ready' && (
              <Button variant="primary" onClick={() => replace(restore.run)}>
                {t(TEXT.replace)}
              </Button>
            )}
          </Row>
        </Dialog>
      )}
    </>
  )
}
