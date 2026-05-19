import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useFreelancers() {
  const [freelancers, setFreelancers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchFreelancers()
  }, [])

  async function fetchFreelancers() {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('freelancers')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setFreelancers(data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function createFreelancer(freelancer) {
    try {
      const { data, error } = await supabase
        .from('freelancers')
        .insert([freelancer])
        .select()
        .single()

      if (error) throw error
      await fetchFreelancers()
      return data
    } catch (err) {
      throw err
    }
  }

  async function updateFreelancer(id, updates) {
    try {
      const { data, error } = await supabase
        .from('freelancers')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (error) throw error
      await fetchFreelancers()
      return data
    } catch (err) {
      throw err
    }
  }

  async function deleteFreelancer(id) {
    try {
      const { error } = await supabase
        .from('freelancers')
        .delete()
        .eq('id', id)

      if (error) throw error
      await fetchFreelancers()
    } catch (err) {
      throw err
    }
  }

  return {
    freelancers,
    loading,
    error,
    createFreelancer,
    updateFreelancer,
    deleteFreelancer,
    refetch: fetchFreelancers,
  }
}
