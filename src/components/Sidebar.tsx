// import { useState } from "react";
// import {Box,List,ListItemButton,ListItemText,Collapse,ListItemIcon} from "@mui/material";
// import { ExpandLess, ExpandMore } from "@mui/icons-material";
// import { useNavigate } from "react-router-dom";
// import type { MenuItem } from "./SidebarMenu";

// interface SidebarProps {
//   menu: MenuItem[];
//   width?: number;
// }

// const Sidebar = ({ menu, width = 300 }: SidebarProps) => {
//   const navigate = useNavigate();

//   const [open, setOpen] = useState<{ [key: string]: boolean }>({});

//     const handleItemClick = (item: MenuItem) => {
//     if (item.children) {
//       setOpen((prev) => ({
//         [item.label]: !prev[item.label],
//       }));
//     } else if (item.path) {
//       navigate(item.path);
//       setOpen({});
//     }
//   };

//   const renderMenu = (items: MenuItem[], level = 0) =>
//     items.map((item) => (
//       <Box key={item.label}>
//         {/* Main Item */}
//         <ListItemButton
//           onClick={() => handleItemClick(item)}
//           sx={{ pl: 2 + level * 2 }}
//         >
//           {item.icon && <ListItemIcon>{item.icon}</ListItemIcon>}
//           <ListItemText primary={item.label} />
//           {item.children &&
//             (open[item.label] ? <ExpandLess /> : <ExpandMore />)}
//         </ListItemButton>

//         {/* Dropdown */}
//         {item.children && (
//           <Collapse in={open[item.label]} timeout="auto" unmountOnExit>
//             <List component="div" disablePadding>
//               {renderMenu(item.children, level + 1)}
//             </List>
//           </Collapse>
//         )}
//       </Box>
//     ));

//   return (
//     <Box
//       sx={{
//         width,
//         maxHeight: "calc(100vh - 90px)",
//         overflowY: "auto",
//         paddingY: 1,
//         background: "linear-gradient(145deg, #adc1dfff, #e3e7ef)",
//         borderRight: "1px solid #d0d7e2",
//         boxShadow: "2px 0px 8px rgba(0,0,0,0.06)",
//       }}
//     >
//       <List disablePadding>{renderMenu(menu)}</List>
//     </Box>
//   );
// };

// export default Sidebar;


import { useState } from "react";
import { Box, List, ListItemButton, ListItemText, Collapse, ListItemIcon } from "@mui/material";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import type { MenuItem } from "./SidebarMenu";

interface SidebarProps {
  menu: MenuItem[];
  width?: number;
}

const Sidebar = ({ menu, width = 300 }: SidebarProps) => {
  const navigate = useNavigate();
  const [openMenus, setOpenMenus] = useState<{ [key: string]: boolean }>({});
  const [sidebarOpen, setSidebarOpen] = useState(false); // <-- sidebar open state

  const handleItemClick = (item: MenuItem) => {
    if (item.children) {
      setOpenMenus((prev) => ({
        ...prev,
        [item.label]: !prev[item.label],
      }));
    } else if (item.path) {
      navigate(item.path);
      setOpenMenus({});
    }
  };

  const renderMenu = (items: MenuItem[], level = 0) =>
    items.map((item) => (
      <Box key={item.label}>
        <ListItemButton
          onClick={() => handleItemClick(item)}
          sx={{ pl: 2 + level * 2 }}
        >
          {item.icon && <ListItemIcon>{item.icon}</ListItemIcon>}
          <ListItemText primary={item.label} />
          {item.children && (openMenus[item.label] ? <ExpandLess /> : <ExpandMore />)}
        </ListItemButton>

        {item.children && (
          <Collapse in={openMenus[item.label]} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {renderMenu(item.children, level + 1)}
            </List>
          </Collapse>
        )}
      </Box>
    ));

  return (
    <>
      {/* Hover area to trigger sidebar */}
      <Box
        onMouseEnter={() => setSidebarOpen(true)}
        sx={{
          position: "fixed",
          left: 0,
          top: 0,
          width: 10,
          height: "100vh",
          zIndex: 2000,
        }}
      />

      {/* Sidebar itself */}
      <Box
        onMouseLeave={() => setSidebarOpen(false)}
        sx={{
          position: "fixed",
          left: 0,
          top: 51,
          bottom: 40,
          width: sidebarOpen ? width : 5,
          maxHeight: "100vh",
          Height: "100vh",
          overflowY: "auto",
          transition: "width 0.3s",
          background: "linear-gradient(145deg, #adc1dfff, #e3e7ef)",
          borderRight: "1px solid #d0d7e2",
          boxShadow: "2px 0px 8px rgba(0,0,0,0.06)",
          zIndex: 1999,
        }}
      >
        {sidebarOpen && <List disablePadding>{renderMenu(menu)}</List>}
      </Box>
    </>
  );
};

export default Sidebar;
