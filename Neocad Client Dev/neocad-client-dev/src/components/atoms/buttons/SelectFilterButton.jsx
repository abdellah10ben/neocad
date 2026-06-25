import { Box, Button, MenuItem } from "@mui/material";
import theme from "../../../style/theme";
import ContainedMenu from "../../../layouts/containers/ContainedMenu";

const styles = {
  button: {
    color: theme.palette.text.main,
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "center",
    width: "200px",
    backgroundColor: theme.palette.primary.main,
    height: "35px",
    borderRadius: 1,
    whiteSpace: "nowrap",
    minWidth: "auto",
    "&:hover": {
      backgroundColor: theme.palette.secondary.main,
      color: theme.palette.primary.main,
    },
  },
  icon: {
    width: "25%",
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "center",
  },
  text: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
};

const SelectFilterButton = ({
  children,
  listItems,
  icon,
  id,
  onClick,
  anchorEl,
  setAnchorEl,
  handleCloseMenu,
  open,
  errorMessage,
}) => {
  //handle event to open and close the menu
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  return (
    <>
      <Button
        id={`${id}-button`}
        type="button"
        sx={styles.button}
        aria-controls={open ? `filter-menu` : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
        variant="contained"
      >
        <Box component="div" sx={styles.icon}>
          {icon ? icon : null}
        </Box>
        <Box component="div" sx={styles.text}>
          {children}
        </Box>
      </Button>
      <ContainedMenu
        menuId={`select-${id}`}
        open={open}
        handleClose={handleCloseMenu}
        anchorEl={anchorEl}
      >
        {listItems[0] ? (
          listItems.map((item) => (
            <MenuItem key={item._id} onClick={() => onClick(item)}>
              {item.name}
            </MenuItem>
          ))
        ) : (
          <Box sx={{ padding: "10px" }}>{errorMessage}</Box>
        )}
      </ContainedMenu>
    </>
  );
};

export default SelectFilterButton;
