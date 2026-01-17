import { useState } from 'react';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import * as XLSX from 'xlsx';
import { Box, TextField, Button } from '@mui/material';

type DataTableProps = {
  title: string;
  description?: string;
};

export default function DataTable({ title, description }: DataTableProps) {
  const [rows, setRows] = useState<any[]>([]);
  const [columns, setColumns] = useState<GridColDef[]>([]);
  const [searchText, setSearchText] = useState('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel',
    ];

    if (!allowedTypes.includes(file.type)) {
      alert('Please upload a valid Excel file (.xls or .xlsx)');
      return;
    }

    const reader = new FileReader();
    reader.onload = (evt) => {
      const data = evt.target?.result;
      const workbook = XLSX.read(data, { type: 'array' });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonData: any[] = XLSX.utils.sheet_to_json(worksheet, {
        defval: '',
      });

      if (jsonData.length > 0) {
        const cols: GridColDef[] = Object.keys(jsonData[0]).map((key) => ({
          field: key,
          headerName: key,
          flex: 1,
          sortable: true,
        }));
        setColumns(cols);

        const rowsWithId = jsonData.map((row, index) => ({
          id: index + 1,
          ...row,
        }));
        setRows(rowsWithId);
      }
    };
    reader.readAsArrayBuffer(file);
  };

  const filteredRows = rows.filter((row) =>
    Object.values(row)
      .join(' ')
      .toLowerCase()
      .includes(searchText.toLowerCase())
  );

  return (
    <Box sx={{ width: '100%', padding: 3 }}>
      <h1 style={{ color: '#0d6efd', marginBottom: '0.5rem' }}>{title}</h1>
      {description && (
        <p style={{ marginBottom: '1.5rem', color: '#555' }}>{description}</p>
      )}

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: 2,
          flexWrap: 'wrap',
          gap: 2,
        }}
      >
        <TextField
          label="Search"
          variant="outlined"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <Button variant="contained" component="label">
          Upload Excel
          <input
            type="file"
            hidden
            accept=".xlsx,.xls"
            onChange={handleFileUpload}
          />
        </Button>
      </Box>

      <DataGrid
        rows={filteredRows}
        columns={columns}
        pageSizeOptions={[5, 10, 20, 50]}
        initialState={{
          pagination: { paginationModel: { pageSize: 10, page: 0 } },
        }}
        autoHeight
        disableRowSelectionOnClick
      />
    </Box>
  );
}
