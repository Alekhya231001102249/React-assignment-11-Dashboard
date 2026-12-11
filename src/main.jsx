import React from 'react';
import { createRoot } from 'react-dom/client';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import App from './App.jsx';
import './styles.css';
const theme = createTheme({palette:{primary:{main:'#6557db'},background:{default:'#f4f6fa',paper:'#ffffff'},text:{primary:'#20253b',secondary:'#69748a'}}, typography:{fontFamily:'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',button:{textTransform:'none',fontWeight:650}},shape:{borderRadius:12},components:{MuiButton:{defaultProps:{disableElevation:true}},MuiPaper:{styleOverrides:{root:{backgroundImage:'none'}}}}});
createRoot(document.getElementById('root')).render(<React.StrictMode><ThemeProvider theme={theme}><CssBaseline/><App/></ThemeProvider></React.StrictMode>);
