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
        <Toolbar sx={{ px: { xs: 0.5, sm: 1 }, py: { xs: 1, sm: 1.5 } }}>
          <Container
            maxWidth="lg"
            sx={{
              alignItems: 'center',
              display: 'flex',
              justifyContent: 'space-between',
              px: { xs: 1, sm: 2 },
            }}
          >
            <Stack
              component={Link}
              direction="row"
              spacing={{ xs: 1, sm: 1.5 }}
              sx={{
                alignItems: 'center',
                color: 'inherit',
                textDecoration: 'none',
              }}
              to="/"
            >
              <ParkRoundedIcon color="primary" fontSize="medium" />
              <Box>
                <Typography fontWeight={800}>NPR</Typography>
                <Typography
                  color="text.secondary"
                  sx={{ display: { xs: 'none', sm: 'block' } }}
                  variant="caption"
                >
                  Natureza Prioridade Renovada
                </Typography>
              </Box>
            </Stack>

            <Stack
              alignItems="center"
              direction="row"
              spacing={{ xs: 1, sm: 1.5 }}
            >
              <Button
                color="primary"
                component={Link}
                size="small"
                startIcon={
                  <AddCircleOutlineRoundedIcon
                    sx={{ mr: { sm: 0, xs: -0.25 } }}
                  />
                }
                sx={{
                  minWidth: { xs: 'auto', sm: 0 },
                  px: { xs: 1.25, sm: 2.25 },
                }}
                to="/collection-points/new"
                variant="contained"
              >
                <Box
                  component="span"
                  sx={{ display: { xs: 'none', sm: 'inline' } }}
                >
                  Novo ponto
                </Box>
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
                    size="small"
                    startIcon={<LogoutRoundedIcon />}
                    sx={{
                      minWidth: { xs: 'auto', sm: 0 },
                      px: { xs: 1, sm: 1.5 },
                    }}
                    variant="text"
                  >
                    <Box
                      component="span"
                      sx={{ display: { xs: 'none', sm: 'inline' } }}
                    >
                      Sair
                    </Box>
                  </Button>
                </>
              ) : (
                <Button
                  component={Link}
                  size="small"
                  startIcon={<LoginRoundedIcon />}
                  sx={{
                    minWidth: { xs: 'auto', sm: 0 },
                    px: { xs: 1, sm: 1.5 },
                  }}
                  to="/login"
                  variant="text"
                >
                  <Box
                    component="span"
                    sx={{ display: { xs: 'none', sm: 'inline' } }}
                  >
                    Entrar
                  </Box>
                </Button>
              )}
            </Stack>
          </Container>
        </Toolbar>
      </AppBar>

      <Container
        maxWidth="lg"
        sx={{ pb: { xs: 5, md: 8 }, pt: { xs: 2.5, md: 7 } }}
      >
        <Outlet />
      </Container>
    </Box>
  )
}
