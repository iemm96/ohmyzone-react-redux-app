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
import { Add, CloudDownload, Create } from "@mui/icons-material";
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
import CreateOrderForm from "../components/CreateOrderForm";
import OrdersTable from "../components/OrdersTable";

const CreateOrderDrawer = ({
  toggleDrawer,
  open,
}: {
  toggleDrawer: () => void;
  open: boolean;
}) => {
  const DrawerList = (
    <Box sx={{ width: 450, p: 2 }} role="presentation">
      <CreateOrderForm />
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
      <Drawer open={open} onClose={() => toggleDrawer()} anchor="right">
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
  {
    id: 2,
    status: "Procesando",
    rollName: "0157-fujifilm-400-24",
    name: "Alice",
    negatives: 20,
    isPaid: true,
  },
  {
    id: 3,
    status: "Revelado",
    rollName: "0158-kodak-100-36",
    name: "Bob",
    negatives: 36,
    isPaid: false,
    courier: "Casa Quetzal",
  },
  {
    id: 4,
    status: "Escaneado",
    rollName: "0159-ilford-3200-36",
    name: "Charlie",
    negatives: 12,
  },
  {
    id: 5,
    status: "Listo para entrega",
    rollName: "0160-agfa-200-24",
    name: "Diana",
    negatives: 24,
  },
  {
    id: 6,
    status: "Ingresado",
    rollName: "0161-kodak-400-36",
    name: "Eve",
    negatives: 36,
  },
  {
    id: 7,
    status: "Procesando",
    rollName: "0162-fujifilm-200-36",
    name: "Frank",
    negatives: 18,
  },
  {
    id: 8,
    status: "Revelado",
    rollName: "0163-ilford-100-36",
    name: "Grace",
    negatives: 30,
  },
  {
    id: 9,
    status: "Escaneado",
    rollName: "0164-kodak-800-24",
    name: "Hank",
    negatives: 24,
  },
  {
    id: 10,
    status: "Listo para entrega",
    rollName: "0165-fujifilm-400-36",
    name: "Ivy",
    negatives: 36,
  },
  {
    id: 11,
    status: "Ingresado",
    rollName: "0166-agfa-100-36",
    name: "Jack",
    negatives: 15,
  },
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

  const toggleDrawer = () => {
    setOpen(!open);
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
            <Button
              onClick={() => toggleDrawer()}
              variant="contained"
              color="primary"
              startIcon={<Add />}
            >
              Crear orden
            </Button>
          </Grid>
          <Grid item xs={12}>
            <OrdersTable results={rows} AsyncResource="orders" isAdmin={true} />
          </Grid>
        </Grid>
      </Container>
    </ThemeProvider>
  );
};

export default AdminDashboard;
