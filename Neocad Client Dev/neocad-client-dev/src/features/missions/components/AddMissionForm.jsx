import { useEffect, useMemo, useState } from "react";
import AddMissionFormView from "./AddMissionForm.View";
import { useForm } from "react-hook-form";
import { useParams, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useCurrentProjectState } from "../../../store/currentProjectStore";
import { createMission } from "../../../api/missionServices";
import { getColorsForTags } from "../../../utils/dataFormat";
import { usePriorities } from "../../../hooks/usePriorities";
import { useMissionCategories } from "../../../hooks/useMissionCategories";
import { useProjectLevelsAndZones } from "../../../hooks/useProjectLevelsAndZones";
import { useCurrentUserState } from "../../../store/currentUserStore";
import { useProjectData } from "../../projects/hooks/useProjectData";
import {
  formatDateForDatePicker,
  getFormattedNewDateForDatePickers,
} from "../../../utils/date";

const getId = (value) =>
  typeof value === "object" && value !== null ? value._id : value;
const cleanProjectId = (value) =>
  value && value !== "undefined" && value !== "null" ? value : null;
const removeEmptyValues = (object) =>
  Object.fromEntries(
    Object.entries(object).filter(([, value]) => value !== "" && value !== null && value !== undefined)
  );

const AddMissionForm = ({
  handleClose,
  scheduler,
  defaultValueDuplicatedMission,
}) => {
  // remove the new-mission query param on form opening
  let [searchParams, setSearchParams] = useSearchParams();
  useEffect(() => {
    if (searchParams.get("new-mission")) {
      setSearchParams(new URLSearchParams());
    }
  }, [searchParams, setSearchParams]);

  // currentUser state
  const { currentUser } = useCurrentUserState();
  // currentProject state
  const { currentProject, setCurrentProject } = useCurrentProjectState();
  const { id: projectIdParam } = useParams();
  const projectId =
    cleanProjectId(projectIdParam) || cleanProjectId(currentProject?._id);
  const { project: projectFromRoute } = useProjectData(projectId);
  const activeProject = projectFromRoute || currentProject;

  useEffect(() => {
    if (
      projectFromRoute &&
      (currentProject?._id !== projectFromRoute._id ||
        !currentProject?.participant_users?.length ||
        !currentProject?.participant_companies?.length)
    ) {
      setCurrentProject(projectFromRoute);
    }
  }, [
    currentProject?._id,
    currentProject?.participant_companies?.length,
    currentProject?.participant_users?.length,
    projectFromRoute,
    setCurrentProject,
  ]);

  // queryClient
  const queryClient = useQueryClient();

  //hook for the level selected in the form
  const [levelSelected, setLevelSelected] = useState(
    defaultValueDuplicatedMission
      ? defaultValueDuplicatedMission.level._id
      : null
  );

  // get project's levels and zones
  const { levels: levelsList, zones: zonesList } =
    useProjectLevelsAndZones(levelSelected, projectId);
  // get priorities
  const { priorities: prioritiesList } = usePriorities();

  // get missions categories
  const { missionCategories, isLoading: isLoadingCategories } =
    useMissionCategories();
  const categoriesList = useMemo(
    () => (!isLoadingCategories && missionCategories ? getColorsForTags(missionCategories) : []),
    [isLoadingCategories, missionCategories]
  );

  // createMission mutation
  const { mutate: createMissionMutation, isLoading: isCreatingMission } = useMutation({
    mutationFn: (data) => createMission(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["users", currentUser?._id, "missions", projectId],
      });
      handleClose();
      return toast.success("Mission ajoutée!");
    },
    onError: (error) => {
      return toast.error(
        error?.response?.data?.msg ||
          "Impossible d'ajouter la mission pour le moment"
      );
    },
  });
  //default values to help reset the form
  const getDefaultNewMissionValues = () => {
    if (defaultValueDuplicatedMission) {
      return {
        name: defaultValueDuplicatedMission.name,
        description: defaultValueDuplicatedMission.description,
        start_date: formatDateForDatePicker(
          defaultValueDuplicatedMission.start_date
        ),
        end_date: formatDateForDatePicker(
          defaultValueDuplicatedMission.end_date
        ),
        priority_id: defaultValueDuplicatedMission.priority_id?._id,
        mission_category: defaultValueDuplicatedMission.mission_category,
        mission_manager: defaultValueDuplicatedMission.mission_manager._id,
        assigned_to_companies:
          defaultValueDuplicatedMission.assigned_to_companies.map(function (
            element
          ) {
            return { _id: element._id, name: element.name };
          }),
        assigned_to_users: defaultValueDuplicatedMission.assigned_to_users.map(
          function (element) {
            return {
              _id: element._id,
              firstname: element.firstname,
              lastname: element.lastname,
              email: element.email,
            };
          }
        ),
        level: defaultValueDuplicatedMission.level._id,
        zone: defaultValueDuplicatedMission.zone._id,
      };
    }
    return {
      name: "",
      description: "",
      assigned_to_companies: [],
      start_date: scheduler
        ? getFormattedNewDateForDatePickers(scheduler.StartTime)
        : "",
      end_date: scheduler
        ? getFormattedNewDateForDatePickers(scheduler.EndTime)
        : "",
      priority_id: "",
      mission_category: "",
      mission_manager: getId(activeProject?.participant_users?.[0]) || "",
      level: "",
      zone: "",
    };
  };

  const defaultNewMissionValues = getDefaultNewMissionValues();
  //call methods from react hook form, assign default values in the form from the hook
  const { handleSubmit, register, reset, control, setValue } = useForm({
    defaultValues: defaultNewMissionValues,
  });

  useEffect(() => {
    if (!defaultValueDuplicatedMission && activeProject?.participant_users?.[0]) {
      setValue("mission_manager", getId(activeProject.participant_users[0]));
    }
  }, [activeProject?.participant_users, defaultValueDuplicatedMission, setValue]);

  useEffect(() => {
    if (!defaultValueDuplicatedMission && levelsList?.length && !levelSelected) {
      const firstLevelId = getId(levelsList[0]);
      setLevelSelected(firstLevelId);
      setValue("level", firstLevelId);
    }
  }, [defaultValueDuplicatedMission, levelSelected, levelsList, setValue]);

  useEffect(() => {
    if (!defaultValueDuplicatedMission && zonesList?.length) {
      setValue("zone", getId(zonesList[0]));
    }
  }, [defaultValueDuplicatedMission, setValue, zonesList]);

  useEffect(() => {
    if (!defaultValueDuplicatedMission && categoriesList?.length) {
      setValue("mission_category", getId(categoriesList[0]));
    }
  }, [categoriesList, defaultValueDuplicatedMission, setValue]);

  useEffect(() => {
    if (!defaultValueDuplicatedMission && prioritiesList?.length) {
      setValue("priority_id", getId(prioritiesList[0]));
    }
  }, [defaultValueDuplicatedMission, prioritiesList, setValue]);

  const [selectedUsersOptions, setSelectedUsersOptions] = useState([]);
  const [selectedCompaniesOptions, setSelectedCompaniesOptions] = useState([]);
  //format the data get in the form for the post request
  function formatRequestMission(
    mission,
    selectedCompaniesOptions,
    selectedUsersOptions
  ) {
    const assignedCompanies = selectedCompaniesOptions.map(
      (element) => element._id
    );
    const assignedUsers = selectedUsersOptions.map((element) => element._id);
    const cleanedMission = removeEmptyValues(mission);
    const commonMissionProps = {
      ...cleanedMission,
      project_id: projectId,
      created_by: currentUser?._id,
      phase_id: getId(activeProject?.current_phase),
      assigned_to_companies: assignedCompanies,
      assigned_to_users: assignedUsers,
    };

    if (categoriesList[0]) {
      return removeEmptyValues(commonMissionProps);
    } else {
      let missionWithoutCategory = (({ mission_category, ...o }) => o)(commonMissionProps);
      return removeEmptyValues(missionWithoutCategory);
    }
  }

  //function submit to format the data and send the post request and update the hook of missionsList
  const onSubmit = async (e) => {
    if (!projectId) {
      return toast.error("Sélectionnez un chantier avant d'ajouter une mission");
    }
    const formattedProps = formatRequestMission(
      e,
      selectedCompaniesOptions,
      selectedUsersOptions
    );
    try {
      createMissionMutation(formattedProps);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <AddMissionFormView
      handleSubmit={handleSubmit}
      control={control}
      setValue={setValue}
      register={register}
      reset={reset}
      currentProject={activeProject}
      defaultNewMissionValues={defaultNewMissionValues}
      onSubmit={onSubmit}
      isProjectReady={!!projectId && !!activeProject}
      isSubmitting={isCreatingMission}
      prioritiesList={prioritiesList}
      categoriesList={categoriesList}
      levelsList={levelsList}
      zonesList={zonesList}
      setLevelSelected={setLevelSelected}
      setSelectedCompaniesOptions={setSelectedCompaniesOptions}
      setSelectedUsersOptions={setSelectedUsersOptions}
    />
  );
};

export default AddMissionForm;
