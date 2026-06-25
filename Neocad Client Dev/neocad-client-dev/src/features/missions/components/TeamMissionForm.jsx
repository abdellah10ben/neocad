import UniqueField from "../../../layouts/containers/UniqueField";
import SelectMultiple from "../../../components/atoms/formFields/SelectMultiple";
import TextButton from "../../../components/atoms/buttons/TextButton";
import { useCurrentProjectState } from "../../../store/currentProjectStore";
import { getNonParticipating } from "../../../utils/dataFormat";
import { useState } from "react";
import { Box } from "@mui/material";
import {
  addCompaniesToMission,
  addUsersToMission,
} from "../../../api/missionServices";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const TeamMissionForm = ({ mission, setIsOpen }) => {
  const { currentProject } = useCurrentProjectState();
  const [selectedOptionsCompanies, setSelectedOptionsCompanies] = useState([]);
  const [selectedOptionsUsers, setSelectedOptionsUsers] = useState([]);
  const queryClient = useQueryClient();
  const { mutate: addAssigneesCompanyMutation } = useMutation({
    mutationFn: (data) => addCompaniesToMission(mission?._id, data),
    onSuccess: () => queryClient.invalidateQueries(["missions"], mission?._id),
  });
  const { mutate: addAssigneesUserMutation } = useMutation({
    mutationFn: (data) => addUsersToMission(mission?._id, data),
    onSuccess: () => queryClient.invalidateQueries(["missions"], mission?._id),
  });

  const onSubmit = async () => {
    const formattedCompanies = selectedOptionsCompanies.map(
      (element) => element._id
    );
    const formattedUsers = selectedOptionsUsers.map((element) => element._id);
    try {
      if (formattedCompanies[0]) {
        addAssigneesCompanyMutation({ companies: formattedCompanies });
      }
      if (formattedUsers[0]) {
        addAssigneesUserMutation({ users: formattedUsers });
      }
      setIsOpen();
      return alert("Entreprise ajoutée.");
    } catch (e) {
      console.error(e);
    }
  };
  return (
    <Box component={"div"} sx={style}>
      <UniqueField>
        <SelectMultiple
          name={"assigned_to_companies"}
          label={"Selectionner des entreprises"}
          listItems={getNonParticipating(
            currentProject?.participant_companies,
            mission?.assigned_to_companies
          )}
          key={true}
          noOptionsText={"Pas d'entreprise à ajouter"}
          setSelectedOptions={setSelectedOptionsCompanies}
        />{" "}
      </UniqueField>
      <UniqueField>
        <SelectMultiple
          name={"assigned_to_users"}
          label={"Selectionner des collaborateurs"}
          listItems={getNonParticipating(
            currentProject?.participant_users,
            mission.assigned_to_users
          )}
          key={true}
          noOptionsText={"Pas de collaborateur à ajouter"}
          setSelectedOptions={setSelectedOptionsUsers}
        />{" "}
      </UniqueField>
      <br />
      <TextButton type={"button"} onClick={onSubmit}>
        Valider
      </TextButton>
    </Box>
  );
};

const style = {
  display: "flex",
  width: "100%",
  alignItems: "center",
  justifyContent: "space-evenly",
  flexDirection: "column",
};

export default TeamMissionForm;
