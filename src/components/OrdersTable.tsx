import { Box, Switch } from "@mui/material";
import { updateRecord } from "../actions/updateRecord";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import StyledButton from "../styled/StyledButton";
import {
  Delete,
  Edit,
  PhotoAlbum,
  PriceChange,
  Remove,
} from "@mui/icons-material";

const OrdersTable = ({
  results,
  AsyncResource,
}: {
  results: any;
  AsyncResource: string;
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
      editable: true,
    },
    {
      field: "isVisible",
      headerName: "Visible",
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
      width: 600,
      headerAlign: "center",
      renderCell: (cellValues: any) => {
        return (
          <Box
            sx={{
              width: "100%",
              justifyContent: "space-around",
              display: "flex",
            }}
          >
            {ActionButtons ? (
              ActionButtons(cellValues)
            ) : (
              <>
                <StyledButton
                  size="small"
                  color="primary"
                  variant="outlined"
                  startIcon={<PriceChange />}
                  onClick={(event) => {
                    event.stopPropagation();
                  }}
                >
                  Zonas/Etapas
                </StyledButton>
                <StyledButton
                  size="small"
                  color="primary"
                  variant="outlined"
                  startIcon={<PriceChange />}
                  onClick={(event) => {
                    event.stopPropagation();
                  }}
                >
                  Financiamiento
                </StyledButton>
                <StyledButton
                  size="small"
                  color="primary"
                  variant="outlined"
                  startIcon={<PhotoAlbum />}
                  onClick={(event) => {
                    event.stopPropagation();
                  }}
                >
                  Galería
                </StyledButton>
                <StyledButton
                  size="small"
                  color="primary"
                  variant="outlined"
                  startIcon={<Edit />}
                  onClick={(event) => {
                    event.stopPropagation();
                  }}
                >
                  Editar
                </StyledButton>
                <StyledButton
                  size="small"
                  color="error"
                  variant="outlined"
                  startIcon={<Delete />}
                  onClick={(event) => {
                    event.stopPropagation();

                    //setModalTitle(cellValues.row.name); //Set modal title

                    //setUid(cellValues.id.toString()); //Set-up the uid to delete

                    // handleModal(); //Open modal
                  }}
                >
                  Eliminar
                </StyledButton>
              </>
            )}
          </Box>
        );
      },
    },
  ];
  return (
    <DataGrid
      loading={false}
      rows={results}
      columns={columns}
      getRowId={(row: any) => (row?._id ? row._id : row.id)}
    />
  );
};

export default OrdersTable;
