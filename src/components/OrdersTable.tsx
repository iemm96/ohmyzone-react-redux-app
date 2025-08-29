import { Box, IconButton, Switch, Chip, Checkbox, Select } from "@mui/material";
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
      field: "courier",
      headerName: "Paquetería",
      flex: 1,
      editable: false,
    },
    {
      field: "isPaid",
      headerName: "Pagado",
      flex: 1,
      editable: false,
      renderCell: (cellValues: any) => {
        const currentRecords = [...results];
        const index = currentRecords.findIndex((item) =>
          item._id ? item._id === cellValues.id : item.id === cellValues.id
        );
        return (
          <Box
            sx={{
              width: "100%",
              justifyContent: "space-around",
              display: "flex",
            }}
          >
            <Checkbox
              checked={results[index]?.isPaid}
              disabled={cellValues.value === "undefined"}
              //onChange={handleChange}
              color="primary"
            />
          </Box>
        );
      },
    },
    {
      field: "status",
      headerName: "Status",
      flex: 1,
      editable: false,
      renderCell: (cellValues: any) => {
        return (
          <Box>
            {isAdmin ? (
              <Select
                value={cellValues.value || "Sin status"}
                //onChange={handleChange}
                displayEmpty
                inputProps={{ "aria-label": "Without label" }}
                size="small"
              >
                <option value="Sin status">Sin status</option>
                <option value="Ingresado">Ingresado</option>
                <option value="Procesando">Procesando</option>
                <option value="Listo para entrega">Listo para entrega</option>
                <option value="Entregado">Entregado</option>
                <option value="Cancelado">Cancelado</option>
              </Select>
            ) : (
              <Chip
                label={cellValues.value || "Sin status"}
                color={
                  cellValues.value === "Ingresado"
                    ? "error"
                    : cellValues.value === "Procesando"
                    ? "warning"
                    : cellValues.value === "Listo para entrega"
                    ? "success"
                    : cellValues.value === "Entregado"
                    ? "info"
                    : cellValues.value === "Cancelado"
                    ? "error"
                    : "default"
                }
                size="small"
                variant="outlined"
              />
            )}
          </Box>
        );
      },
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
            <Checkbox
              checked={true || results[index]?.isVisible}
              disabled={cellValues.value === "undefined"}
              onChange={handleChange}
              color="primary"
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
                color="primary"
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
