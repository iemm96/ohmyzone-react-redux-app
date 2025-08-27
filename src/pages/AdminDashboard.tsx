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
  ThemeProvider,
  createTheme,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { fetchRecord } from "../actions/fetchRecord";
import CircularProgressComponent from "../components/CircularProgressComponent";
import CurrentSubscription from "../components/CurrentSubscription";
import DownloadIcon from "@mui/icons-material/Download";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { Add, CloudDownload } from "@mui/icons-material";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Button from "@mui/material/Button";
import MenuIcon from "@mui/icons-material/Menu";
import { orange } from "@mui/material/colors";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import InboxIcon from "@mui/icons-material/MoveToInbox";
import MailIcon from "@mui/icons-material/Mail";

const CreateOrderDrawer = ({
  toggleDrawer,
  open,
}: {
  toggleDrawer: (open: boolean) => void;
  open: boolean;
}) => {
  const DrawerList = (
    <Box
      sx={{ width: 250 }}
      role="presentation"
      onClick={() => toggleDrawer(false)}
    >
      <List>
        {["Inbox", "Starred", "Send email", "Drafts"].map((text, index) => (
          <ListItem key={text} disablePadding>
            <ListItemButton>
              <ListItemIcon>
                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        {["All mail", "Trash", "Spam"].map((text, index) => (
          <ListItem key={text} disablePadding>
            <ListItemButton>
              <ListItemIcon>
                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <div>
      <Button onClick={() => toggleDrawer(true)}>Open drawer</Button>
      <Drawer open={open} onClose={() => toggleDrawer(false)}>
        {DrawerList}
      </Drawer>
    </div>
  );
};

const Header = () => {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Tillos Lab
          </Typography>
          <Button color="inherit">Salir</Button>
        </Toolbar>
      </AppBar>
    </Box>
  );
};
const columns = [
  { field: "id", headerName: "Rollo", width: 90 },
  {
    field: "clientName",
    headerName: "Nombre",
    width: 150,
    editable: true,
  },
  {
    field: "status",
    headerName: "Status",
    width: 150,
    editable: true,
  },
  {
    field: "negatives",
    headerName: "Negativos",
    type: "number",
    width: 110,
    editable: true,
  },
  {
    field: "fullName",
    headerName: "Fecha de ingreso",
    description: "This column has a value getter and is not sortable.",
    sortable: false,
    width: 160,
    valueGetter: (params: any) =>
      `${params.row.clientName || ""} ${params.row.status || ""}`,
  },
  {
    field: "fullName",
    headerName: "Fecha máximo envio",
    description: "This column has a value getter and is not sortable.",
    sortable: false,
    width: 160,
    valueGetter: (params: any) =>
      `${params.row.clientName || ""} ${params.row.status || ""}`,
  },
  {
    field: "fullName",
    headerName: "Pago",
    description: "This column has a value getter and is not sortable.",
    sortable: false,
    width: 160,
    valueGetter: (params: any) =>
      `${params.row.clientName || ""} ${params.row.status || ""}`,
  },
];

const rows = [
  { id: 1, status: "Snow", clientName: "Jon", negatives: 14 },
  { id: 2, status: "Lannister", clientName: "Cersei", negatives: 31 },
  { id: 3, status: "Lannister", clientName: "Jaime", negatives: 31 },
  { id: 4, status: "Stark", clientName: "Arya", negatives: 11 },
  { id: 5, status: "Targaryen", clientName: "Daenerys", negatives: null },
  { id: 6, status: "Melisandre", clientName: null, negatives: 150 },
  { id: 7, status: "Clifford", clientName: "Ferrara", negatives: 44 },
  { id: 8, status: "Frances", clientName: "Rossini", negatives: 36 },
  { id: 9, status: "Roxie", clientName: "Harvey", negatives: 65 },
];

const theme = createTheme({
  palette: {
    primary: {
      main: orange[500],
    },
  },
});

const AdminDashboard = () => {
  const { auth, subscription } = useSelector((state: any) => state);
  const [currentSubscription, setCurrentSubscription] = useState<any>(null);
  const [open, setOpen] = useState(false);

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  const getSubscription = async () => {
    const subscriptionResult = await fetchRecord(
      "subscriptions",
      subscription?.uid
    );
    setCurrentSubscription(subscriptionResult.subscription);
  };

  return (
    <ThemeProvider theme={theme}>
      <Header />
      <CreateOrderDrawer open={open} toggleDrawer={toggleDrawer} />
      <Container>
        <Grid sx={{ mt: 8 }} spacing={2} container>
          <Grid xs={12} item>
            <Button variant="contained" color="primary" startIcon={<Add />}>
              Crear orden
            </Button>
          </Grid>
          <Grid item xs={12}>
            <DataGrid
              loading={false}
              rows={rows}
              columns={columns}
              getRowId={(row: any) => (row?._id ? row._id : row.id)}
            />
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
                    <TableCell align="right"></TableCell>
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
    </ThemeProvider>
  );
};

export default AdminDashboard;
