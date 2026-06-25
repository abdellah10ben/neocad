import { Typography } from "@mui/material";
import DatePicker from "../../../components/atoms/formFields/DatePicker";
import RadioButtonGroup from "../../../components/atoms/formFields/RadioButtonGroup";
import SelectFormField from "../../../components/atoms/formFields/Select";
import TextInput from "../../../components/atoms/formFields/TextInput";
import FormButtons from "../../../components/molecules/forms/FormButtons";
import TwoFieldsRow from "../../../layouts/containers/TwoFieldsRow";
import UniqueField from "../../../layouts/containers/UniqueField";
import SelectMultiple from "../../../components/atoms/formFields/SelectMultiple";
import { useState } from "react";

const AddTaskFormView = ({
  register,
  defaultValuesTask,
  reset,
  handleSubmit,
  onSubmit,
  control,
  mission,
  missionsList,
  prioritiesList,
  setSelectedUsersOptions,
  formsList,
  setSelectedCompaniesOptions,
}) => {
  const [key, setKey] = useState(false);
  return (
    <>
      <UniqueField>
        <TextInput
          register={register}
          name={"name"}
          placeholder={"Réception béton"}
          label={"Nom"}
          required
          id={"name-task"}
        />
      </UniqueField>
      <UniqueField>
        <TextInput
          register={register}
          name={"description"}
          placeholder={"Contrôle à la réception des matériaux"}
          label={"Description"}
          id={"description-task"}
        />
      </UniqueField>
      {!mission ? (
        <UniqueField>
          <SelectFormField
            register={register}
            name="mission_id"
            label={"Mission"}
            listItems={missionsList}
            defaultValue={""}
            required
          />
        </UniqueField>
      ) : null}
      <TwoFieldsRow
        firstChild={
          <DatePicker register={register} label={"Début"} name={"start_date"} />
        }
        secondChild={
          <DatePicker register={register} label={"Fin"} name={"end_date"} />
        }
      />
      {mission ? (
        <UniqueField>
          <SelectMultiple
            listItems={mission.assigned_to_companies}
            label={"Assigner à des entreprises"}
            noOptionsText={"Pas d'entreprise dans la mission"}
            key={key}
            setSelectedOptions={setSelectedCompaniesOptions}
          />
        </UniqueField>
      ) : null}
      {mission ? (
        <UniqueField>
          <SelectMultiple
            listItems={mission.assigned_to_users}
            label={"Assigner à des collaborateurs"}
            noOptionsText={"Pas de collaborateurs dans la mission"}
            key={key}
            setSelectedOptions={setSelectedUsersOptions}
          />
        </UniqueField>
      ) : null}
      <UniqueField>
        <SelectFormField
          register={register}
          name="template_id"
          label={"Formulaire à remplir"}
          listItems={formsList}
          defaultValue={""}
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
      <FormButtons
        onClickReset={() => {
          setKey(!key);
          reset(defaultValuesTask);
          setSelectedUsersOptions([]);
          setSelectedCompaniesOptions([]);
        }}
        onClickSubmit={handleSubmit(onSubmit)}
      />
    </>
  );
};

export default AddTaskFormView;
