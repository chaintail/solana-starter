import { useRegisterSW } from 'virtual:pwa-register/react'
import { testIds } from '../testIds'
import { isBusy } from '../useTx'

export default function UpdateBar() {
  const { needRefresh, updateServiceWorker } = useRegisterSW()
  if (!needRefresh[0]) return null
  return (
    <div className="banner update" data-testid={testIds.updateReady}>
      Update ready, tap to reload{' '}
      <button onClick={() => !isBusy() && updateServiceWorker(true)}>Reload</button>
    </div>
  )
}
