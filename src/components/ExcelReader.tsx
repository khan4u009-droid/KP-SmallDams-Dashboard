import { useEffect } from "react";
import * as XLSX from "xlsx";

function ExcelReader() {
  useEffect(() => {
    async function loadExcel() {
      const response = await fetch("/data/Small Dams KP Inventory.xlsx");

      const arrayBuffer = await response.arrayBuffer();

      const workbook = XLSX.read(arrayBuffer);

      const sheet = workbook.Sheets[workbook.SheetNames[0]];

      const data = XLSX.utils.sheet_to_json(sheet);

      console.log(data);
    }

    loadExcel();
  }, []);

  return <h2>Reading Excel File...</h2>;
}

export default ExcelReader;