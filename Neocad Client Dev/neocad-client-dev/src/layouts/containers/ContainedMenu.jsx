import { Menu } from "@mui/material";
import Fade from "@mui/material/Fade";

const style = {
  width: "auto",
  borderRadius: 0,
};

const ContainedMenu = ({ children, menuId, open, handleClose, anchorEl }) => {
  return (
    <Menu
      id={menuId}
      open={open}
      onClose={handleClose}
      anchorEl={anchorEl}
      MenuListProps={{
        "aria-labelledby": "menu-button",
      }}
      anchorOrigin={{
        vertical: "bottom",
        horizontal: "left",
      }}
      sx={style}
      TransitionComponent={Fade}
    >
      {children}
    </Menu>
  );
};

export default ContainedMenu;
