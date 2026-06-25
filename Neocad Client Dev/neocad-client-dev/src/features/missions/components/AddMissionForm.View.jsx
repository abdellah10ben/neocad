import { Box, Typography } from "@mui/material";
import DatePicker from "../../../components/atoms/formFields/DatePicker";
import RadioButtonGroup from "../../../components/atoms/formFields/RadioButtonGroup";
import SelectFormField from "../../../components/atoms/formFields/Select";
import TextInput from "../../../components/atoms/formFields/TextInput";
import FormButtons from "../../../components/molecules/forms/FormButtons";
import LevelZoneForm from "../../../components/molecules/forms/LevelZoneForm";
import TwoFieldsRow from "../../../layouts/containers/TwoFieldsRow";
import UniqueField from "../../../layouts/containers/UniqueField";
import SelectMultiple from "../../../components/atoms/formFields/SelectMultiple";
import { useState } from "react";

const AddMissionFormView = ({
  register,
  reset,
  defaultNewMissionValues,
  handleSubmit,
  control,
  onSubmit,
  currentProject,
  isProjectReady,
  isSubmitting,
  prioritiesList,
  categoriesList,
  setLevelSelected,
  zonesList,
  levelsList,
  setSelectedCompaniesOptions,
  setSelectedUsersOptions,
}) => {
  const [key, setKey] = useState(false);
  return (
    <Box component="div" sx={styles.formContainer}>
      <Box component="div" sx={styles.inputFormContainer}>
        {!isProjectReady ? (
          <Typography color="error" sx={{ mb: 2 }}>
            Chargement du chantier en cours...
          </Typography>
        ) : null}
        <UniqueField>
          <TextInput
            register={register}
            label={"Nom"}
            placeholder={"Voilage béton"}
            name={"name"}
            required={true}
          />
        </UniqueField>
        <UniqueField>
          <TextInput
            register={register}
            label={"Description"}
            placeholder={"Contrôle niveau du voilage béton"}
            name={"description"}
          />
        </UniqueField>
        <LevelZoneForm
          register={register}
          setLevelSelected={setLevelSelected}
          zonesList={zonesList}
          levelsList={levelsList}
          defaultValueZone={defaultNewMissionValues.zone}
          defaultValueLevel={defaultNewMissionValues.level}
        />
        <UniqueField>
          <SelectFormField
            name={"mission_manager"}
            label={"Assigner un manager de mission"}
            register={register}
            listItems={currentProject?.participant_users}
            defaultValue={defaultNewMissionValues.mission_manager}
            disabled={!currentProject?.participant_users[0]}
            required
          />
        </UniqueField>
        <UniqueField>
          <SelectMultiple
            listItems={currentProject?.participant_companies}
            label="Assigner des entreprises"
            setSelectedOptions={setSelectedCompaniesOptions}
            noOptionsText={"Pas d'entreprise à assigner"}
            defaultValue={defaultNewMissionValues.assigned_to_companies}
            key={key}
          />
        </UniqueField>
        <UniqueField>
          <SelectMultiple
            listItems={currentProject?.participant_users}
            label="Assigner des collaborateurs"
            setSelectedOptions={setSelectedUsersOptions}
            noOptionsText={"Pas de collaborateur à assigner"}
            defaultValue={defaultNewMissionValues.assigned_to_users}
            key={key}
          />
        </UniqueField>
        <TwoFieldsRow
          firstChild={
            <DatePicker
              register={register}
              label={"Début"}
              name={"start_date"}
              defaultValue={defaultNewMissionValues.start_date}
            />
          }
          secondChild={
            <DatePicker
              register={register}
              label={"Fin"}
              name={"end_date"}
              defaultValue={defaultNewMissionValues.end_date}
            />
          }
        />
        <UniqueField>
          <SelectFormField
            name={"mission_category"}
            label={"Catégorie de la mission"}
            register={register}
            listItems={categoriesList}
            defaultValue={defaultNewMissionValues.mission_category}
            disabled={!categoriesList[0]}
            required
          />
        </UniqueField>
        <UniqueField>
          <Typography>Niveau de priorité :</Typography>
          <RadioButtonGroup
            control={control}
            list={prioritiesList}
            name={"priority_id"}
          />
        </UniqueField>
      </Box>
      <FormButtons
        onClickReset={() => {
          setKey(!key);
          reset(defaultNewMissionValues);
          setSelectedUsersOptions([]);
          setSelectedCompaniesOptions([]);
        }}
        onClickSubmit={handleSubmit(onSubmit)}
        disabled={!isProjectReady || isSubmitting}
      />
    </Box>
  );
};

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

export default AddMissionFormView;
