import { Typography } from "@mui/material";

const FormTitle = ({ children }) => {
  return (
    <Typography variant="h6" component="h4" color="primary">
      {children}
    </Typography>
  );
};

export default FormTitle;
