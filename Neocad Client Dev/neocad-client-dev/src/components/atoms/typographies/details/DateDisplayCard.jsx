import Annotation from "../Annotation";
import { Box } from "@mui/material";
import {
  getDateFromTimeStamps,
  getHourFromTimestamp,
} from "../../../../utils/date";

const styles = {
  mainContainer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    padding: "5px",
    border: "solid 1px",
    borderColor: "#EDEDED",
    borderRadius: "5px",
  },
  iconStart: {
    display: "flex",
    alignItems: "center",
  },
};

const DateDisplayCard = ({ start, end, icon }) => {
  const start_date = getDateFromTimeStamps(start);
  const start_hour = getHourFromTimestamp(start);
  const end_date = getDateFromTimeStamps(end);
  const end_hour = getHourFromTimestamp(end);
  return (
    <Box component="div" sx={styles.mainContainer}>
      <Box component="div" sx={styles.iconStart}>
        {icon ? icon : null}
        {start_date && (
          <Annotation child={`Début: ${start_date} - ${start_hour}`} />
        )}
      </Box>
      {end_date && <Annotation child={`Fin: ${end_date} - ${end_hour}`} />}
    </Box>
  );
};

export default DateDisplayCard;
