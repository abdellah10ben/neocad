import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import UniqueField from "../../../layouts/containers/UniqueField";
import SelectMultiple from "../../../components/atoms/formFields/SelectMultiple";
import { getNonParticipating } from "../../../utils/dataFormat";
import TextButton from "../../../components/atoms/buttons/TextButton";
import { Box } from "@mui/material";
import {
  addOneAssignedCompany,
  addOneAssignedUser,
} from "../../../api/taskServices";

const TeamTaskForm = ({ task, setIsOpen }) => {
  const [selectedOptionsCompanies, setSelectedOptionsCompanies] = useState([]);
  const [selectedOptionsUsers, setSelectedOptionsUsers] = useState([]);

  const queryClient = useQueryClient();

  const { mutate: addAssigneesCompanyMutation } = useMutation({
    mutationFn: (data) => addOneAssignedCompany(task._id, data),
    onSuccess: () => queryClient.invalidateQueries(["tasks"], task?._id),
  });
  const { mutate: addAssigneesUserMutation } = useMutation({
    mutationFn: (data) => addOneAssignedUser(task._id, data),
    onSuccess: () => queryClient.invalidateQueries(["tasks"], task?._id),
  });

  const onSubmit = async () => {
    const formattedCompanies = selectedOptionsCompanies.map(
      (element) => element._id
    );
    const formattedUsers = selectedOptionsUsers.map((element) => element._id);
    try {
      addAssigneesCompanyMutation(formattedCompanies);
      addAssigneesUserMutation(formattedUsers);
      setIsOpen();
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
            task.mission_id?.assigned_to_companies,
            task?.assigned_to_companies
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
            task.mission_id?.assigned_to_users,
            task?.assigned_to_users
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

export default TeamTaskForm;
