import { useState, useEffect, useRef } from 'react'
import { useClientSubmissions } from './useClientSubmissions'

export function useGoogleFormSync() {
  const { createSubmission, checkDuplicate } = useClientSubmissions()
  const [syncUrl, setSyncUrl] = useState('')
  const [autoSyncEnabled, setAutoSyncEnabled] = useState(false)
  const [lastSynced, setLastSynced] = useState(null)
  const [syncStatus, setSyncStatus] = useState('idle') // idle, syncing, success, error
  const [syncMessage, setSyncMessage] = useState('')
  const [syncStats, setSyncStats] = useState({ imported: 0, duplicates: 0, errors: 0 })
  const intervalRef = useRef(null)

  // Load settings from localStorage on mount
  useEffect(() => {
    const savedUrl = localStorage.getItem('googleFormSyncUrl')
    const savedAutoSync = localStorage.getItem('googleFormAutoSyncEnabled')
    const savedLastSynced = localStorage.getItem('googleFormLastSynced')

    if (savedUrl) setSyncUrl(savedUrl)
    if (savedAutoSync) setAutoSyncEnabled(savedAutoSync === 'true')
    if (savedLastSynced) setLastSynced(new Date(savedLastSynced))
  }, [])

  // Save settings to localStorage when they change
  useEffect(() => {
    localStorage.setItem('googleFormSyncUrl', syncUrl)
  }, [syncUrl])

  useEffect(() => {
    localStorage.setItem('googleFormAutoSyncEnabled', autoSyncEnabled)
  }, [autoSyncEnabled])

  useEffect(() => {
    if (lastSynced) {
      localStorage.setItem('googleFormLastSynced', lastSynced.toISOString())
    }
  }, [lastSynced])

  // Auto-sync interval
  useEffect(() => {
    if (autoSyncEnabled && syncUrl) {
      intervalRef.current = setInterval(() => {
        syncNow()
      }, 5 * 60 * 1000) // 5 minutes
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [autoSyncEnabled, syncUrl])

  const parseCSV = (text) => {
    const lines = text.split('\n').filter(line => line.trim())
    if (lines.length < 2) return null

    const headerLine = lines[0]
    const headers = headerLine.split(',').map(h => h.trim().replace(/^"|"$/g, ''))

    const headerMap = {}
    headers.forEach((header, index) => {
      headerMap[header] = index
    })

    const data = []
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i]
      const values = line.split(',').map(v => v.trim().replace(/^"|"$/g, ''))

      const submission = {
        full_name: values[headerMap['Full Name']] || '',
        email: values[headerMap['Email Address']] || '',
        phone: values[headerMap['Phone Number']] || '',
        working_with_buyer_clients: values[headerMap['Are you currently working with buyer clients?']] || '',
        buyer_lead_generation: values[headerMap['How are you currently generating buyer leads?']] || '',
        open_to_prequalified_appointments: values[headerMap['Are you open to receiving pre-qualified buyer appointments?']] || '',
        preferred_client_type: values[headerMap['Preferred Client Type']] || '',
        status: 'new',
      }

      data.push(submission)
    }

    return data
  }

  const syncNow = async () => {
    if (!syncUrl) {
      setSyncStatus('error')
      setSyncMessage('Please enter a Google Sheets CSV URL')
      return
    }

    setSyncStatus('syncing')
    setSyncMessage('Syncing...')
    setSyncStats({ imported: 0, duplicates: 0, errors: 0 })

    try {
      const response = await fetch(syncUrl)
      if (!response.ok) {
        throw new Error(`Failed to fetch CSV: ${response.statusText}`)
      }

      const text = await response.text()
      const submissions = parseCSV(text)

      if (!submissions || submissions.length === 0) {
        setSyncStatus('success')
        setSyncMessage('No new submissions found')
        setLastSynced(new Date())
        return
      }

      let importedCount = 0
      let duplicateCount = 0
      let errorCount = 0

      for (const submission of submissions) {
        try {
          if (submission.email) {
            const existingId = await checkDuplicate(submission.email)
            if (existingId) {
              duplicateCount++
              continue
            }
          }

          if (submission.full_name && submission.email) {
            await createSubmission(submission)
            importedCount++
          }
        } catch (err) {
          errorCount++
          console.error('Error importing submission:', err)
        }
      }

      setSyncStats({ imported: importedCount, duplicates: duplicateCount, errors: errorCount })
      setSyncStatus('success')
      setSyncMessage(`Sync complete: ${importedCount} imported, ${duplicateCount} duplicates, ${errorCount} errors`)
      setLastSynced(new Date())

    } catch (err) {
      setSyncStatus('error')
      setSyncMessage(`Sync failed: ${err.message}`)
      console.error('Sync error:', err)
    }
  }

  return {
    syncUrl,
    setSyncUrl,
    autoSyncEnabled,
    setAutoSyncEnabled,
    lastSynced,
    syncStatus,
    syncMessage,
    syncStats,
    syncNow,
  }
}
