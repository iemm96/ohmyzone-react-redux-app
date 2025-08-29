import {
  Autocomplete,
  Button,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import { useForm } from "react-hook-form";

const CreateOrderForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data: any) => {
    console.log("Form Data:", data);
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Typography variant="h5" textAlign="center">
        Nueva Orden
      </Typography>
      <Grid container spacing={2} my={2}>
        <Grid item>
          <TextField
            label="Rollo"
            {...register("name", { required: "Ingresa el nombre de un rollo" })}
            error={!!errors.name}
            helperText={errors.name?.message}
          />
        </Grid>
        <Grid xs={12} item>
          <Autocomplete
            value={""}
            defaultValue={""}
            onChange={(event, newValue) => {
              console.log("cayendo aqui ", newValue);
            }}
            renderOption={(props: any, option: any) => {
              return <li {...props}>{option.title}</li>;
            }}
            multiple={false}
            selectOnFocus
            clearOnBlur
            handleHomeEndKeys
            id="free-solo-with-text-demo"
            options={[]}
            getOptionLabel={(option: any) => {
              // Value selected with enter, right from the input
              if (typeof option === "string") {
                return option;
              }
              // Add "xxx" option created dynamically
              if (option.inputValue) {
                return option.inputValue;
              }
              // Regular option
              return option.title;
            }}
            fullWidth
            renderInput={(params) => {
              params.fullWidth = true;

              return <TextField {...params} label="Cliente" />;
            }}
          />
        </Grid>
        <Grid xs={12} item>
          <Button type="submit" variant="contained" color="primary">
            Submit
          </Button>
        </Grid>
      </Grid>
    </form>
  );
};

export default CreateOrderForm;
