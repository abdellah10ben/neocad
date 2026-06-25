import CardHeader from "../../../../layouts/containers/CardHeader";
import ClassicContainer from "../../../../layouts/containers/ClassicContainer";
import { Box } from "@mui/material";
import DetailsLink from "../../../atoms/links/DetailsLink";
import DetailsPopOverCompany from "../../detailsPopOverCompany/DetailsPopOverCompany";
import Description from "../../../atoms/typographies/Description";
import SeperationLine from "../../../atoms/graphicElement/SeperationLine";
import AddButton from "../../../atoms/buttons/AddButton";
import { useToggle } from "../../../../hooks/useToggle";
import CustomModal from "../../../../layouts/containers/CustomModal";
import FormHeader from "../../forms/FormHeader";
import TeamMissionForm from "../../../../features/missions/components/TeamMissionForm";
import TeamTaskForm from "../../../../features/tasks/components/TeamTaskForm";

const styles = {
  body: {
    height: "100%",
    display: "flex",
    justifyContent: "flex-start",
    flexDirection: "column",
    width: "100%",
  },
  participants: {
    display: "flex",
    flexDirection: "column",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "flex-start",
    width: "100%",
    height: "100%",
  },
  subsection: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    gap: "10px",
  },
};

const TeamCardView = ({ data, entity }) => {
  const [isOpen, setIsOpen] = useToggle();
  return (
    <>
      <ClassicContainer variant={"classic"}>
        <CardHeader title={"Équipe"} tool={<AddButton onClick={setIsOpen} />} />
        <br />
        <Box component="div" sx={styles.body}>
          <Box component="div" sx={styles.participants}>
            <Box component="div">
              <Description child={"Entreprises :"} />
              {data?.assigned_to_companies.length > 0 ? (
                <>
                  {data?.assigned_to_companies?.map((element) => (
                    <DetailsLink
                      key={element._id}
                      modal={<DetailsPopOverCompany company={element} />}
                    >
                      {element.name}
                    </DetailsLink>
                  ))}
                </>
              ) : (
                <>
                  <Description child={"Pas d'entreprise assignée"} />
                </>
              )}
            </Box>
            <Box component="div" sx={styles.subsection}>
              <SeperationLine variant={"horizontal"} />
              <Description child={"Collaborateurs :"} />
              {data?.assigned_to_users.length > 0 ? (
                <>
                  {data?.assigned_to_users?.map((element) => (
                    <Description
                      key={element._id}
                      child={`${element.firstname}  ${element.lastname}`}
                    />
                  ))}
                </>
              ) : (
                <>
                  <Description child={"Pas de collaborateur assigné"} />
                </>
              )}
            </Box>
          </Box>
        </Box>
      </ClassicContainer>
      <CustomModal handleClose={setIsOpen} open={isOpen}>
        <FormHeader title={"Assigner des équipes"} handleClose={setIsOpen} />
        {entity === "mission" ? (
          <TeamMissionForm setIsOpen={setIsOpen} mission={data} />
        ) : (
          <TeamTaskForm task={data} setIsOpen={setIsOpen} />
        )}
      </CustomModal>
    </>
  );
};

export default TeamCardView;
