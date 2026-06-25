import FormTitle from "../../atoms/typographies/titles/FormTitle";
import CloseButton from "../../atoms/buttons/CloseButton";
import { Box } from "@mui/material";

const style = {
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  width: "100%",
};

const FormHeader = ({ title, handleClose }) => {
  return (
    <Box sx={style}>
      <FormTitle>{title}</FormTitle>
      <CloseButton handleClose={handleClose} />
    </Box>
  );
};

export default FormHeader;
