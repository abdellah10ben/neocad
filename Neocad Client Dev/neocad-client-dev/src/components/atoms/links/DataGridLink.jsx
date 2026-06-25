import { Link } from "@mui/material";

const style = {
  cursor: "pointer",
};

const DataGridLink = ({ children, onClick }) => {
  return (
    <Link onClick={onClick} variant="body2" sx={style}>
      {children}
    </Link>
  );
};

export default DataGridLink;
