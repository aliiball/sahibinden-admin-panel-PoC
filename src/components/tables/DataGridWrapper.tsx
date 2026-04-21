import { Paper } from '@mui/material';
import { DataGrid, type DataGridProps, type GridColDef } from '@mui/x-data-grid';
import { useTranslation } from 'react-i18next';

interface Props<R extends { id: string }> extends Omit<DataGridProps<R>, 'localeText'> {
  columns: GridColDef<R>[];
}

export const DataGridWrapper = <R extends { id: string }>(props: Props<R>) => {
  const { t } = useTranslation('common');
  return (
    <Paper variant="outlined" sx={{ height: 'calc(100vh - 260px)', minHeight: 480, width: '100%' }}>
      <DataGrid<R>
        density="standard"
        disableRowSelectionOnClick
        pageSizeOptions={[25, 50, 100]}
        paginationMode="server"
        sortingMode="server"
        {...props}
        localeText={{
          noRowsLabel: t('labels.empty'),
          footerRowSelected: (n) => `${n} ${t('labels.total')}`,
          columnMenuSortAsc: 'A→Z',
          columnMenuSortDesc: 'Z→A',
          columnMenuUnsort: t('actions.clear'),
          columnMenuFilter: t('actions.filter'),
          columnMenuHideColumn: t('actions.close'),
          columnMenuShowColumns: t('actions.more'),
          columnMenuManageColumns: t('actions.more'),
          footerTotalRows: t('labels.total'),
          MuiTablePagination: {
            labelRowsPerPage: t('pagination.rowsPerPage'),
          },
        }}
        sx={{
          border: 0,
          '& .MuiDataGrid-row': { cursor: 'pointer' },
          ...props.sx,
        }}
      />
    </Paper>
  );
};
