import { Box } from "@mui/material";

const Tag = ({ children, colors }) => {
  const styles = {
    mainContainer: {
      display: "flex",
      flexDirection: "row",
      justifyContent: "flex-start",
      padding: "5px",
    },
    text: {
      backgroundColor: colors?.background,
      height: "30px",
      padding: "2px",
      paddingBottom: "15px",
      paddingLeft: "7px",
      color: colors?.text,
      marginRight: "-1px",
      borderRadius: "3px",
    },
    triangle: {
      width: 0,
      height: 0,
      borderTop: "15px solid transparent",
      borderBottom: "15px solid transparent",
      borderLeft: "15px solid",
      borderLeftColor: colors?.background,
    },
  };
  return (
    <Box component="div" sx={styles.mainContainer}>
      <Box component="div" sx={styles.text}>
        {children}
      </Box>
      <Box component="div" sx={styles.triangle} />
    </Box>
  );
};

export default Tag;
