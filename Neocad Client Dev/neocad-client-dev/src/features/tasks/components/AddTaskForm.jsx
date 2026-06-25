import AddTaskFormView from "./AddTaskForm.View";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { usePriorities } from "../../../hooks/usePriorities";
import { useUserMissions } from "../../../hooks/useUserMissions";
import { createTask } from "../../../api/taskServices";
import { useCurrentUserState } from "../../../store/currentUserStore";
import { useFormsUserData } from "../../forms/hooks/useFormsUserData";
import { useCurrentProjectState } from "../../../store/currentProjectStore";

const AddTaskForm = ({ mission, handleClose }) => {
  const { currentUser } = useCurrentUserState();
  const { currentProject } = useCurrentProjectState();
  // queryClient
  const queryClient = useQueryClient();

  //hook for the selected users and companies in the form
  const [selectedUsersOptions, setSelectedUsersOptions] = useState([]);
  const [selectedCompaniesOptions, setSelectedCompaniesOptions] = useState([]);

  // get priorities
  const { priorities: prioritiesList } = usePriorities();

  // get missions
  const { missions: missionsList } = useUserMissions();

  //get templates
  const { forms: formsList } = useFormsUserData(currentProject?._id);

  // createTask mutation
  const { mutateAsync: createTaskMutation } = useMutation({
    mutationFn: (data) => createTask(data),
    onSuccess: (data) => {
      queryClient.invalidateQueries(["missions", mission._id, "tasks"]);
      handleClose();
      toast.success("Tâche ajoutée");
      return data;
    },
  });

  const defaultValuesTask = {
    name: "",
    description: "",
    start_date: "",
    end_date: "",
    priority_id: prioritiesList?.[0]?._id,
    level: "",
    zone: "",
    forms: formsList?.[0]?._id,
  };
  const { register, control, handleSubmit, reset } = useForm({
    defaultValues: defaultValuesTask,
  });

  const onSubmit = async (e) => {
    e.created_by = currentUser?._id;
    if (mission) {
      e.mission_id = mission._id;
      e.level = mission.level._id;
      e.zone = mission.zone._id;
      e.assigned_to_users = selectedUsersOptions.map((element) => element._id);
      e.assigned_to_companies = selectedCompaniesOptions.map(
        (element) => element._id
      );
    } else {
      const taskMission = missionsList?.find(
        (element) => element._id === e.mission_id
      );
      e.level = taskMission.level._id;
      e.zone = taskMission.zone._id;
    }
    try {
      console.log(e);
      const { results } = await createTaskMutation(e);
      console.log("results", results);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <AddTaskFormView
      register={register}
      handleSubmit={handleSubmit}
      reset={reset}
      defaultValuesTask={defaultValuesTask}
      onSubmit={onSubmit}
      mission={mission}
      missionsList={missionsList}
      prioritiesList={prioritiesList}
      control={control}
      setSelectedCompaniesOptions={setSelectedCompaniesOptions}
      setSelectedUsersOptions={setSelectedUsersOptions}
      formsList={formsList}
    />
  );
};

export default AddTaskForm;
