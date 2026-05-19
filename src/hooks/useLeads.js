import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useLeads() {
  const [leads, setLeads] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchLeads()
  }, [])

  async function fetchLeads() {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('leads')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setLeads(data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function createLead(lead) {
    try {
      const { data, error } = await supabase
        .from('leads')
        .insert([lead])
        .select()
        .single()

      if (error) throw error
      await fetchLeads()
      return data
    } catch (err) {
      throw err
    }
  }

  async function updateLead(id, updates) {
    try {
      const { data, error } = await supabase
        .from('leads')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (error) throw error
      await fetchLeads()
      return data
    } catch (err) {
      throw err
    }
  }

  async function deleteLead(id) {
    try {
      const { error } = await supabase
        .from('leads')
        .delete()
        .eq('id', id)

      if (error) throw error
      await fetchLeads()
    } catch (err) {
      throw err
    }
  }

  async function checkDuplicate(email) {
    try {
      const { data, error } = await supabase
        .from('leads')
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
    leads,
    loading,
    error,
    createLead,
    updateLead,
    deleteLead,
    checkDuplicate,
    refetch: fetchLeads,
  }
}
