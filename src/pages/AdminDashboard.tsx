import {
  Container,
  Typography,
  Grid,
  useTheme,
  Table,
  TableContainer,
  TableHead,
  TableRow,
  TableCell,
  Paper,
  TableBody,
  IconButton,
  Tooltip,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { fetchRecord } from "../actions/fetchRecord";
import CircularProgressComponent from "../components/CircularProgressComponent";
import CurrentSubscription from "../components/CurrentSubscription";
import DownloadIcon from "@mui/icons-material/Download";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { CloudDownload } from "@mui/icons-material";

const AdminDashboard = () => {
  const { auth, subscription } = useSelector((state: any) => state);
  const theme = useTheme();
  const [currentSubscription, setCurrentSubscription] = useState<any>(null);

  const getSubscription = async () => {
    const subscriptionResult = await fetchRecord(
      "subscriptions",
      subscription?.uid
    );
    setCurrentSubscription(subscriptionResult.subscription);
  };

  return (
    <Container>
      <Grid container>
        <Grid item xs={12}>
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead>
                <TableRow>
                  <TableCell>Rollo</TableCell>
                  <TableCell align="right">Nombre</TableCell>
                  <TableCell align="right">Status</TableCell>
                  <TableCell align="right">Negativos</TableCell>
                  <TableCell align="right">Fecha de ingreso</TableCell>
                  <TableCell align="right">Fecha Maximo envio</TableCell>
                  <TableCell align="right">Fotos</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell component="th" scope="row">
                    0156-kodak-200-36
                  </TableCell>
                  <TableCell align="right">Alicia moreno</TableCell>
                  <TableCell align="right">Ingresado</TableCell>
                  <TableCell align="right">Solicitados</TableCell>
                  <TableCell align="right">12/12/2024</TableCell>
                  <TableCell align="right">12/12/2024</TableCell>
                  <TableCell align="right">
                    <Tooltip title="Descargar fotos">
                      <IconButton
                        onClick={() => console.log("Download clicked")}
                      >
                        <CloudDownload />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Ver fotos">
                      <IconButton onClick={() => console.log("See clicked")}>
                        <VisibilityIcon />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>
      </Grid>
    </Container>
  );
};

export default AdminDashboard;
