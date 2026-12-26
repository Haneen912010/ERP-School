import * as XLSX from "xlsx";

export function exportToExcel(filename: string, data: Record<string, string | number>[]) {
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Financial Report");
  XLSX.writeFile(workbook, `${filename}.xlsx`);
}

export function exportToPDF() {
  window.print();
}
