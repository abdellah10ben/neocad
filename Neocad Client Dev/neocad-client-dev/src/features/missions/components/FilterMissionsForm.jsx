import { Box } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { createMissionCategory } from "../../../api/missionServices";
import SelectFormField from "../../../components/atoms/formFields/Select";
import FormButtons from "../../../components/molecules/forms/FormButtons";
import { useMissionCategories } from "../../../hooks/useMissionCategories";
import { useProjectLevelsAndZones } from "../../../hooks/useProjectLevelsAndZones";
import UniqueField from "../../../layouts/containers/UniqueField";
import { useCurrentProjectState } from "../../../store/currentProjectStore";

function FilterMissionsForm({ handleClose, filters, handleFiltersUpdate }) {
	const { currentProject } = useCurrentProjectState();
	const queryClient = useQueryClient();
	// get missions categories
	const { missionCategories, isLoading: isLoadingMissionCategories } = useMissionCategories();

	const [levelSelected, setLevelSelected] = useState({
		...(filters?.level && { name: "level", value: filters.level }),
	});
	// get project's levels and zones
	const { levels: levelsList, isLoadingLevels, zones: zonesList } = useProjectLevelsAndZones(levelSelected?.value);

	//default values to help reset the form
	const defaultFiltersValues = {
		mission_category: "",
		level: "",
		zone: "",
	};
	//call methods from react hook form, assign default values in the form from the hook
	const { handleSubmit, register, reset } = useForm({
		defaultValues: defaultFiltersValues,
	});
	const onSubmit = async (e) => {
		const selectedFilters = Object.fromEntries(Object.entries(e).filter(([_, v]) => Boolean(v)));
		if (Object.keys(selectedFilters).length === 0) {
			handleClose();
			return handleFiltersUpdate(filters);
		} else {
			handleClose();
			return handleFiltersUpdate({ ...filters, ...selectedFilters });
		}
	};

	const { mutate: addMissionCategoryMutation } = useMutation({
		mutationFn: (data) => {
			return createMissionCategory({ name: data, project_id: currentProject?._id });
		},
		onSuccess: () => {
			queryClient.invalidateQueries(["missions", "categories", currentProject?._id]);
			return toast.success("Catégorie ajoutée avec succès");
		},
	});

	return (
		<Box component="div" sx={styles.formContainer}>
			<Box component="div" sx={styles.inputFormContainer}>
				{isLoadingMissionCategories ? (
					<p>Chargement des categories</p>
				) : (
					<UniqueField>
						<SelectFormField
							name={"mission_category"}
							label={"Selectionnez une catégorie"}
							register={register}
							listItems={missionCategories}
							defaultValue={filters?.mission_category ?? ""}
							disabled={!missionCategories || missionCategories?.length === 0}
							withAddInput
							handleSubmit={addMissionCategoryMutation}
						/>
					</UniqueField>
				)}
				{isLoadingLevels ? (
					<p>Chargement des niveaux</p>
				) : (
					<>
						<UniqueField>
							<SelectFormField
								name={"level"}
								label={"Selectionnez un niveau"}
								register={register}
								listItems={levelsList}
								defaultValue={defaultFiltersValues.level || ""}
								value={levelSelected.value || filters?.level || ""}
								setState={(e) => setLevelSelected(e.target)}
								disabled={!levelsList}
							/>
						</UniqueField>
						<UniqueField>
							<SelectFormField
								name={"zone"}
								label={"Selectionnez une zone"}
								register={register}
								listItems={zonesList}
								defaultValue={filters?.zone ?? ""}
								disabled={!zonesList}
							/>
						</UniqueField>
					</>
				)}
				{/* <UniqueField>
					<SelectFormField
						name={"mission_dates"}
						label={"Selectionnez une période"}
						register={register}
						listItems={selectValuesForDates}
						defaultValue={""}
					/>
				</UniqueField> */}
			</Box>
			<FormButtons
				onClickReset={() => {
					reset(defaultFiltersValues);
					handleFiltersUpdate({});
					handleClose();
				}}
				onClickSubmit={handleSubmit(onSubmit)}
			/>
		</Box>
	);
}

const styles = {
	formContainer: {
		padding: "10px",
		display: "flex",
		flexDirection: "column",
		justifyContent: "space-between",
		alignContent: "center",
		width: "100%",
	},
	inputFormContainer: {
		width: "100%",
		display: "flex",
		flexDirection: "column",
		paddingBottom: "5px",
	},
};

export default FilterMissionsForm;
