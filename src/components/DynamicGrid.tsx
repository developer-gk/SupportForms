import React from "react";
import "../theme/DynamicGrid.css";
import ExportButton from "@/components/ExportButton";
export interface DynamicGridProps {
  data?: (string | number | null)[][];
  headers?: (string | number | null)[];
  gap?: string;
  cellStyle?: React.CSSProperties;
  headerStyle?: React.CSSProperties;
  maxHeight?: string | number;
  maxWidth?: string | number;
  rowSelectColor?: string;
  cellSelectColor?: string;
  reportName?: string;
  sheetName?: string;
}


const DynamicGrid: React.FC<DynamicGridProps> = ({
  data = [],
  headers = [],
  gap = "1px",
  cellStyle = {},
  headerStyle = {},
  maxHeight = "calc(100vh - 270px)",
  maxWidth = "calc(100vw)",
  rowSelectColor = "#ffeaa7",
  cellSelectColor = "#fab1a0",
  reportName = "grid-data",
  sheetName = "Sheet1",

}) => {

  const formattedFileName = `${reportName.replace(/[^a-zA-Z0-9]/g, "_")}.xlsx`;

  const [selectedRow, setSelectedRow] = React.useState<number | null>(null);
  const [selectedCell, setSelectedCell] = React.useState<{ row: number; col: number } | null>(null);

  const finalData =
    data.length > 0
      ? data
      : Array.from({ length: 20 }, () => Array(headers.length).fill(""));

  const cols = headers.length || finalData[0]?.length || 1;

  const getCellBG = (r: number, c: number) => {
    if (selectedCell?.row === r && selectedCell?.col === c) return cellSelectColor;
    if (selectedRow === r) return rowSelectColor;
    return undefined;
  };
  

  return (
    <div>
    {/* Sticky Export Button */}
        <div
          style={{
            // marginTop:-15,
            position: "sticky",
            top: 0,
            zIndex: 20,
            padding: "0px 0px",
            borderBottom: "1px solid #ccc",
            display: "flex",
            justifyContent: "flex-start",
          }}
        >
          <ExportButton
            data={finalData}
            headers={headers}
            fileName={formattedFileName}
            sheetName={sheetName}
          />
        </div>
        <div
          className="dynamic-grid-wrapper"
          style={{
            maxHeight,
            maxWidth,
            overflowY: "auto",
            border: "3px solid #8e8181ff",
            borderStyle: "solid",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-start",
            borderRadius: 2,
            width: "100%",
            position: "sticky",
            height: maxHeight,
          }}
        >
        {/* Grid */}
        <div
          className="dynamic-grid"
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${cols}, minmax(140px, max-content))`,
            gap,
          }}
        >
          {/* Sticky HEADERS */}
          {headers.map((h, i) => (
            <div
              key={`h-${i}`}
              className="dynamic-grid-header"
              style={{
                ...headerStyle,
                position: "sticky",
                top: 0,
                zIndex: 10,
                background: "linear-gradient(105deg, #6b86bbff, #a2c2efff)",
                borderBottom: "1px solid #ccc",
              }}
            >
              {h}
            </div>
          ))}

          {/* CELLS */}
          {finalData.map((row, r) =>
            row.map((cell, c) => (
              <div
                key={`${r}-${c}`}
                className="dynamic-grid-cell"
                style={{
                  ...cellStyle,
                  background: getCellBG(r, c),
                }}
                onClick={() => {
                  setSelectedRow(r);
                  setSelectedCell({ row: r, col: c });
                }}
              >
                {cell}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default DynamicGrid;
