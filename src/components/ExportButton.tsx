// import React from "react";
// import type { ExportExcelOptions } from "@/utils/exportToExcel";
// import { exportToExcel } from "@/utils/exportToExcel";
// import { IconButton, Tooltip } from "@mui/material";
// import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined"; // Excel-like download icon
// interface ExportButtonProps extends ExportExcelOptions {
//   label?: string;
// }

// const ExportButton: React.FC<ExportButtonProps> = ({
//   label = "Export Excel",
//   ...options
// }) => {
//   const handleClick = () => exportToExcel(options);

//   return (
//     <Tooltip title={label}>
//       <IconButton
//         onClick={handleClick}
//         size="small"
//         sx={{
//           color: "#1b5e20",
//           background: "#e8f5e9",
//           border: "1px solid #c8e6c9",
//           "&:hover": {
//             background: "#c8e6c9",
//           },
//         }}
//       >
//         <FileDownloadOutlinedIcon fontSize="small" />
//       </IconButton>
//     </Tooltip>
//   );
// };

// export default ExportButton;


import React from "react";
import type { ExportExcelOptions } from "@/utils/exportToExcel";
import { exportToExcel } from "@/utils/exportToExcel";
import { IconButton, Tooltip, Box } from "@mui/material";
import vecvlogo from "@/assets/Excel256.png";

interface ExportButtonProps extends ExportExcelOptions {
  label?: string;
}

const ExportButton: React.FC<ExportButtonProps> = ({
  label = "Export Excel",
  ...options
}) => {
  const handleClick = () => exportToExcel(options);

  return (
    <Tooltip title={label}>
      <IconButton
        onClick={handleClick}
        size="small"
        sx={{
          padding: 0,
          borderRadius: 1,
          background: "#e8f5e9",
          border: "1px solid #c8e6c9",
          "&:hover": {
            background: "#c8e6c9",
          },
        }}
      >
        {/* Replace icon with image */}
        <Box
          component="img"
          src={vecvlogo}
          alt="Export"
          sx={{
            width: 24,     // adjust as needed
            height: 24,    // adjust as needed
            borderRadius: 0.5,
            objectFit: "contain",
          }}
        />
      </IconButton>
    </Tooltip>
  );
};

export default ExportButton;
