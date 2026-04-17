import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', () => {
  const supabase = useSupabase()
  const user = ref<any>(null)

  const register = async (payload: {
    first_name: string
    last_name: string
    email: string
    password: string
  }) => {
    const { data, error } = await supabase.auth.signUp({
      email: payload.email,
      password: payload.password,
    })

    if (error) throw error

    const userId = data.user?.id
    if (!userId) throw new Error('User ID missing')

    const { error: insertError } = await supabase.from('users').insert({
      id: userId,
      first_name: payload.first_name,
      last_name: payload.last_name,
      email: payload.email,
      password_hash: 'managed-by-supabase',
    })

    if (insertError) throw insertError

    const { error: statsError } = await supabase.from('player_stats').insert({
      user_id: userId,
    })

    if (statsError) throw statsError

    return data
  }

  const login = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) throw error

    user.value = data.user
  }

  return {
    user,
    register,
    login,
  }
})