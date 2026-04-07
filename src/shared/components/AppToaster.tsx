import { Toaster } from 'react-hot-toast'

export function AppToaster() {
  return (
    <Toaster
      position="bottom-center"
      toastOptions={{
        duration: 4000,
        style: {
          background: '#FFFDF8',
          border: '1px solid rgba(22,68,54,0.1)',
          color: '#163328',
          padding: '14px 16px',
        },
        success: {
          iconTheme: {
            primary: '#256D5A',
            secondary: '#FFFDF8',
          },
        },
        error: {
          iconTheme: {
            primary: '#B42318',
            secondary: '#FFFDF8',
          },
        },
      }}
    />
  )
}
