import { supabase } from '@src/api/supabase'
import { InputGroup } from '@src/shared/form/components/InputGroup'
import { useState, type SubmitEvent } from 'react'
import * as z from 'zod'

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(9, 'La contraseña debe tener al menos 9 caracteres'),
})

export const Login = () => {
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.target)
    const rawData = Object.fromEntries(formData)
    const { data: loginData } = loginSchema.safeParse(rawData)

    const { data, error } = await supabase.auth.signInWithPassword({
      email: loginData?.email ?? '',
      password: loginData?.password ?? '',
    })

    console.log({ data, error })
    setLoading(false)
  }

  return (
    <div className="w-50 mx-auto">
      <form
        onSubmit={handleLogin}
        method="post"
      >
        <InputGroup
          id="email"
          type="email"
          label="Correo electronico"
        />
        <InputGroup
          id="password"
          type="password"
          label="Contraseña"
        />

        <button
          className="btn btn-wide"
          type="submit"
        >
          {loading ? 'Iniciando...' : 'Iniciar sesion'}
        </button>
      </form>
    </div>
  )
}
