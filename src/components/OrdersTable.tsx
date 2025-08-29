import { Box, IconButton, Switch } from "@mui/material";
import { updateRecord } from "../actions/updateRecord";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import StyledButton from "../styled/StyledButton";
import {
  CloudDownload,
  Delete,
  Download,
  Edit,
  PhotoAlbum,
  PriceChange,
  Remove,
  Visibility,
} from "@mui/icons-material";

const OrdersTable = ({
  results,
  AsyncResource,
  isAdmin,
}: {
  results: any;
  AsyncResource: string;
  isAdmin: boolean;
}) => {
  const ActionButtons = (rowData: any) => (
    <>
      <StyledButton
        size="small"
        color="error"
        variant="outlined"
        startIcon={<Remove />}
        onClick={(event) => {}}
      >
        Quitar de la categoría
      </StyledButton>
    </>
  );
  const columns: GridColDef[] = [
    {
      field: "name",
      headerName: "Nombre",
      flex: 1,
      editable: false,
      hide: !isAdmin,
    },
    {
      field: "rollName",
      headerName: "Rollo",
      flex: 1,
      editable: false,
    },
    {
      field: "isVisible",
      headerName: "Negativos",
      renderCell: (cellValues: any) => {
        const currentRecords = [...results];

        const index = currentRecords.findIndex((item) =>
          item._id ? item._id === cellValues.id : item.id === cellValues.id
        );
        const handleChange = async () => {
          await updateRecord(
            AsyncResource,
            {
              isVisible:
                cellValues.value === "undefined" ? true : !cellValues.value,
            },
            cellValues.id
          );

          currentRecords[index].isVisible = !cellValues.value;

          //setResults(currentRecords);
        };

        return (
          <Box
            sx={{
              width: "100%",
              justifyContent: "space-around",
              display: "flex",
            }}
          >
            <Switch
              checked={results[index]?.isVisible}
              disabled={cellValues.value === "undefined"}
              onChange={handleChange}
            />
          </Box>
        );
      },
    },
    {
      field: "uid",
      headerName: "Acciones",
      width: 250,
      headerAlign: "center",
      hide: false,
      renderCell: (cellValues: any) => {
        return (
          <Box
            sx={{
              width: "100%",
              justifyContent: "space-around",
              display: "flex",
            }}
          >
            <>
              <StyledButton
                size="small"
                color="primary"
                variant="outlined"
                startIcon={<CloudDownload />}
                onClick={(event) => {
                  event.stopPropagation();
                }}
              >
                Descargar
              </StyledButton>
              <StyledButton
                size="small"
                color="secondary"
                variant="outlined"
                startIcon={<Visibility />}
                onClick={(event) => {
                  event.stopPropagation();
                }}
              >
                Ver
              </StyledButton>
            </>
          </Box>
        );
      },
    },
  ];

  return (
    <DataGrid
      sx={{ height: 600, width: "100%" }}
      loading={false}
      rows={results}
      columns={columns}
      getRowId={(row: any) => (row?._id ? row._id : row.id)}
    />
  );
};

export default OrdersTable;
