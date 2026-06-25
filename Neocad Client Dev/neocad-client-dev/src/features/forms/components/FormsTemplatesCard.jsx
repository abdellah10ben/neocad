import ClassicContainer from "../../../layouts/containers/ClassicContainer";
import { useNavigate } from "react-router-dom";
import Subtitle from "../../../components/atoms/typographies/Subtitle";
import Description from "../../../components/atoms/typographies/Description";
import { useCurrentProjectState } from "../../../store/currentProjectStore";
import { Box } from "@mui/material";

const FormsTemplatesCard = ({ form }) => {
  const navigate = useNavigate();
  const { currentProject } = useCurrentProjectState();
  function onClickNavigateToTemplate() {
    navigate(`/projects/${currentProject._id}/forms/${form._id}`);
  }
  return (
    <ClassicContainer variant="classic">
      <Box
        component="div"
        sx={styles.titleContainer}
        onClick={onClickNavigateToTemplate}
      >
        {form.name && <Subtitle child={form?.name} />}
      </Box>
      {form.description && <Description child={form?.description} />}
    </ClassicContainer>
  );
};

const styles = {
  titleContainer: {
    cursor: "pointer",
  },
};

export default FormsTemplatesCard;
