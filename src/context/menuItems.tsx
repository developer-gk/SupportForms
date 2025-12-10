import {
  Home,
} from "@mui/icons-material";



export const menu = [
  {
    label: "Home",
    icon: <Home />,
    path: "/Home",
  },
    {
    label: "BASIC SUPPORT",
    children: [
      { label: "PALLET & ENGINE INFO", path: "/PALLET_ENGINE_INFO" },
      { label: "PENTA ACTIVITIES", path: "/PageNotFound" },
      { label: "ALL KITTING ZONE", path: "/PageNotFound" },
      { label: "GENERAL OK", path: "/PageNotFound" },
      { label: "ORDER STATE CHANGE", path: "/PageNotFound" },
      { label: "TAKEIN-TAKEOUT", path: "/PageNotFound" },
      { label: "KIT DISENGAGE", path: "/PageNotFound" },
    ],
  },
    {
    label: "SUPPORT 2.0",
    children: [
      { label: "ORDER END TIME", path: "/PageNotFound" },
      { label: "ASSEMBLY ORDER RESTART", path: "/PageNotFound" },
      { label: "MANUAL BOOK", path: "/PageNotFound" },
      { label: "VDA_CDA FOR S0050", path: "/PageNotFound" },
      { label: "KIT TRIGGER", path: "/PageNotFound" },
    ],
  },
    {
    label: "HOST CLIENT MAP",
    children: [
      { label: "CHANGE THE CLIENT MAPPING", path: "/PageNotFound" },
    ],
  },
    {
    label: "ORDER CHANGE SOP",
    children: [
      { label: "CHANGE SOP DATE", path: "/PageNotFound" },
    ],
  },
      {
    label: "BARCODE PRINT",
    children: [
      { label: "BARCODE REPRINT", path: "/PageNotFound" },
      { label: "ELB BARCODE GENERATE", path: "/PageNotFound" },
      { label: "ELB BARCODE REPRINT", path: "/PageNotFound" },
      { label: "PRINT COLI ID", path: "/PageNotFound" },
      { label: "ODS GREEN CARD", path: "/PageNotFound" },
    ],
  },
      {
    label: "GENEOLOGY CONSUME",
    children: [
      { label: "GASS MANUAL CONSUME", path: "/PageNotFound" },
      { label: "VDA_CDA MANUAL CONSUME", path: "/PageNotFound" },
    ],
  },
  {
    label: "OIL FILLING",
    children: [
      { label: "CHANGE OIL FILLING STATUS", path: "/PageNotFound" },
    ],
  },
  {
    label: "USER ASSIGN",
    children: [
      { label: "USER MODIFICATION", path: "/PageNotFound" },
    ],
  },
];