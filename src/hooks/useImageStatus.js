import { useEffect, useState } from 'react'

const IMAGE_LOAD_TIMEOUT_MS = 12000

function useImageStatus(timeoutMs = IMAGE_LOAD_TIMEOUT_MS) {
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    if (status !== 'loading' || timeoutMs <= 0) return undefined

    const timeoutId = window.setTimeout(() => setStatus('error'), timeoutMs)
    return () => window.clearTimeout(timeoutId)
  }, [status, timeoutMs])

  return {
    status,
    markLoaded: () => setStatus('loaded'),
    markError: () => setStatus('error'),
  }
}

export default useImageStatus
