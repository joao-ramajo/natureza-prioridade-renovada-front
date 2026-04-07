import LockOpenRoundedIcon from '@mui/icons-material/LockOpenRounded'
import { Box, Button, Paper, Stack, TextField, Typography } from '@mui/material'
import { type FormEvent, useEffect, useState } from 'react'
import { toast } from 'react-hot-toast'
import { useLocation, useNavigate } from 'react-router-dom'

import { useAuthSession } from '@/auth/context/AuthSessionContext'
import { useLoginMutation } from '@/auth/hooks/useLoginMutation'
import {
  getFormErrorMessage,
  getFormFieldError,
} from '@/shared/lib/getFormError'

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { signIn } = useAuthSession()
  const loginMutation = useLoginMutation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const redirectTo = location.state?.from?.pathname ?? '/'
  const emailError = getFormFieldError(loginMutation.error, 'email')
  const passwordError = getFormFieldError(loginMutation.error, 'password')
  const formErrorMessage =
    loginMutation.isError && !emailError && !passwordError
      ? getFormErrorMessage(
          loginMutation.error,
          'Nao foi possivel autenticar com a API.',
        )
      : null

  useEffect(() => {
    if (!formErrorMessage) {
      return
    }

    toast.error(formErrorMessage)
  }, [formErrorMessage])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const session = await loginMutation.mutateAsync({
      email,
      password,
    })

    signIn(session)
    navigate(redirectTo, { replace: true })
  }

  return (
    <Box
      sx={{
        alignItems: 'center',
        background:
          'radial-gradient(circle at top, rgba(37,109,90,0.2), transparent 28%), #F6F4EC',
        display: 'grid',
        minHeight: '100vh',
        px: { xs: 1.5, sm: 2 },
        py: { xs: 2, sm: 3 },
      }}
    >
      <Paper
        component="form"
        elevation={0}
        onSubmit={handleSubmit}
        sx={{
          border: '1px solid rgba(22,68,54,0.08)',
          justifySelf: 'center',
          maxWidth: 460,
          p: { md: 5, xs: 2.5 },
          width: '100%',
        }}
      >
        <Stack spacing={3}>
          <Stack spacing={1.5}>
            <Stack
              alignItems="center"
              direction="row"
              spacing={1.5}
              sx={{ color: 'primary.main' }}
            >
              <LockOpenRoundedIcon />
              <Typography fontWeight={800}>Acesso ao NPR</Typography>
            </Stack>

            <Typography
              sx={{ fontSize: { sm: '2.125rem', xs: '1.75rem' } }}
              variant="h4"
            >
              Entrar na plataforma
            </Typography>
            <Typography color="text.secondary">
              Use seu email e senha para obter a sessao com bearer token.
            </Typography>
          </Stack>

          <TextField
            autoComplete="email"
            error={Boolean(emailError)}
            helperText={emailError}
            label="Email"
            onChange={(event) => setEmail(event.target.value)}
            required
            type="email"
            value={email}
          />

          <TextField
            autoComplete="current-password"
            error={Boolean(passwordError)}
            helperText={passwordError}
            label="Senha"
            onChange={(event) => setPassword(event.target.value)}
            required
            type="password"
            value={password}
          />

          <Button
            disabled={loginMutation.isPending}
            fullWidth
            size="large"
            type="submit"
            variant="contained"
          >
            {loginMutation.isPending ? 'Entrando...' : 'Entrar'}
          </Button>
        </Stack>
      </Paper>
    </Box>
  )
}
