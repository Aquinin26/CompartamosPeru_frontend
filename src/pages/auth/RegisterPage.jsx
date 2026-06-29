import React, { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import {
  Box, Card, CardContent, TextField, Button, Typography,
  Alert, Grid, CircularProgress, Link, InputAdornment, IconButton,
  Stepper, Step, StepLabel,
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { authApi } from '../../api/authApi';
import { toast } from 'react-toastify';
import ProempresaLogo from '../../components/common/ProempresaLogo';

const validarPasswordFuerte = (password) => {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
  return regex.test(password);
};

const getStrength = (password) => {
  if (!password) return '';
  if (password.length < 8) return 'Débil';
  if (validarPasswordFuerte(password)) return 'Fuerte';
  return 'Media';
};

const RegisterPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  const {
    control, handleSubmit, watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      nombre_completo: '',
      dni: '',
      email: '',
      telefono: '',
      password: '',
      confirmPassword: '',
    },
  });

  const [passwordStrength, setPasswordStrength] = useState('');
  const [passwordPercent, setPasswordPercent] = useState(0);

  const pwd = watch('password');

  React.useEffect(() => {
    const strength = getStrength(pwd);
    setPasswordStrength(strength);

    if (!pwd) {
      setPasswordPercent(0);
      return;
    }

    if (strength === 'Débil') setPasswordPercent(33);
    else if (strength === 'Media') setPasswordPercent(66);
    else if (strength === 'Fuerte') setPasswordPercent(100);
  }, [pwd]);

  const onSubmit = async (data) => {
    setLoading(true);
    setError(null);
    try {
      await authApi.register({
        nombre_completo: data.nombre_completo,
        dni: data.dni,
        email: data.email,
        telefono: data.telefono,
        password: data.password,
      });
      toast.success('¡Cuenta creada exitosamente! Inicie sesión para continuar.');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Error al crear la cuenta.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #8E0E6F 0%, #C2188F 50%, #E91E63 100%)',
        p: 2,
      }}
    >
      <Button
  onClick={() => navigate('/login')}
  sx={{
    position: 'absolute',
    top: 12,
    left: 12,
    textTransform: 'none',
    fontWeight: 600,
    fontSize: '0.85rem',
    color: 'primary.main',
    backgroundColor: 'rgba(230, 37, 121, 0.75)',
    borderRadius: '20px',
    px: 2,
    py: 0.5,
    backdropFilter: 'blur(8px)',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
    },
  }}
>
  ← Regresar
</Button>
      <Card
        sx={{
          width: '100%',
          maxWidth: 560,
          borderRadius: 6,
          backdropFilter: 'blur(20px)',
          boxShadow: '0 25px 60px rgba(0,0,0,.25)',
          transition: '.3s',
          '&:hover': { transform: 'translateY(-4px)' },
        }}
      >
        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
            <ProempresaLogo size={36} />
            <Box>
              <Typography variant="subtitle1" fontWeight={700} color="primary.main">
                Banco Compartamos Perú
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Crear cuenta
              </Typography>
            </Box>
          </Box>

          <Typography variant="h5" fontWeight={700} color="primary.main">
            Registro de Cliente
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Complete sus datos para acceder
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <Grid container spacing={2}>

              <Grid item xs={12}>
                <Controller
                  name="nombre_completo"
                  control={control}
                  rules={{
                    required: 'El nombre completo es requerido',
                    minLength: { value: 3, message: 'Mínimo 3 caracteres' }
                  }}
                  render={({ field }) => (
                    <TextField {...field} fullWidth label="Nombre Completo"
                      error={!!errors.nombre_completo}
                      helperText={errors.nombre_completo?.message}
                    />
                  )}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <Controller
                  name="dni"
                  control={control}
                  rules={{
                    required: 'DNI requerido',
                    pattern: { value: /^\d{8}$/, message: 'DNI debe tener exactamente 8 dígitos' },
                  }}
                  render={({ field }) => (
                    <TextField {...field} fullWidth label="DNI" inputProps={{ maxLength: 8 }}
                      error={!!errors.dni}
                      helperText={errors.dni?.message}
                    />
                  )}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <Controller
                  name="telefono"
                  control={control}
                  render={({ field }) => (
                    <TextField {...field} fullWidth label="Teléfono (opcional)" />
                  )}
                />
              </Grid>

              <Grid item xs={12}>
                <Controller
                  name="email"
                  control={control}
                  rules={{
                    required: 'El correo es requerido',
                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Correo inválido' },
                  }}
                  render={({ field }) => (
                    <TextField {...field} fullWidth label="Correo Electrónico"
                      error={!!errors.email}
                      helperText={errors.email?.message}
                    />
                  )}
                />
              </Grid>

              <Grid item xs={12}>
                <Controller
                  name="password"
                  control={control}
                  rules={{
                    required: 'La contraseña es requerida',
                    validate: (value) =>
                      validarPasswordFuerte(value) ||
                      'Debe tener mayúscula, minúscula, número y símbolo',
                  }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Contraseña"
                      type={showPassword ? 'text' : 'password'}
                      onCopy={(e) => {
    e.preventDefault();
    toast.warning('No está permitido copiar la contraseña.'); // No se pertmite el CRTL + C, V  X
  }}

  onPaste={(e) => {
    e.preventDefault();
    toast.warning('No está permitido pegar la contraseña.');
  }}

  onCut={(e) => {
    e.preventDefault();
    toast.warning('No está permitido cortar la contraseña.');
  }}

  error={!!errors.password}
  helperText={
    errors.password?.message ||
    'Mínimo 8 caracteres, números y símbolos ($, #, @, &, etc.)'
  }
  InputProps={{
    endAdornment: (
      <InputAdornment position="end">
        <IconButton
          onClick={() => setShowPassword((p) => !p)}
          size="small"
        >
          {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
        </IconButton>
      </InputAdornment>
    ),
  }}
/>
                  )}
                />

                {/* 🔥 BARRA DE SEGURIDAD (AGREGADA) */}
                <Box
                  sx={{
                    height: 6,
                    width: '100%',
                    backgroundColor: '#eee',
                    borderRadius: 5,
                    mt: 1,
                    overflow: 'hidden',
                  }}
                >
                  <Box
                    sx={{
                      height: '100%',
                      width: `${passwordPercent}%`,
                      transition: '0.3s',
                      background:
                        passwordStrength === 'Fuerte'
                          ? 'green'
                          : passwordStrength === 'Media'
                          ? 'orange'
                          : 'red',
                    }}
                  />
                </Box>

              </Grid>

              {passwordStrength && (
                <Typography
                  variant="caption"
                  sx={{
                    display: 'block',
                    mt: 1,
                    fontWeight: 700,
                    color:
                      passwordStrength === 'Fuerte'
                        ? 'green'
                        : passwordStrength === 'Media'
                        ? 'orange'
                        : 'red',
                  }}
                >
                  Contraseña: {passwordStrength}
                </Typography>
              )}
              <Grid item xs={12}>
                <Controller
                  name="confirmPassword"
                  control={control}
                  rules={{
                    required: 'Confirme su contraseña',
                    validate: (v) => v === watch('password') || 'Las contraseñas no coinciden',
                  }}
                  render={({ field }) => (
                    <TextField {...field} fullWidth label="Confirmar Contraseña"
                      type={showPassword ? 'text' : 'password'}
                      onCopy={(e) => {
  e.preventDefault();
  toast.warning('No está permitido copiar la contraseña.');
}}

onPaste={(e) => {
  e.preventDefault();
  toast.warning('No está permitido pegar la contraseña.');
}}

onCut={(e) => {
  e.preventDefault();
  toast.warning('No está permitido cortar la contraseña.');
}}
                    />
                  )}
                />
              </Grid>

            </Grid>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              sx={{
                mt: 3,
                py: 1.7,
                borderRadius: 3,
                fontWeight: 700,
                background: 'linear-gradient(135deg,#C2188F,#E91E63)',
              }}
            >
              {loading ? <CircularProgress size={22} /> : 'Crear Cuenta'}
            </Button>
            <Box sx={{ textAlign: 'center', mt: 2 }}>
              <Typography variant="body2" color="text.secondary">
                ¿Ya tiene cuenta?{' '}
                <Link component={RouterLink} to="/login" fontWeight={600} underline="hover">
                  Ingresar
                </Link>
              </Typography>
            </Box>

          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default RegisterPage;