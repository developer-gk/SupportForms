import { AppBar, Toolbar,Box } from '@mui/material';
import vecvlogo from "@/assets/veclogo.jpg"
import CurrentDateTime from "@/components/CurrentDateTime";

const Header = () => {
  return (
    <AppBar position="fixed" sx={{ ml: 0, width: `calc(100%)`, maxHeight: 50 }}>
      <Toolbar sx={{paddingBottom: 2 }}>
        <Box
          component="img"
          src={vecvlogo}
          alt="VECV Logo"
          className="header-logo"
          sx={{ height:50, flexGrow: 0, textAlign: 'left', ml:-4, alignSelf: "flex-start"}}
        />
        <Box component="div" sx={{ flexGrow: 1, textAlign: 'center',fontSize:20, ml:-4}}>
          VEPT PRODUCTION REPORT
        </Box>
        <Box component="div" sx={{ flexGrow: 0, textAlign: 'right', fontSize: 12, }}>
          <Box component="div" sx={{ flexGrow: 0, textAlign: 'right', fontSize: 12}}>
            USER : {localStorage.getItem("User")?.toUpperCase()}
          </Box>
          <Box component="div" sx={{ flexGrow: 0, textAlign: 'right', fontSize: 12}}>
            <CurrentDateTime 
                format={{ year: "numeric", month: "2-digit", day: "2-digit", 
                  hour: "2-digit", minute: "2-digit", second: "2-digit" }} 
            />
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
