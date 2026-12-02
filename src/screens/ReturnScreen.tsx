import { useEffect, useState } from 'preact/hooks'
import { decodePayload } from '../lib/codec'
import { receiveReturn } from '../lib/store'
import { celebrate } from '../lib/celebrate'
import { Banner, CardsSkeleton, Page } from '../lib/ui'

export function ReturnScreen({ code }: { code: string }) {
  const [err, setErr] = useState('')
  useEffect(() => {
    decodePayload<unknown>(code)
      .then(async (p) => {
        const res = await receiveReturn(p)
        if (res.ok) {
          celebrate('התשובה התקבלה')
          location.replace(location.pathname + '#d/' + res.decl.id)
        }
        else setErr(res.error)
      })
      .catch(() => setErr('הקישור פגום או חתוך. בקש מהחייל לשלוח שוב.'))
  }, [code])
  return (
    <Page title="קליטת תשובה" back="#">
      {err ? <Banner kind="bad">{err}</Banner> : <CardsSkeleton n={3} />}
    </Page>
  )
}
