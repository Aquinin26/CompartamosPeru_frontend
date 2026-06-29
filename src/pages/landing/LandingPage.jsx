import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Container, Typography, Button, Grid, Card, CardContent,
  AppBar, Toolbar, IconButton, Drawer, List, ListItem, ListItemText,
  Chip, Avatar, Accordion, AccordionSummary, AccordionDetails,
  TextField, InputAdornment, Slider, Divider, useScrollTrigger,
  Fade, Tabs, Tab, Paper,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import SecurityIcon from '@mui/icons-material/Security';
import SpeedIcon from '@mui/icons-material/Speed';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CalculateIcon from '@mui/icons-material/Calculate';
import PeopleIcon from '@mui/icons-material/People';
import StarIcon from '@mui/icons-material/Star';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import ProempresaLogo from '../../components/common/ProempresaLogo';

// ── Colores institucionales ──────────────────────────────────────────
const PE_GREEN    = '#a058c7';   // fucsia principal
const PE_DKGREEN  = '#8e0e6ee2';   // morado/fucsia oscuro
const PE_YELLOW   = '#FFFFFF';   // blanco para acentos y textos
const PE_DARK     = '#1A1A1A';   // texto oscuro
const PE_GRAY     = '#F8F4F8';     // fondo claro

// ── Navbar ───────────────────────────────────────────────────────────
const Navbar = () => {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 50 });

  const navLinks = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Productos', href: '#productos' },
    { label: 'Simulador', href: '#simulador' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Agencias', href: '#agencias' },
    { label: 'Contacto', href: '#contacto' },
  ];

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={trigger ? 4 : 0}
        sx={{
          bgcolor: trigger ? '#49474767' : 'transparent',
          backdropFilter: trigger ? 'blur(12px)' : 'none',
          transition: 'all 0.3s ease',
          borderBottom: trigger ? '1px solid #3b8ba1' : 'none',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar sx={{ py: 1, gap: 2 }}>
            {/* Logo */}
            <Box
              sx={{ display: 'flex', alignItems: 'center', gap: 1.5, cursor: 'pointer', flexGrow: { xs: 1, md: 0 } }}
              onClick={() => scrollTo('#inicio')}
            >
              <ProempresaLogo size={36} />
              <Box>
                <Typography variant="subtitle1" fontWeight={800} sx={{ color: '#d427e4', lineHeight: 1.1, fontSize: '1rem' }}>
                  Banco
                </Typography>
                <Typography variant="subtitle1" fontWeight={900} sx={{ color: '#ffffff', lineHeight: 1.1, fontSize: '1.1rem', letterSpacing: '-0.5px' }}>
                  Compartamos
                </Typography>
              </Box>
            </Box>

            {/* Desktop links */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5, flexGrow: 1, justifyContent: 'center' }}>
              {navLinks.map((l) => (
                <Button
                  key={l.label}
                  onClick={() => scrollTo(l.href)}
                  sx={{
                    color: trigger ? '#ffffff' : 'white',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    px: 1.5,
                    '&:hover': { color: PE_GREEN, bgcolor: 'transparent' },
                    transition: 'color 0.2s',
                  }}
                >
                  {l.label}
                </Button>
              ))}
            </Box>

            {/* CTA Buttons */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
              <Button
                variant="outlined"
                onClick={() => navigate('/login')}
                sx={{
                  borderColor: trigger ? '#d7cf99' : 'white',
                  color: trigger ? '#000000' : 'white',
                  fontWeight: 700,
                  '&:hover': { borderColor: PE_GREEN, bgcolor: `${PE_GREEN}15` },
                }}
              >
                Iniciar Sesión
              </Button>
              <Button
                variant="contained"
                onClick={() => scrollTo('#simulador')}
                sx={{
                  bgcolor: '#ffffff',
                  fontWeight: 700,
                  '&:hover': { bgcolor: '#ffffff' },
                  boxShadow: '0 4px 14px rgba(127, 53, 177, 0.8)',
                }}
              >
                Simula tu crédito
              </Button>
            </Box>

            {/* Mobile menu */}
            <IconButton
              sx={{ display: { md: 'none' }, color: trigger ? '#333' : 'white' }}
              onClick={() => setMobileOpen(true)}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer anchor="right" open={mobileOpen} onClose={() => setMobileOpen(false)}>
        <Box sx={{ width: 280, pt: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', px: 2, mb: 2 }}>
            <Typography variant="h6" fontWeight={700} color={PE_GREEN}>Banco Compartamos Perú</Typography>
            <IconButton onClick={() => setMobileOpen(false)}><CloseIcon /></IconButton>
          </Box>
          <Divider />
          <List>
            {navLinks.map((l) => (
              <ListItem key={l.label} button onClick={() => scrollTo(l.href)}>
                <ListItemText primary={l.label} primaryTypographyProps={{ fontWeight: 600 }} />
              </ListItem>
            ))}
          </List>
          <Divider />
          <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Button fullWidth variant="outlined" color="success" onClick={() => navigate('/login')}>Iniciar Sesión</Button>
            <Button fullWidth variant="contained" sx={{ bgcolor: PE_GREEN }} onClick={() => { navigate('/login'); setMobileOpen(false); }}>
              Simula tu crédito
            </Button>
          </Box>
        </Box>
      </Drawer>
    </>
  );
};

// ── Hero Section ──────────────────────────────────────────────────────
const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <Box
      id="inicio"
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #8E0E6F 0%, #C2188F 55%, #E91E63 100%)',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative circles */}
      {[
        { size: 500, top: -100, right: -100, opacity: 0.06 },
        { size: 300, top: '30%', right: '5%', opacity: 0.08 },
        { size: 200, bottom: '10%', left: '10%', opacity: 0.06 },
      ].map((c, i) => (
        <Box
          key={i}
          sx={{
            position: 'absolute',
            width: c.size,
            height: c.size,
            borderRadius: '50%',
            bgcolor: 'white',
            opacity: c.opacity,
            top: c.top,
            right: c.right,
            bottom: c.bottom,
            left: c.left,
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* Yellow accent bar */}
      <Box sx={{ position: 'absolute', top: 0, left: 0, width: 6, height: '100%', bgcolor: PE_YELLOW }} />

      <Container maxWidth="xl" sx={{ pt: 12, pb: 8 }}>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <Chip
              label="✅ Años impulsando microempresas en el Perú"
              sx={{ bgcolor: `${PE_YELLOW}30`, color: PE_YELLOW, fontWeight: 700, mb: 3, fontSize: '0.8rem' }}
            />
            <Typography
              variant="h2"
              fontWeight={900}
              color="white"
              sx={{ fontSize: { xs: '2.2rem', md: '3.2rem' }, lineHeight: 1.15, mb: 2 }}
            >
              Impulsamos el{' '}
              <Box component="span" sx={{ color: PE_YELLOW }}>crecimiento</Box>
              {' '}de tu negocio
            </Typography>
            <Typography variant="h6" sx={{ color: 'rgba(255,255,255,0.85)', fontWeight: 300, mb: 4, maxWidth: 480, lineHeight: 1.7 }}>
              Créditos rápidos, seguros de ahorro y servicios financieros diseñados para microempresarios
              y pequeños empresarios del Perú.
            </Typography>

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                onClick={() => navigate('/login')}
                sx={{
                  bgcolor: PE_YELLOW,
                  color: '#030303cb',
                  fontWeight: 800,
                  px: 4,
                  py: 1.8,
                  fontSize: '1rem',
                  '&:hover': { bgcolor: '#f94f25', transform: 'translateY(-2px)' },
                  boxShadow: '0 6px 20px  rgba(170, 53, 253, 0.5)',
                  transition: 'all 0.2s',
                }}
              >
                Solicitar crédito
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={() => document.querySelector('#simulador')?.scrollIntoView({ behavior: 'smooth' })}
                sx={{
                  borderColor: 'white',
                  color: 'white',
                  fontWeight: 700,
                  px: 4,
                  py: 1.8,
                  '&:hover': { borderColor: PE_YELLOW, color: PE_YELLOW, bgcolor: 'transparent' },
                }}
              >
                Simular cuota
              </Button>
            </Box>

            {/* Stats */}
            <Grid container spacing={3} sx={{ mt: 5 }}>
              {[
                { value: '+50K', label: 'Clientes atendidos' },
                { value: '+40', label: 'Agencias a nivel nacional' },
                { value: '15+', label: 'Años de experiencia' },
                { value: '100%', label: 'Satisfacción del cliente' },
              ].map((s) => (
                <Grid item xs={6} sm={3} key={s.label}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h4" fontWeight={900} color={PE_YELLOW}>{s.value}</Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.75rem' }}>
                      {s.label}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>

{/* Hero Card Compartamos Style */}
<Grid
  item
  xs={12}
  md={6}
  sx={{
    display: { xs: 'none', md: 'flex' },
    justifyContent: 'center',
  }}
>
  <Box
    sx={{
      width: '100%',
      maxWidth: 650,
      p: 1.5,
      borderRadius: '24px',
      background:
        'linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.05))',
      border: '1px solid rgba(255,255,255,0.15)',
      backdropFilter: 'blur(20px)',
    }}
  >
    {/* Tarjeta */}
    <Card
      sx={{
        borderRadius: 5,
        overflow: 'hidden',
        background:
          'linear-gradient(135deg, #E0008A 0%, #B23DC8 100%)',
        color: 'white',
        boxShadow: '0 25px 50px rgba(0,0,0,0.25)',
        transition: 'all .3s ease',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: '0 35px 60px rgba(0,0,0,0.35)',
        },
      }}
    >
      {/* Parte superior */}
      <Box sx={{ p: 3 }}>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={5}
        >
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: '1rem',
            }}
          >
            Cuenta WOW
          </Typography>

          <Typography
            sx={{
              fontWeight: 700,
              fontSize: '1rem',
              opacity: 0.9,
            }}
          >
            BancoCompartamos
          </Typography>
        </Box>

        <Typography
          sx={{
            fontSize: '2.3rem',
            fontWeight: 900,
            letterSpacing: 2,
            mb: 4,
          }}
        >
          **** **** **** 4521
        </Typography>

        <Box
          display="flex"
          justifyContent="space-between"
        >
          <Box>
            <Typography
              sx={{
                opacity: 0.7,
                fontSize: '.85rem',
              }}
            >
              Titular
            </Typography>

            <Typography
              sx={{
                fontWeight: 700,
                fontSize: '1.1rem',
              }}
            >
              MARÍA QUISPE
            </Typography>
          </Box>

          <Box textAlign="right">
            <Typography
              sx={{
                opacity: 0.7,
                fontSize: '.85rem',
              }}
            >
              Vence
            </Typography>

            <Typography
              sx={{
                fontWeight: 700,
                fontSize: '1.1rem',
              }}
            >
              12/29
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Parte inferior */}
      <Box
        sx={{
          p: 3,
          background: 'rgba(255,255,255,0.08)',
        }}
      >
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <Box
              sx={{
                p: 2,
                borderRadius: 3,
                bgcolor: 'rgba(255,255,255,0.08)',
                transition: '.3s',
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.15)',
                },
              }}
            >
              <Typography
                sx={{
                  fontSize: '.85rem',
                  opacity: 0.7,
                }}
              >
                Saldo disponible
              </Typography>

              <Typography
                sx={{
                  fontSize: '1.5rem',
                  fontWeight: 800,
                }}
              >
                S/ 8,540.50
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={6}>
            <Box
              sx={{
                p: 2.5,
                borderRadius: 3,
                bgcolor: 'rgba(255,255,255,0.08)',
                transition: '.3s',
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.15)',
                },
              }}
            >
              <Typography
                sx={{
                  fontSize: '.85rem',
                  opacity: 0.7,
                }}
              >
                Rendimiento
              </Typography>

              <Typography
                sx={{
                  fontSize: '1.6rem',
                  fontWeight: 800,
                  color: '#FFB7E9',
                }}
              >
                +4% anual
              </Typography>
            </Box>
          </Grid>
        </Grid>

        <Button
          fullWidth
          size="large"
          variant="contained"
          onClick={() => navigate('/login')}
          sx={{
            mt: 3,
            py: 1.6,
            fontWeight: 700,
            borderRadius: 3,
            bgcolor: '#FFFFFF',
            color: '#060606',
            textTransform: 'none',
            '&:hover': {
              bgcolor: '#F5F5F5',
            },
          }}
        >
          Ver cuenta
        </Button>
      </Box>
    </Card>
  </Box>
</Grid>
        </Grid>
      </Container>

      {/* Wave bottom */}
      <Box sx={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,60 L0,60 Z" fill={PE_GRAY} />
        </svg>
      </Box>
    </Box>
  );
};

// ── Productos Section ─────────────────────────────────────────────────
const ProductosSection = () => {
  const navigate = useNavigate();
  const [tabValue, setTabValue] = useState(0);

  const negocios = [
    {
      icon: '🏪',
      title: 'Crédito Individual',
      desc: 'Para negocios con ventas mensuales hasta S/ 40,000. Sin comisiones por apertura y administración.',
      monto: 'Hasta S/ 40,000',
      plazo: 'De 6 - 24 meses',
      tasa: 'Desde 22 - 114% TEA',
      color: PE_GREEN,
      features: ['Opción de contratar el Seguro Compartamos Protección', 'Renovación al instante', 'Sin aval para clientes con buen comportamiento de pago'],
    },
    {
      icon: '🏭',
      title: 'Crédito Grupal',
      desc: 'Financia el crecimiento de tu pequeña empresa con montos mayores.',
      monto: 'Hasta S/ 13,000',
      plazo: 'De 14 - 28 dias',
      tasa: 'Desde 107 - 114% TEA',
      color: '#1976D2',
      features: ['Renovación al instante', 'Sin comisiones por apertura y administración', 'Acceso a créditos personales como Crédito Adicional Plus', 'No se requiere de Aval'],
    },
    {
      icon: '🏢',
      title: 'Crédito Crece y Mejora',
      desc: 'Soluciones de financiamiento para medianas empresas en crecimiento.',
      monto: 'Hasta S/ 10,000',
      plazo: 'De 6 meses',
      tasa: 'Desde 50-80% TEA',
      color: '#7B1FA2',
      features: ['Sin comisiones por apertura y administración', 'No se requiere aval', 'Tasas preferenciales', 'Sin comisiones por apertura y administración'],
    },
    
  ];

  const personas = [
    {
      icon: '👤',
      title: 'CUENTA DE AHORRO WOW',
      desc: 'Ahorra más rápido y fácil con nuestra Cuenta de Ahorros WOW y disfruta de todos los beneficios.',
      monto: 'Hasta S/ 300',
      plazo: '3 a 36 meses',
      tasa: 'Desde 4% TEA',
      color: '#E64A19',
      features: ['Sin monto mínimo de apertura', 'Procedimiento aplicable en caso de fallecimiento del titular de la cuenta', 'Procedimiento para la cancelación de la cuenta de Depósito', 'Retira en cajeros automáticos de la RED UNICARD'],
    },
    {
      icon: '🏦',
      title: 'CUENTA SIMPLE',
      desc: 'Envia y recibe dinero solo con tu número de celular a otras entidades financieras.',
      monto: 'Sin monto mínimo',
      plazo: 'Sin plazo fijo',
      tasa: 'Hasta 0.01% TEA',
      color: '#00796B',
      features: ['Sin cobro de mantenimiento de cuenta y comisiones', 'Realiza hasta 3 retiros gratis en cajeros automáticos de otras instituciones', 'Compra por internet con tu tarjeta de débito sin salir de casa', 'Recibe el pago de intereses de tu Depósito a Plazo Fijo de Compartamos'],
    },
    {
      icon: '📅',
      title: 'CUENTA EMPRENDEDORES',
      desc: 'Destinada a emprendedores como tú para brindarte seguridad y disponibilidad de tu dinero en los desembolsos que realices.',
      monto: 'Desde S/ 1,000',
      plazo: 'Sin plazo fijo',
      tasa: 'Hasta 0.01% TEA',
      color: '#F57F17',
      features: ['Sin monto mínimo de apertura', 'Compra por internet y en establecimientos a nivel nacional con tu tarjeta de débito','Realiza retiros ilimitados y gratuitos en cajeros', 'Recibe pagos de tus clientes brindándole tu número de cuenta'],
    },
    {
      icon: '👤👤👤',
      title: 'CUENTA DE AHORRO GRUPAL',
      desc: 'Genera una buena cultura de ahorro mediante los depósitos cada 14 días que coincide con las fechas del Crédito Grupal',
      monto: 'Sin monto mínimo',
      plazo: 'Sin plazo fijo',
      tasa: 'Hasta 0.10% TEA',
      color: '#110484',
      features: ['Sin cobro de mantenimiento de cuenta', 'Sin monto mínimo de apertura', 'Hasta 2 retiros en ventanilla libres de comisión al mes', 'Deposita en agentes Kasnet a nivel nacional con tu número de cuenta'],
    },
    {
      icon: '👤',
      title: 'CUENTA CRECE LIBRE',
      desc: 'Ahorra, gana y siente la libertad financiera. Con la cuenta Crece Libre podrás disponer de tus ahorros libremente',
      monto: 'Hasta S/ 40',
      plazo: 'De 3 a 36 meses',
      tasa: 'Solo extranjero (0.01 - 0.07)%',
      color: '#e65319',
      features: ['Sin cobro de mantenimiento de cuenta', 'Depósitos ilimitados y gratuitos en ventanilla a nivel nacional', 'Depósitos ilimitados y gratuitos en ventanilla a nivel nacional', 'Monto mínimo de apertura para la cuenta Crece Libre en dólares', 'Tipo de cambio preferencial'],
    },
    {
      icon: '🏦',
      title: 'CUENTA PERSONA JURIDICA',
      desc: 'Cuenta de ahorros y Deposito a Plazo Fijo / Persona Juridica',
      monto: 'Hasta S/ 500',
      plazo: 'De 3 años',
      tasa: 'Desde 2.30% TEA',
      color: '#e6a519',
      features: ['Ofrecemos diversas tasas de interés según la rentabilidad que deseas', 'Elige el plazo que más te convenga', 'Renovación automática'],
    },
    {
      icon: '🏦',
      title: 'CUENTA CTS (CON ABONOS)',
      desc: 'Cuenta de ahorro ante riesgos',
      monto: 'Hasta S/ 5000',
      plazo: 'De 3 años',
      tasa: 'Desde 5.75% TEA',
      color: '#19e6e6',
      features: ['Abre tu cuenta CTS sin monto mínimo de apertura.', 'Elige el plazo que más te convenga', 'Renovación automática'],
    },
    {
      icon: '🏦',
      title: 'DEPOSITO A PLAZO FIJO',
      desc: 'Invierte tus ahorros y crece',
      monto: 'Hasta S/ 500',
      plazo: 'De 3 años',
      tasa: 'Desde 4.6% TEA',
      color: '#e63b19',
      features: ['Sin cobro de mantenimiento de cuenta', 'Elige el plazo que más te convenga', 'Renovación automática'],
    },
  ];

  const items = tabValue === 0 ? negocios : personas;

  return (
    <Box id="productos" sx={{ bgcolor: PE_GRAY, py: { xs: 8, md: 12 } }}>
      <Container maxWidth="xl">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Chip label="Nuestros Productos" sx={{ bgcolor: `${PE_GREEN}20`, color: PE_DKGREEN, fontWeight: 700, mb: 2 }} />
          <Typography variant="h3" fontWeight={800} color={PE_DARK} gutterBottom>
            Soluciones para cada necesidad
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 500, mx: 'auto' }}>
            Productos financieros diseñados para microempresarios, pequeños empresarios y personas naturales del Perú.
          </Typography>
        </Box>

        {/* Tabs Negocios / Personas */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 5 }}>
          <Paper elevation={0} sx={{ borderRadius: 10, p: 0.5, bgcolor: 'white', border: '1px solid #e0e0e0' }}>
            <Tabs
              value={tabValue}
              onChange={(_, v) => setTabValue(v)}
              TabIndicatorProps={{ style: { display: 'none' } }}
            >
              {['🏪 Negocios', '👤 Personas'].map((label, i) => (
                <Tab
                  key={label}
                  label={label}
                  sx={{
                    borderRadius: 8,
                    fontWeight: 700,
                    minWidth: 140,
                    bgcolor: tabValue === i ? PE_GREEN : 'transparent',
                    color: tabValue === i ? 'white !important' : 'text.secondary',
                    transition: 'all 0.2s',
                  }}
                />
              ))}
            </Tabs>
          </Paper>
        </Box>

        <Grid container spacing={3}>
          {items.map((prod) => (
            <Grid item xs={12} md={4} key={prod.title}>
              <Card
                sx={{
                  height: '100%',
                  borderRadius: 3,
                  boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
                  border: `2px solid transparent`,
                  transition: 'all 0.25s ease',
                  '&:hover': {
                    transform: 'translateY(-6px)',
                    border: `2px solid ${prod.color}`,
                    boxShadow: `0 12px 32px ${prod.color}30`,
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ fontSize: '1.5rem', mb: 1.5 }}>{prod.icon}</Box>
                  <Typography variant="h6" fontWeight={800} color={PE_DARK} gutterBottom>
                    {prod.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5, lineHeight: 1.7 }}>
                    {prod.desc}
                  </Typography>

                  <Grid container spacing={1} sx={{ mb: 2.5 }}>
                    {[
                      { label: 'Monto', value: prod.monto },
                      { label: 'Plazo', value: prod.plazo },
                      { label: 'Tasa', value: prod.tasa },
                    ].map((d) => (
                      <Grid item xs={12} key={d.label}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 0.5, borderBottom: '1px dashed #e0e0e0' }}>
                          <Typography variant="caption" color="text.secondary">{d.label}</Typography>
                          <Typography variant="caption" fontWeight={700} color={prod.color}>{d.value}</Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>

                  {prod.features.map((f) => (
                    <Box key={f} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                      <CheckCircleIcon sx={{ color: prod.color, fontSize: 16 }} />
                      <Typography variant="caption" fontWeight={600}>{f}</Typography>
                    </Box>
                  ))}

                  <Button
                    fullWidth
                    variant="contained"
                    sx={{ mt: 2.5, bgcolor: prod.color, fontWeight: 700, py: 1.2, '&:hover': { filter: 'brightness(0.9)' } }}
                    onClick={() => navigate('/login')}
                  >
                    Solicitar
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

// ── Simulador Section ─────────────────────────────────────────────────
const SimuladorSection = () => {
  const navigate = useNavigate();
  const [monto, setMonto] = useState(10000);
  const [plazo, setPlazo] = useState(24);
  const [tea] = useState(0.28);

  const calcCuota = () => {
    const tm = tea / 12;
    return Math.round((monto * (tm * Math.pow(1 + tm, plazo))) / (Math.pow(1 + tm, plazo) - 1) * 100) / 100;
  };

  const cuota = calcCuota();
  const totalPagar = Math.round(cuota * plazo * 100) / 100;
  const totalInteres = Math.round((totalPagar - monto) * 100) / 100;

  return (
    <Box
      id="simulador"
      sx={{
        py: { xs: 8, md: 12 },
        background: 'linear-gradient(135deg, #8E0E6F 0%, #C2188F 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Box sx={{ position: 'absolute', top: '10%', right: '-5%', width: 400, height: 400, borderRadius: '50%', bgcolor: `${PE_GREEN}08`, pointerEvents: 'none' }} />

      <Container maxWidth="xl">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Chip icon={<CalculateIcon sx={{ fontSize: 16 }} />} label="Simulador de Crédito"
            sx={{ bgcolor: `${PE_GREEN}25`, color: PE_YELLOW, fontWeight: 700, mb: 2 }} />
          <Typography variant="h3" fontWeight={800} color="white" gutterBottom>
            Calcula tu cuota en segundos
          </Typography>
          <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.7)', maxWidth: 500, mx: 'auto' }}>
            Sin compromisos. Conoce exactamente cuánto pagarás antes de solicitar tu crédito.
          </Typography>
        </Box>

        <Grid container spacing={4} justifyContent="center">
          <Grid item xs={12} md={6}>
            <Card sx={{ bgcolor: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 3, p: 4 }}>
              {/* Monto */}
              <Box sx={{ mb: 4 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography color="rgba(255,255,255,0.8)" fontWeight={600}>Monto a solicitar</Typography>
                  <Chip label={`S/ ${monto.toLocaleString('es-PE')}`} sx={{ bgcolor: PE_GREEN, color: 'white', fontWeight: 700 }} />
                </Box>
                <Slider
                  value={monto}
                  onChange={(_, v) => setMonto(v)}
                  min={500} max={80000} step={500}
                  sx={{ color: PE_GREEN, '& .MuiSlider-thumb': { boxShadow: `0 0 0 8px ${PE_GREEN}30` } }}
                />
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="caption" color="rgba(255,255,255,0.5)">S/ 500</Typography>
                  <Typography variant="caption" color="rgba(255,255,255,0.5)">S/ 80,000</Typography>
                </Box>
              </Box>

              {/* Plazo */}
              <Box sx={{ mb: 4 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography color="rgba(255,255,255,0.8)" fontWeight={600}>Plazo en meses</Typography>
                  <Chip label={`${plazo} meses`} sx={{ bgcolor: PE_YELLOW, color: PE_DARK, fontWeight: 700 }} />
                </Box>
                <Slider
                  value={plazo}
                  onChange={(_, v) => setPlazo(v)}
                  min={6} max={84} step={6}
                  marks={[{ value: 6, label: '6m' }, { value: 36, label: '36m' }, { value: 84, label: '84m' }]}
                  sx={{
                    color: PE_YELLOW,
                    '& .MuiSlider-markLabel': { color: 'rgba(255,255,255,0.5)', fontSize: '0.7rem' },
                  }}
                />
              </Box>

              <Box sx={{ p: 2, bgcolor: 'rgba(255,255,255,0.05)', borderRadius: 2, mb: 3 }}>
                <Typography variant="caption" color="rgba(255,255,255,0.5)">TEA WOW!!</Typography>
                <Typography color="white" fontWeight={700}>4% anual</Typography>
              </Box>
            </Card>
          </Grid>

          {/* Resultado */}
          <Grid item xs={12} md={5}>
            <Card sx={{ bgcolor: 'white', borderRadius: 3, overflow: 'hidden', height: '100%' }}>
              <Box sx={{ bgcolor: PE_DKGREEN, p: 3, textAlign: 'center' }}>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)', mb: 0.5 }}>Tu cuota mensual estimada</Typography>
                <Typography variant="h2" fontWeight={900} color="white">
                  S/ {cuota.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                </Typography>
                <Chip label="(cuota fija)" size="small" sx={{ bgcolor: `${PE_YELLOW}30`, color: PE_YELLOW, mt: 1 }} />
              </Box>

              <CardContent sx={{ p: 3 }}>
                {[
                  { label: 'Monto solicitado', value: `S/ ${monto.toLocaleString('es-PE')}`, color: PE_DARK },
                  { label: 'Total a pagar', value: `S/ ${totalPagar.toLocaleString('es-PE', { minimumFractionDigits: 2 })}`, color: PE_DKGREEN },
                  { label: 'Total intereses', value: `S/ ${totalInteres.toLocaleString('es-PE', { minimumFractionDigits: 2 })}`, color: '#E64A19' },
                  { label: 'Plazo', value: `${plazo} meses`, color: PE_DARK },
                  { label: 'TEA', value: '28% anual', color: PE_DARK },
                ].map((item) => (
                  <Box key={item.label} sx={{ display: 'flex', justifyContent: 'space-between', py: 1.2, borderBottom: '1px solid #f0f0f0' }}>
                    <Typography variant="body2" color="text.secondary">{item.label}</Typography>
                    <Typography variant="body2" fontWeight={700} color={item.color}>{item.value}</Typography>
                  </Box>
                ))}

                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  onClick={() => navigate('/login')}
                  sx={{ mt: 3, bgcolor: PE_GREEN, fontWeight: 700, py: 1.5, '&:hover': { bgcolor: PE_DKGREEN } }}
                >
                  Solicitar este crédito
                </Button>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'center', mt: 1.5 }}>
                  * Simulación referencial. La tasa final depende del perfil crediticio.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

// ── Por qué elegirnos ──────────────────────────────────────────────────
const BeneficiosSection = () => (
  <Box sx={{ bgcolor: 'white', py: { xs: 8, md: 12 } }}>
    <Container maxWidth="xl">
      <Box sx={{ textAlign: 'center', mb: 7 }}>
        <Chip label="¿Por qué elegirnos?" sx={{ bgcolor: `${PE_GREEN}20`, color: PE_DKGREEN, fontWeight: 700, mb: 2 }} />
        <Typography variant="h3" fontWeight={800} color={PE_DARK}>
          La mejor opción para tu negocio
        </Typography>
      </Box>
      <Grid container spacing={4}>
        {[
          { icon: <SpeedIcon sx={{ fontSize: 32 }} />, title: 'Aprobación en 24 horas', desc: 'Proceso ágil y digital. Sube tus documentos desde el celular y recibe respuesta el mismo día.', color: PE_GREEN },
          { icon: <SecurityIcon sx={{ fontSize: 32 }} />, title: 'Sin garantías hipotecarias', desc: 'Para créditos microempresa no necesitas hipotecar tu casa. Tu negocio es tu garantía.', color: '#1976D2' },
          { icon: <PeopleIcon sx={{ fontSize: 32 }} />, title: 'Asesor personalizado', desc: '+500 asesores en todo el Perú listos para visitarte y acompañarte en el proceso.', color: '#7B1FA2' },
          { icon: <AccountBalanceIcon sx={{ fontSize: 32 }} />, title: 'Home Banking 24/7', desc: 'Gestiona tus cuentas, realiza transferencias y consulta movimientos desde cualquier dispositivo.', color: '#E64A19' },
          { icon: <TrendingUpIcon sx={{ fontSize: 32 }} />, title: 'Montos flexibles', desc: 'Desde S/ 500 hasta S/ 300,000 según tu capacidad de pago y necesidad de tu negocio.', color: '#F57F17' },
          { icon: <StarIcon sx={{ fontSize: 32 }} />, title: 'Años de experiencia', desc: 'Buscamos el bienestar social a través de mejoras de espacios públicos, servicios preventivos de salud y una sana convivencia familia.', color: '#00796B' },
        ].map((b) => (
          <Grid item xs={12} sm={6} md={4} key={b.title}>
            <Box
              sx={{
                p: 3.5,
                borderRadius: 3,
                border: '1px solid #f0f0f0',
                height: '100%',
                transition: 'all 0.2s',
                '&:hover': { borderColor: b.color, transform: 'translateY(-4px)', boxShadow: `0 8px 24px ${b.color}20` },
              }}
            >
              <Avatar sx={{ bgcolor: `${b.color}15`, color: b.color, width: 56, height: 56, mb: 2 }}>{b.icon}</Avatar>
              <Typography variant="h6" fontWeight={700} color={PE_DARK} gutterBottom>{b.title}</Typography>
              <Typography variant="body2" color="text.secondary" lineHeight={1.7}>{b.desc}</Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Container>
  </Box>
);

// ── Nosotros ───────────────────────────────────────────────────────────
const NosotrosSection = () => (
  <Box id="nosotros" sx={{ bgcolor: PE_GRAY, py: { xs: 8, md: 12 } }}>
    <Container maxWidth="xl">
      <Grid container spacing={6} alignItems="center">
        <Grid item xs={12} md={6}>
          <Chip label="Sobre nosotros" sx={{ bgcolor: `${PE_GREEN}20`, color: PE_DKGREEN, fontWeight: 700, mb: 2 }} />
          <Typography variant="h3" fontWeight={800} color={PE_DARK} gutterBottom>
            En Compartamos Banco trabajamos con propósito para transformar vidas.
          </Typography>
          <Typography variant="body1" color="text.secondary" lineHeight={1.8} sx={{ mb: 3 }}>
            Somos una empresa del grupo Gentera (Banco Compartamos Mexico, Aterna Seguros Mexico y Perú, Yastás Mexico y Concrédito Mexico, Creditienda y BIM ) donde tenemos el firme objetivo de impulsar la inclusión financiera en Latinoamérica.
          </Typography>
          <Typography variant="body1" color="text.secondary" lineHeight={1.8} sx={{ mb: 4 }}>
            En Perú contamos con más de 7000 colaboradores y más de 126 agencias a nivel nacional, nuestro enfoque en las personas y en la generación de Valor social, económico y humano nos ha permitido posicionarnos en el TOP 10 de Mejores Empresas para Trabajar en el Perú (GPTW).
          </Typography>
          <Grid container spacing={2}>
            {[
              { value: '2026', label: 'Año de fundación' },
              { value: '+40', label: 'Agencias' },
              { value: 'SBS', label: 'Supervisado por' },
              { value: 'AAA', label: 'Calificación' },
            ].map((s) => (
              <Grid item xs={6} key={s.label}>
                <Box sx={{ p: 2, bgcolor: 'white', borderRadius: 2, textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                  <Typography variant="h5" fontWeight={900} color={PE_GREEN}>{s.value}</Typography>
                  <Typography variant="caption" color="text.secondary">{s.label}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Grid>
        <Grid item xs={12} md={6}>
          {[
            { title: 'Nuestra Misión', desc: 'Impulsar los sueños de nuestros clientes atendiendo sus necesidades financieras con sentido humano. Durante más de 30 años hemos llevado oportunidades que promueven su desarrollo y el de sus comunidades.' },
            { title: 'Visión', desc: 'Ser la institución financiera líder en el segmento microempresa del Perú, reconocida por su innovación, eficiencia y compromiso social.' },
            { title: 'Valores', desc: 'Integridad, compromiso con el cliente, innovación constante, responsabilidad social y trabajo en equipo.' },
          ].map((item) => (
            <Accordion key={item.title} elevation={0} sx={{ bgcolor: 'white', mb: 1.5, borderRadius: '12px !important', border: '1px solid #e0e0e0', '&:before': { display: 'none' } }}>
              <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: PE_GREEN }} />}>
                <Typography fontWeight={700} color={PE_DARK}>{item.title}</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant="body2" color="text.secondary" lineHeight={1.8}>{item.desc}</Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Grid>
      </Grid>
    </Container>
  </Box>
);

// ── Agencias ───────────────────────────────────────────────────────────
const AgenciasSection = () => (
  <Box id="agencias" sx={{ bgcolor: 'white', py: { xs: 8, md: 12 } }}>
    <Container maxWidth="xl">
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Chip label="Red de Agencias" sx={{ bgcolor: `${PE_GREEN}20`, color: PE_DKGREEN, fontWeight: 700, mb: 2 }} />
        <Typography variant="h3" fontWeight={800} color={PE_DARK} gutterBottom>
          Presencia en todo el Perú
        </Typography>
        <Typography variant="body1" color="text.secondary">
          +60 agencias y puntos de atención a nivel nacional
        </Typography>
      </Box>
      <Grid container spacing={3}>
        {[
          { region: 'Lima Metropolitana', agencias: 22, ciudades: 'Lima, Callao, Cono Norte, Cono Sur' },
          { region: 'Norte del País', agencias: 15, ciudades: 'Trujillo, Chiclayo, Piura, Tumbes, Chimbote' },
          { region: 'Sur del País', agencias: 10, ciudades: 'Arequipa, Cusco, Puno, Tacna, Ica' },
          { region: 'Centro y Oriente', agencias: 13, ciudades: 'Ayacucho, Junín, Iquitos, Ucayali' },
        ].map((r) => (
          <Grid item xs={12} sm={6} md={3} key={r.region}>
            <Card
              sx={{
                p: 3, textAlign: 'center', borderRadius: 3, border: '2px solid transparent',
                transition: 'all 0.2s',
                '&:hover': { borderColor: PE_GREEN, transform: 'translateY(-4px)' },
              }}
            >
              <LocationOnIcon sx={{ color: PE_GREEN, fontSize: 40, mb: 1 }} />
              <Typography variant="h4" fontWeight={900} color={PE_GREEN}>{r.agencias}</Typography>
              <Typography variant="subtitle2" fontWeight={700} color={PE_DARK} gutterBottom>{r.region}</Typography>
              <Typography variant="caption" color="text.secondary">{r.ciudades}</Typography>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  </Box>
);

// ── FAQ ────────────────────────────────────────────────────────────────
const FaqSection = () => (
  <Box sx={{ bgcolor: PE_GRAY, py: { xs: 8, md: 10 } }}>
    <Container maxWidth="md">
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Chip label="Preguntas frecuentes" sx={{ bgcolor: `${PE_GREEN}20`, color: PE_DKGREEN, fontWeight: 700, mb: 2 }} />
        <Typography variant="h3" fontWeight={800} color={PE_DARK}>¿Tienes dudas?</Typography>
      </Box>
      {[
        { q: '¿Qué documentos necesito para solicitar un crédito?', a: 'DNI vigente, recibo de servicios, documentos de tu negocio (RUC opcional para microempresa) y los últimos 3 meses de movimientos de tu negocio.' },
        { q: '¿Cuánto tiempo tarda la aprobación?', a: 'Para créditos microempresa hasta S/ 10,000 la aprobación es en 24 horas. Para montos mayores, entre 2 a 5 días hábiles según la evaluación crediticia.' },
        { q: '¿Necesito garantía hipotecaria?', a: 'No para créditos microempresa hasta S/ 30,000. Para montos mayores podría requerirse garantía según la evaluación de riesgos.' },
        { q: '¿Puedo pagar anticipadamente?', a: 'Sí, puedes realizar pagos anticipados parciales o totales. Los intereses se calculan sobre el saldo pendiente, por lo que pagarás menos.' },
        { q: '¿Mi dinero está seguro?', a: 'Sí, nuestra plataforma digital te permite consultar saldos, realizar transferencias, pagar cuotas y descargar estados de cuenta las 24 horas.' },
        { q: '¿Estoy protegido si tengo algún problema?', a: 'Sí, estamos supervisados por la SBS (Superintendencia de Banca, Seguros y AFP) del Perú. Todos tus depósitos están protegidos por el Fondo de Seguro de Depósitos.' },
      ].map((faq) => (
        <Accordion key={faq.q} elevation={0} sx={{ bgcolor: 'white', mb: 1.5, borderRadius: '12px !important', border: '1px solid #e0e0e0', '&:before': { display: 'none' } }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: PE_GREEN }} />}>
            <Typography fontWeight={600} color={PE_DARK}>{faq.q}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2" color="text.secondary" lineHeight={1.8}>{faq.a}</Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </Container>
  </Box>
);

// ── Contacto ────────────────────────────────────────────────────────────
const ContactoSection = () => (
  <Box id="contacto" sx={{ bgcolor: 'white', py: { xs: 8, md: 12 } }}>
    <Container maxWidth="xl">
      <Grid container spacing={6} alignItems="center">
        <Grid item xs={12} md={5}>
          <Chip label="Contáctanos" sx={{ bgcolor: `${PE_GREEN}20`, color: PE_DKGREEN, fontWeight: 700, mb: 2 }} />
          <Typography variant="h3" fontWeight={800} color={PE_DARK} gutterBottom>
            Estamos aquí para ayudarte
          </Typography>
          <Typography variant="body1" color="text.secondary" lineHeight={1.8} sx={{ mb: 4 }}>
            Un asesor especializado te contactará en menos de 2 horas hábiles para orientarte
            sobre el mejor producto para tu negocio.
          </Typography>
          {[
            { icon: <PhoneIcon sx={{ color: PE_GREEN }} />, title: 'Central telefónica', value: '(01) 313-5000' },
            { icon: <WhatsAppIcon sx={{ color: '#25D366' }} />, title: 'WhatsApp', value: '+51 964 572 990' },
            { icon: <EmailIcon sx={{ color: PE_GREEN }} />, title: 'Correo electrónico', value: 'atencion@BCompartamos.com.pe' },
            { icon: <LocationOnIcon sx={{ color: PE_GREEN }} />, title: 'Sede principal', value: 'Av Paseo de la República 5895, piso 13 - Miraflores, Lima, Perú' },
          ].map((c) => (
            <Box key={c.title} sx={{ display: 'flex', gap: 2, mb: 2.5 }}>
              <Avatar sx={{ bgcolor: '#f5f5f5', width: 44, height: 44 }}>{c.icon}</Avatar>
              <Box>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>{c.title}</Typography>
                <Typography variant="body2" fontWeight={700} color={PE_DARK}>{c.value}</Typography>
              </Box>
            </Box>
          ))}
        </Grid>
        <Grid item xs={12} md={7}>
          <Card sx={{ borderRadius: 3, boxShadow: '0 8px 32px rgba(0,0,0,0.1)', p: 4 }}>
            <Typography variant="h5" fontWeight={700} color={PE_DARK} gutterBottom>
              Solicita que te llamemos
            </Typography>
            <Grid container spacing={2}>
              {[
                { label: 'Nombre completo', type: 'text', xs: 12, sm: 6 },
                { label: 'Teléfono', type: 'tel', xs: 12, sm: 6 },
                { label: 'Correo electrónico', type: 'email', xs: 12 },
                { label: '¿Cuánto necesitas? (S/)', type: 'number', xs: 12, sm: 6 },
                { label: 'Ciudad', type: 'text', xs: 12, sm: 6 },
              ].map((field) => (
                <Grid item xs={field.xs} sm={field.sm} key={field.label}>
                  <TextField fullWidth label={field.label} type={field.type} size="small" />
                </Grid>
              ))}
              <Grid item xs={12}>
                <TextField fullWidth label="Cuéntanos sobre tu negocio" multiline rows={3} size="small" />
              </Grid>
              <Grid item xs={12}>
                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  sx={{ bgcolor: PE_GREEN, fontWeight: 700, py: 1.8, '&:hover': { bgcolor: PE_DKGREEN } }}
                >
                  Enviar solicitud — Te llamamos gratis
                </Button>
              </Grid>
            </Grid>
          </Card>
        </Grid>
      </Grid>
    </Container>
  </Box>
);

// ── Footer ─────────────────────────────────────────────────────────────
const Footer = () => {
  const navigate = useNavigate();
  return (
    <Box sx={{ bgcolor: PE_DARK, color: 'white', pt: 8, pb: 4 }}>
      <Container maxWidth="xl">
        <Grid container spacing={4} sx={{ mb: 6 }}>
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <ProempresaLogo size={36} light />
              <Box>
                <Typography variant="subtitle1" fontWeight={800} sx={{ color: PE_GREEN, lineHeight: 1.2 }}>
                  Banco Compartamos Perú
                </Typography>
              </Box>
            </Box>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, maxWidth: 300 }}>
              Institución financiera supervisada por la SBS. Impulsando el crecimiento de los
              microempresarios del Perú desde años.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
              <Chip label="SBS Supervisado" size="small" sx={{ bgcolor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)', fontSize: '0.65rem' }} />
              <Chip label="FSD Protegido" size="small" sx={{ bgcolor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)', fontSize: '0.65rem' }} />
            </Box>
          </Grid>
          {[
            {
              title: 'Productos',
              links: ['Crédito Individual', 'Crédito Grupal', 'Crédito Crece y Mejora', 'Cuenta de Ahorros', 'Cuentas cliente'],
            },
            {
              title: 'Servicios',
              links: ['Home Banking', 'Pago de Cuotas', 'Transferencias', 'Estado de Cuenta', 'Seguros'],
            },
            {
              title: 'Empresa',
              links: ['Sobre nosotros', 'Agencias', 'Trabaja con nosotros', 'Responsabilidad Social', 'Noticias'],
            },
          ].map((col) => (
            <Grid item xs={6} md={2} key={col.title}>
              <Typography variant="subtitle2" fontWeight={700} color={PE_YELLOW} gutterBottom sx={{ mb: 2 }}>
                {col.title}
              </Typography>
              {col.links.map((link) => (
                <Typography
                  key={link}
                  variant="body2"
                  sx={{ color: 'rgba(255,255,255,0.6)', mb: 1, cursor: 'pointer', '&:hover': { color: PE_GREEN }, transition: 'color 0.2s' }}
                >
                  {link}
                </Typography>
              ))}
            </Grid>
          ))}
        </Grid>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mb: 3 }} />

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.4)' }}>
            © 2026 Banco Compartamos Perú S.A. — Supervisada por la SBS. Todos los derechos reservados.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="outlined"
              size="small"
              onClick={() => navigate('/login')}
              sx={{ borderColor: 'rgba(255,255,255,0.3)', color: 'rgba(255,255,255,0.7)', '&:hover': { borderColor: PE_GREEN, color: PE_GREEN } }}
            >
              Iniciar Sesión
            </Button>
            <Button
              variant="contained"
              size="small"
              onClick={() => navigate('/register')}
              sx={{ bgcolor: PE_GREEN, '&:hover': { bgcolor: PE_DKGREEN } }}
            >
              Registrarse
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

// ── WhatsApp Float Button ──────────────────────────────────────────────
const WhatsAppButton = () => (
  <Box
    component="a"
    href="https://wa.me/51999123456"
    target="_blank"
    rel="noopener noreferrer"
    sx={{
      position: 'fixed',
      bottom: 24,
      right: 24,
      width: 56,
      height: 56,
      bgcolor: '#25D366',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 4px 20px rgba(37,211,102,0.5)',
      zIndex: 9999,
      transition: 'transform 0.2s',
      '&:hover': { transform: 'scale(1.1)' },
    }}
  >
    <WhatsAppIcon sx={{ color: 'white', fontSize: 28 }} />
  </Box>
);

// ── MAIN LANDING PAGE ─────────────────────────────────────────────────
const LandingPage = () => (
  <Box sx={{ fontFamily: '"Inter", sans-serif' }}>
    <Navbar />
    <HeroSection />
    <ProductosSection />
    <SimuladorSection />
    <BeneficiosSection />
    <NosotrosSection />
    <AgenciasSection />
    <FaqSection />
    <ContactoSection />
    <Footer />
    <WhatsAppButton />
  </Box>
);

export default LandingPage;
