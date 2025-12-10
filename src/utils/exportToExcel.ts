import * as XLSX from "xlsx";

export interface ExportExcelOptions {
  data: (string | number | null)[][];
  headers?: (string | number | null)[];
  fileName?: string;
  sheetName?: string;
  headerStyles?: boolean;
}

export const exportToExcel = ({
  data,
  headers = [],
  fileName = "data.xlsx",
  sheetName = "Sheet1",
  headerStyles = true,
}: ExportExcelOptions) => {
  const worksheetData = headers.length > 0 ? [headers, ...data] : data;
  const ws = XLSX.utils.aoa_to_sheet(worksheetData);

  if (headerStyles && headers.length > 0) {
    headers.forEach((_, colIdx) => {
      const cellRef = XLSX.utils.encode_cell({ r: 0, c: colIdx });
      if (!ws[cellRef]) return;
      ws[cellRef].s = {
        font: { bold: true },
        fill: { fgColor: { rgb: "FFFFAA00" } },
      };
    });
  }

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, sheetName);
  XLSX.writeFile(wb, fileName);
};
