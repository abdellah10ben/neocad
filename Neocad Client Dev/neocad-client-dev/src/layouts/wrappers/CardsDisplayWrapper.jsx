import { Grid } from "@mui/material";

const CardsDisplayWrapper = ({ cards, numberPerRow }) => {
  const style = {
    display: "grid",
    flexDirection: "row",
    flexWrap: "wrap",
    width: "100%",
    gridTemplateColumns: `repeat(${numberPerRow}, 1fr)`,
    gap: 3,
  };
  return (
    <Grid container sx={style}>
      {cards}
    </Grid>
  );
};

export default CardsDisplayWrapper;
