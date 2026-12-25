import { useState } from 'react'
import { useTranslate } from '@/core/i18n/locale'
import type { Text } from '@/core/i18n/text'
import { useStore } from '@/core/state/store'
import { Button, Dialog } from '@/ui'
import { connectMidi, midiSoundStore, midiStatusStore, type MidiStatus } from './midiConnection'

const CONNECT: Text = { en: 'Connect my piano', vi: 'Kết nối đàn của tôi' }
const APP_SOUND: Text = { en: 'App makes the sound', vi: 'Ứng dụng phát âm thanh' }

const CLOSE: Text = { en: 'Close', vi: 'Đóng' }
const SCAN: Text = { en: 'Find my piano', vi: 'Tìm đàn của tôi' }
const ADVICE: Text = {
  en: 'Plug the piano in by USB and switch it on. Turn the app’s sound off if the piano makes its own.',
  vi: 'Cắm đàn qua cổng USB rồi bật đàn lên. Tắt âm thanh của ứng dụng nếu đàn tự phát tiếng.',
}

const describeStatus = (status: MidiStatus): Text => {
  switch (status.kind) {
    case 'idle':
      return ''
    case 'unsupported':
      return {
        en: 'This browser can’t connect pianos. Use Chrome or Edge.',
        vi: 'Trình duyệt này không kết nối được đàn. Hãy dùng Chrome hoặc Edge.',
      }
    case 'blocked':
      return {
        en: 'Connection blocked. Allow MIDI for this page in the browser, then try again.',
        vi: 'Kết nối bị chặn. Hãy cho phép MIDI cho trang này trong trình duyệt rồi thử lại.',
      }
    case 'noPiano':
      return {
        en: 'No piano found. Plug it in by USB and switch it on.',
        vi: 'Không tìm thấy đàn. Hãy cắm cáp USB và bật đàn lên.',
      }
    case 'connected':
      return { en: `Connected: ${status.names.join(', ')}`, vi: `Đã kết nối: ${status.names.join(', ')}` }
  }
}

export const MidiControl = () => {
  const t = useTranslate()
  const status = useStore(midiStatusStore)
  const isSoundOn = useStore(midiSoundStore)

  const [isOpen, setIsOpen] = useState(false)

  const isConnected = status.kind === 'connected'

  return (
    <>
      <Button aria-label={t(CONNECT)} className="flex items-center gap-2 text-sm max-sm:px-2.5" onClick={() => setIsOpen(true)}>
        <span className={`size-2 rounded-full ${isConnected ? 'bg-good' : 'bg-muted'}`} />
        MIDI
      </Button>
      {isOpen && (
        <Dialog title={t(CONNECT)} closeLabel={t(CLOSE)} onClose={() => setIsOpen(false)}>
          <p>{t(ADVICE)}</p>
          <p role="status" className="mt-3 min-h-[1.55em] font-semibold">
            {t(describeStatus(status))}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={isSoundOn}
                className="size-4 accent-felt"
                onChange={(event) => midiSoundStore.update(() => event.target.checked)}
              />
              {t(APP_SOUND)}
            </label>
            <Button variant="primary" onClick={() => void connectMidi()}>
              {t(SCAN)}
            </Button>
          </div>
        </Dialog>
      )}
    </>
  )
}
