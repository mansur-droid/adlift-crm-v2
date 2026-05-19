import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useClientSubmissions() {
  const [submissions, setSubmissions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchSubmissions()
  }, [])

  async function fetchSubmissions() {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('client_submissions')
        .select(`
          *,
          freelancers (
            id,
            name,
            email
          )
        `)
        .order('created_at', { ascending: false })

      if (error) throw error
      setSubmissions(data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function createSubmission(submission) {
    try {
      const { data, error } = await supabase
        .from('client_submissions')
        .insert([submission])
        .select()
        .single()

      if (error) throw error
      await fetchSubmissions()
      return data
    } catch (err) {
      throw err
    }
  }

  async function updateSubmission(id, updates) {
    try {
      const { data, error } = await supabase
        .from('client_submissions')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (error) throw error
      await fetchSubmissions()
      return data
    } catch (err) {
      throw err
    }
  }

  async function deleteSubmission(id) {
    try {
      const { error } = await supabase
        .from('client_submissions')
        .delete()
        .eq('id', id)

      if (error) throw error
      await fetchSubmissions()
    } catch (err) {
      throw err
    }
  }

  async function checkDuplicate(email) {
    try {
      const { data, error } = await supabase
        .from('client_submissions')
        .select('id')
        .eq('email', email)
        .single()

      if (error && error.code !== 'PGRST116') throw error
      return data ? data.id : null
    } catch (err) {
      throw err
    }
  }

  return {
    submissions,
    loading,
    error,
    createSubmission,
    updateSubmission,
    deleteSubmission,
    checkDuplicate,
    refetch: fetchSubmissions,
  }
}
