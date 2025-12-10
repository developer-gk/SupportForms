// import type { ReactNode } from "react";
// import { useState, useEffect } from "react";
// import { CssBaseline, Box, IconButton, AppBar } from "@mui/material";
// import { ThemeProvider } from "@mui/material/styles";
// import MenuIcon from "@mui/icons-material/Menu";
// import MenuOpenOutlinedIcon from '@mui/icons-material/MenuOpenOutlined';
// import Header from "@/components/Header";
// import Footer from "@/components/Footer";
// import Sidebar from "@/components/Sidebar";
// import { lightTheme } from "@/theme/theme";
// import { menu } from "@/context/menuItems";

// type DashboardLayoutProps = {
//   children: ReactNode;
// };

// const HEADER_HEIGHT = 50;
// const FOOTER_HEIGHT = 40;

// const DashboardLayout = ({ children }: DashboardLayoutProps) => {
//   const [sidebarVisible, setSidebarVisible] = useState(true);

//     useEffect(() => {
//     localStorage.setItem("isVisible", sidebarVisible.toString());
//     // alert(sidebarVisible.toString())
//   }, [sidebarVisible]);

//   return (
//     <ThemeProvider theme={lightTheme}>
//       <CssBaseline />
//       <AppBar position="fixed" sx={{ ml: 0, width: `calc(100%)`, height: 50 , font:'menu', color:'#000000ff'}}>
//           <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
//             <Box sx={{height: HEADER_HEIGHT,}}>
//               <Header />
//             </Box>

//             <Box sx={{ display: 'flex', flexGrow: 1, width: `calc(100vw)` }}>
//                  {/* Toggle Sidebar Button */}
//                 <IconButton
//                   onClick={() => setSidebarVisible(prev => !prev)}
//                   sx={{
//                     position: "fixed",
//                     left: sidebarVisible ? 300 - 115 : 0,
//                     top: 60,
//                     zIndex: 1500,
//                     width: 10,
//                     height: 10,
//                     color: "#171515ff",
//                     transition: "left 0.3s ease",
//                   }}
//                 >
//                   {sidebarVisible ? <MenuOpenOutlinedIcon  /> : <MenuIcon />}
//                 </IconButton>

//                 {sidebarVisible && (
//                   <Sidebar menu={menu} width={300} />
//                 )}
//                 {/* {sidebarVisible === false && (
//                   <Sidebar menu={menu} width={10} />
//                 )} */}
//               {/* Main Area */}
//                 {children}
//             </Box>
//             {/* Footer */}
//             <Box sx={{ height: FOOTER_HEIGHT}}>
//               <Footer />
//             </Box>
//           </Box>
//       </AppBar>
//     </ThemeProvider>
//   );
// };

// export default DashboardLayout;


import type { ReactNode } from "react";
import { CssBaseline, Box, AppBar } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Sidebar from "@/components/Sidebar";
import { lightTheme } from "@/theme/theme";
import { menu } from "@/context/menuItems";

type DashboardLayoutProps = {
  children: ReactNode;
};

const HEADER_HEIGHT = 50;
const FOOTER_HEIGHT = 40;

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    <ThemeProvider theme={lightTheme}>
      <CssBaseline />
      <AppBar position="fixed" sx={{ ml: 0, width: `calc(100%)`, height: 50 , font:'menu', color:'#000000ff'}}>
          <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Box sx={{height: HEADER_HEIGHT,}}>
              <Header />
            </Box>

            <Box sx={{ display: 'flex', flexGrow: 1, width: `calc(100vw)` }}>
              <Sidebar menu={menu} width={250} />
                {children}
            </Box>
            
            {/* Footer */}
            <Box sx={{ height: FOOTER_HEIGHT}}>
              <Footer />
            </Box>
          </Box>
      </AppBar>
    </ThemeProvider>
  );
};

export default DashboardLayout;

