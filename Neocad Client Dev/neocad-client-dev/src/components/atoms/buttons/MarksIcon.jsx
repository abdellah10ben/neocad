import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";

const MarksIcon = ({ validated }) => {
  return (
    <>
      {validated ? (
        <CheckIcon color={"success"} fontSize={"small"} />
      ) : (
        <CloseIcon color={"error"} fontSize={"small"} />
      )}
    </>
  );
};

export default MarksIcon;
