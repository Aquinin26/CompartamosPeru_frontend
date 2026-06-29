import React from 'react';
import { Box } from '@mui/material';

const ProempresaLogo = ({ size = 40, light = false }) => {
  return (
    <Box
      component="img"
      src="/img/logo.png"
      alt="Banco Compartamos"
      sx={{
        width: size,
        height: 'auto',
        objectFit: 'contain',
        filter: light ? 'brightness(0) invert(1)' : 'none',
      }}
    />
  );
};

export default ProempresaLogo;
