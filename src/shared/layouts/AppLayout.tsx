import AddCircleOutlineRoundedIcon from '@mui/icons-material/AddCircleOutlineRounded'
import ParkRoundedIcon from '@mui/icons-material/ParkRounded'
import {
  AppBar,
  Box,
  Button,
  Container,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material'
import { Link, Outlet } from 'react-router-dom'

export function AppLayout() {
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

            <Button
              color="primary"
              component={Link}
              startIcon={<AddCircleOutlineRoundedIcon />}
              to="/collection-points/new"
              variant="contained"
            >
              Novo ponto
            </Button>
          </Container>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ pb: 8, pt: { xs: 4, md: 7 } }}>
        <Outlet />
      </Container>
    </Box>
  )
}
