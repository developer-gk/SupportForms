import { Box, AppBar, Toolbar, Typography } from '@mui/material';

const Footer = () => (
  <Box sx={{ width: '100%' }}>
    <AppBar 
      position="fixed" 
      sx={{ 
        top: 'auto',
        bottom: 0, 
        height: 40,
        backgroundColor: '#1976d2',
        textAlign: 'center',
      }}
    >
      <Toolbar>
        <Typography fontSize={10} component="div" sx={{flexGrow: '1', textAlign: 'center', paddingBottom:2  }}>
          © 2025 Developed by MES Team
        </Typography>
      </Toolbar>
    </AppBar>
  </Box>
);

export default Footer;

