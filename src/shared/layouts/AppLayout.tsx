import AddCircleOutlineRoundedIcon from '@mui/icons-material/AddCircleOutlineRounded'
import LoginRoundedIcon from '@mui/icons-material/LoginRounded'
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded'
import ParkRoundedIcon from '@mui/icons-material/ParkRounded'
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Container,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material'
import { Link, Outlet } from 'react-router-dom'

import { useAuthSession } from '@/auth/context/AuthSessionContext'

export function AppLayout() {
  const { isAuthenticated, session, signOut } = useAuthSession()

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background:
          'radial-gradient(circle at top, rgba(77,156,121,0.18), transparent 32%), #F6F4EC',
      }}
    >
      <AppBar
        position="sticky"
        color="transparent"
        elevation={0}
        sx={{
          backdropFilter: 'blur(14px)',
          borderBottom: '1px solid rgba(22,68,54,0.08)',
        }}
      >
        <Toolbar sx={{ py: 1.5 }}>
          <Container
            maxWidth="lg"
            sx={{
              alignItems: 'center',
              display: 'flex',
              justifyContent: 'space-between',
            }}
          >
            <Stack
              component={Link}
              direction="row"
              spacing={1.5}
              sx={{
                alignItems: 'center',
                color: 'inherit',
                textDecoration: 'none',
              }}
              to="/"
            >
              <ParkRoundedIcon color="primary" />
              <Box>
                <Typography fontWeight={800}>NPR</Typography>
                <Typography color="text.secondary" variant="caption">
                  Natureza Prioridade Renovada
                </Typography>
              </Box>
            </Stack>

            <Stack alignItems="center" direction="row" spacing={1.5}>
              <Button
                color="primary"
                component={Link}
                startIcon={<AddCircleOutlineRoundedIcon />}
                to="/collection-points/new"
                variant="contained"
              >
                Novo ponto
              </Button>

              {isAuthenticated ? (
                <>
                  <Stack
                    alignItems="center"
                    direction="row"
                    spacing={1}
                    sx={{ display: { xs: 'none', md: 'flex' } }}
                  >
                    <Avatar
                      sx={{ bgcolor: 'primary.main', height: 34, width: 34 }}
                    >
                      {session?.user.name.charAt(0).toUpperCase()}
                    </Avatar>
                    <Box>
                      <Typography fontWeight={700} variant="body2">
                        {session?.user.name}
                      </Typography>
                      <Typography color="text.secondary" variant="caption">
                        {session?.user.email}
                      </Typography>
                    </Box>
                  </Stack>

                  <Button
                    onClick={signOut}
                    startIcon={<LogoutRoundedIcon />}
                    variant="text"
                  >
                    Sair
                  </Button>
                </>
              ) : (
                <Button
                  component={Link}
                  startIcon={<LoginRoundedIcon />}
                  to="/login"
                  variant="text"
                >
                  Entrar
                </Button>
              )}
            </Stack>
          </Container>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ pb: 8, pt: { xs: 4, md: 7 } }}>
        <Outlet />
      </Container>
    </Box>
  )
}
