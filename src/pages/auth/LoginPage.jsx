import React, { useEffect, useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useForm, Controller } from 'react-hook-form';
import {
  Box, Card, CardContent, TextField, Button, Typography,
  InputAdornment, IconButton, Alert, Divider, Link, CircularProgress,Dialog,DialogTitle,DialogContent,DialogActions,
} from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { login, selectIsAuthenticated, selectAuthLoading, selectAuthError, clearError } from '../../store/slices/authSlice';
import ProempresaLogo from '../../components/common/ProempresaLogo';

const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const loading = useSelector(selectAuthLoading);
  const error = useSelector(selectAuthError);
  const userRoles = useSelector((s) => s.auth.user?.roles || []);

  const [showPassword, setShowPassword] = React.useState(false);
  const [intentos, setIntentos] = useState(0);
  const [bloqueadoHasta, setBloqueadoHasta] = useState(
  localStorage.getItem("bloqueadoHasta") || null
  );
  const [showDemoAccounts, setShowDemoAccounts] = useState(false);
  const [developerPassword, setDeveloperPassword] = useState('');
  const [openDeveloperDialog, setOpenDeveloperDialog] = useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({ defaultValues: { email: '', password: '' } });

  useEffect(() => {
    if (isAuthenticated) {
      const isStaff = userRoles.some((r) =>
        ['ASESOR','ADMINISTRADOR','JEFE_REGIONAL','RIESGOS','COMITE','GERENCIA','COBRANZA'].includes(r)
      );
      navigate(isStaff ? '/core/dashboard' : '/dashboard', { replace: true });
    }
  }, [isAuthenticated, userRoles, navigate]);

  useEffect(() => {
  const handleKeyDown = (e) => {
    if (e.ctrlKey && e.altKey && e.key.toLowerCase() === 'd') {
      e.preventDefault();
      setOpenDeveloperDialog(true);
    }
  };

  window.addEventListener('keydown', handleKeyDown);

  return () => window.removeEventListener('keydown', handleKeyDown);
}, []);

  const onSubmit = (data) => {
    
    if (bloqueadoHasta && Date.now() < Number(bloqueadoHasta)) {
  const minutos = Math.ceil((Number(bloqueadoHasta) - Date.now()) / 60000);

  alert(`Cuenta bloqueada temporalmente.\nIntente nuevamente en ${minutos} minuto(s).`);
  return;
  }
  dispatch(login(data));
  };

  const DEMO_ACCOUNTS = [
    { label: 'Cliente', email: 'pedro.garcia@gmail.com' },
    { label: 'Asesor', email: 'asesor@compartamosperu.com.pe' },
    { label: 'Admin', email: 'admin@compartamosperu.com.pe' },
    { label: 'Jefe Regional', email: 'jefe@compartamosperu.com.pe' },
    { label: 'Riesgos', email: 'riesgos@compartamosperu.com.pe' },
    { label: 'Comité', email: 'comite@compartamosperu.com.pe' },
    { label: 'Gerencia', email: 'gerencia@compartamosperu.com.pe' },
    { label: 'Cobranza', email: 'cobranza@compartamosperu.com.pe' },
  ];

  const fillDemo = (email) => {
    setValue('email', email, { shouldValidate: true, shouldDirty: true, shouldTouch: true });
    setValue('password', 'Compartamosperu#', { shouldValidate: true, shouldDirty: true, shouldTouch: true });
  };

  const loginDemo = (email) => {
    dispatch(login({ email, password: 'Compartamosperu#' }));
  };

  const unlockDeveloperMode = () => {
  if (developerPassword === 'Compartamos2026#') {
    setShowDemoAccounts(true);
    setOpenDeveloperDialog(false);
    setDeveloperPassword('');
  } else {
    alert('Contraseña incorrecta.');   // Contraseña para las cuentas demo: Compartamos2026#
    setDeveloperPassword('');
  }
};

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        background: 'linear-gradient(135deg, #c2188f 0%, #501560 50%, #8e0e6ee2 100%)',
      }}
    >
      {/* Left panel - Branding */}
<Box
  sx={{
    display: { xs: 'none', lg: 'flex' },
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    p: 6,
    color: 'white',
    position: 'relative',
  }}
>
  <Box
    sx={{
      animation: 'float 5s ease-in-out infinite',
      '@keyframes float': {
        '0%': { transform: 'translateY(0px)' },
        '50%': { transform: 'translateY(-12px)' },
        '100%': { transform: 'translateY(0px)' },
      },
    }}
  >
    <ProempresaLogo size={120} />
  </Box>

  <Typography
    variant="h2"
    fontWeight={800}
    sx={{
      mt: 4,
      textAlign: 'center',
      lineHeight: 1.1,
    }}
  >
    Banco Compartamos
  </Typography>

  <Typography
    variant="h6"
    sx={{
      mt: 2,
      opacity: 0.9,
      textAlign: 'center',
      maxWidth: 450,
      fontWeight: 300,
    }}
  >
    Créditos, ahorros y soluciones financieras para impulsar tus metas.
  </Typography>

  {/* Cards flotantes */}
  <Box
    sx={{
      mt: 5,
      display: 'flex',
      gap: 3,
      flexWrap: 'wrap',
      justifyContent: 'center',
      maxWidth: 550,
    }}
  >
    {[
      {
        value: '+800K',
        label: 'Clientes atendidos',
      },
      {
        value: '25',
        label: 'Años de experiencia',
      },
      {
        value: '98%',
        label: 'Satisfacción',
      },
    ].map((item) => (
      <Box
        key={item.label}
        sx={{
          minWidth: 150,
          p: 3,
          borderRadius: 4,
          bgcolor: 'rgba(255,255,255,0.12)',
          backdropFilter: 'blur(15px)',
          border: '1px solid rgba(255,255,255,0.15)',
          transition: '.3s',
          '&:hover': {
            transform: 'translateY(-6px)',
            bgcolor: 'rgba(255,255,255,0.18)',
          },
        }}
      >
        <Typography
          variant="h4"
          fontWeight={900}
        >
          {item.value}
        </Typography>

        <Typography
          variant="body2"
          sx={{
            opacity: 0.8,
            mt: 1,
          }}
        >
          {item.label}
        </Typography>
      </Box>
    ))}
  </Box>

  {/* Mensaje destacado */}
  <Box
    sx={{
      mt: 5,
      p: 3,
      borderRadius: 4,
      bgcolor: 'rgba(255,255,255,0.08)',
      border: '1px solid rgba(255,255,255,0.15)',
      maxWidth: 500,
      textAlign: 'center',
    }}
  >
    <Typography
      sx={{
        fontSize: '1rem',
        opacity: 0.9,
      }}
    >
      Gestiona tus cuentas, transferencias y créditos desde cualquier lugar con total seguridad.
    </Typography>
  </Box>
</Box>

      {/* Right panel - form */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flex: { xs: 1, lg: 0.6 },
          p: { xs: 2, sm: 4 },
          bgcolor: { xs: 'transparent', lg: 'rgba(255,255,255,0.05)' },
        }}
      >
        <Card
          sx={{
            width: '100%',
            maxWidth: 440,
            borderRadius: 3,
            boxShadow: '0px 24px 64px rgba(0,0,0,0.3)',
          }}
        >
          {/* 👈 BOTÓN VOLVER AQUÍ */}
    <Button
      variant="text"
      onClick={() => navigate('/')}
      sx={{
        position: 'absolute',
        top: 20,
        left: 20,
        color: 'white',
        fontWeight: 600,
        zIndex: 10,
      }}
    >
      ← Volver
    </Button>

          <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
            {/* Mobile logo */}
            <Box sx={{ display: { xs: 'flex', lg: 'none' }, alignItems: 'center', gap: 1.5, mb: 3 }}>
              <ProempresaLogo size={36} />
              <Box>
                <Typography variant="subtitle1" fontWeight={700} color="primary.main">Banco Compartamos Perú</Typography>
                <Typography variant="caption" color="text.secondary">Portal de Clientes</Typography>
              </Box>
            </Box>

            <Typography variant="h5" fontWeight={700} color="primary.main" gutterBottom>
              Iniciar Sesión
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Ingrese sus credenciales para acceder a su cuenta
            </Typography>

            {error && (
              <Alert severity="error" sx={{ mb: 2 }} onClose={() => dispatch(clearError())}>
                {error}
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
              <Controller
                name="email"
                control={control}
                rules={{
                  required: 'El correo es requerido',
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Correo inválido' },
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Correo Electrónico"
                    type="email"
                    autoComplete="email"
                    error={!!errors.email}
                    helperText={errors.email?.message}
                    sx={{ mb: 2 }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <EmailIcon color="action" fontSize="small" />
                        </InputAdornment>
                      ),
                    }}
                  />
                )}
              />

              <Controller
                name="password"
                control={control}
                rules={{ required: 'La contraseña es requerida' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Contraseña"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    error={!!errors.password}
                    helperText={errors.password?.message}
                    sx={{ mb: 1 }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <LockIcon color="action" fontSize="small" />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton size="small" onClick={() => setShowPassword((p) => !p)}>
                            {showPassword ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                )}
              />

              <Box sx={{ textAlign: 'right', mb: 2.5 }}>
                <Link component={RouterLink} to="/recuperar-password" variant="caption" underline="hover">
                  ¿Olvidó su contraseña?
                </Link>
              </Box>

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                disabled={loading}
                sx={{ py: 1.5 }}
              >
                {loading ? <CircularProgress size={22} color="inherit" /> : 'Ingresar'}
              </Button>

              <Divider sx={{ my: 2.5 }}>
                <Typography variant="caption" color="text.secondary">¿No tiene cuenta?</Typography>
              </Divider>

              <Button
                component={RouterLink}
                to="/register"
                fullWidth
                variant="outlined"
                size="large"
              >
                Registrarse
              </Button>
            </Box>

            {/* Demo accounts */}
            {showDemoAccounts && (<Box sx={{ mt: 3, p: 2, bgcolor: 'grey.50', borderRadius: 2 }}>
              <Typography variant="caption" color="text.secondary" fontWeight={600} display="block" sx={{ mb: 1 }}>
                🔐 Click para autocompletar (password: Compartamosperu#)
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                {DEMO_ACCOUNTS.map((acc) => (
                  <Button
                    key={acc.label}
                    size="small"
                    variant="outlined"
                    sx={{ fontSize: '0.65rem', py: 0.3, px: 1 }}
                    onClick={() => fillDemo(acc.email)}
                  >
                    {acc.label}
                  </Button>
                ))}
              </Box>
            </Box>)}
            <Dialog
  open={openDeveloperDialog}
  onClose={() => setOpenDeveloperDialog(false)}
>
  <DialogTitle>Modo Desarrollador</DialogTitle>

  <DialogContent>
    <TextField
      autoFocus
      fullWidth
      type="password"
      label="Contraseña"
      value={developerPassword}
      onChange={(e) => setDeveloperPassword(e.target.value)}
      sx={{ mt: 1 }}
    />
  </DialogContent>

  <DialogActions>
    <Button onClick={() => setOpenDeveloperDialog(false)}>
      Cancelar
    </Button>

    <Button
      variant="contained"
      onClick={unlockDeveloperMode}
    >
      Aceptar
    </Button>
  </DialogActions>
</Dialog>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default LoginPage;


//Contraseña de Compartamos2026#
// Presionar Crtl + Shift + D
