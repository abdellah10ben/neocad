import ClassicContainer from "../../../layouts/containers/ClassicContainer";
import Subtitle from "../../../components/atoms/typographies/Subtitle";
import Description from "../../../components/atoms/typographies/Description";
import ColorPriorityLabel from "../../../components/atoms/labels/ColorPriorityLabel";
import { Box } from "@mui/material";
import Tag from "../../../components/atoms/labels/Tag";
import { useState } from "react";
import CustomModal from "../../../layouts/containers/CustomModal";
import FormHeader from "../../../components/molecules/forms/FormHeader";
//import AssignMissionForm from "../assignMissionForm/AssignMissionForm";
import DateDisplayCard from "../../../components/atoms/typographies/details/DateDisplayCard";
import { useCurrentUserState } from "../../../store/currentUserStore";

const styles = {
  header: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
  },
  title: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    cursor: "pointer",
  },
  body: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    width: "100%",
    height: "100%",
  },
  dates: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    padding: "5px",
    border: "solid 1px",
    borderColor: "#EDEDED",
    borderRadius: "5px",
  },
  participants: {
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
  },
};

const MissionCardView = ({ mission, index, onClickDisplaySingleMission }) => {
  //user context
  const { currentUser } = useCurrentUserState();
  //handle if it's for assigning a company or a user
  const [indexValue, setIndexValue] = useState(null);
  //hook for the popOver and its function to set its appearance
  const [openPopOver, setOpenPopOver] = useState(false);
  const handleOpenPopOver = (index) => {
    setIndexValue(index);
    setOpenPopOver(true);
  };
  const handleClosePopOver = () => setOpenPopOver(false);

  return (
    <>
      <ClassicContainer variant={mission.is_overdue ? "urgent" : "classic"}>
        <Box component="div" sx={styles.header}>
          <Box
            component="div"
            sx={styles.title}
            onClick={onClickDisplaySingleMission}
          >
            {mission.priority_id && (
              <ColorPriorityLabel level={mission.priority_id.position} />
            )}
            {mission.name && <Subtitle child={mission.name} />}
          </Box>
          {mission.category && (
            <Tag colors={mission.category.colors}>{mission.category.name}</Tag>
          )}
        </Box>
        <Box component="div" sx={styles.body}>
          {mission.description && <Description child={mission.description} />}
          {/* <Box component="div" sx={styles.participants}>
						{mission?.assigned_to_companies[0] ? (
							<>
								<SmallTextAddButton onClick={() => handleOpenPopOver(0)} />

								{mission.assigned_to_companies.map((element) => (
									<DetailsLink key={element._id} modal={<DetailsPopOverCompany company={element} />}>
										{element.name}
									</DetailsLink>
								))}
							</>
						) : (
							<>
								<SmallTextAddButton onClick={() => handleOpenPopOver(0)} />
								<Description child={"Pas d'entreprise assignée"} />
							</>
						)}
					</Box>
					<Box component="div" sx={styles.participants}>
						{mission?.mission_manager ? (
							<>
								<SmallTextAddButton onClick={() => handleOpenPopOver(1)} />
								<Description
									key={mission.mission_manager?._id}
									child={`${mission.mission_manager?.firstname} ${mission.mission_manager?.lastname}`}
								/>
							</>
						) : (
							<>
								<SmallTextAddButton onClick={() => handleOpenPopOver(1)} />
								<Description child={"Pas de manager assigné"} />
							</>
						)}
					</Box> */}
          <br />
          <DateDisplayCard start={mission.start_date} end={mission.end_date} />
        </Box>
      </ClassicContainer>
      {currentUser.role.position <= 2 ? (
        <CustomModal
          child={
            <>
              <FormHeader
                title={
                  indexValue === 0
                    ? "Assigner une entreprise"
                    : "Assigner un collaborateur"
                }
                handleClose={handleClosePopOver}
              />
              {/* <AssignMissionForm
								assigneeType={indexValue === 0 ? "companies" : "users"}
								mission={mission}
								handleClose={handleClosePopOver}
								index={index}
							/> */}
            </>
          }
          handleClose={handleClosePopOver}
          open={openPopOver}
        />
      ) : null}
    </>
  );
};

export default MissionCardView;
