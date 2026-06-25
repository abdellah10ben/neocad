import SelectFormField from "../../atoms/formFields/Select";
import TwoFieldsRow from "../../../layouts/containers/TwoFieldsRow";

const LevelZoneForm = ({
  levelsList,
  register,
  setLevelSelected,
  zonesList,
  defaultValueLevel,
  defaultValueZone,
}) => {
  return (
    <TwoFieldsRow
      firstChild={
        <SelectFormField
          name={"level"}
          register={register}
          listItems={levelsList}
          label={"Niveau"}
          defaultValue={defaultValueLevel ? defaultValueLevel : ""}
          setState={(e) => setLevelSelected(e.target.value)}
          required
        />
      }
      secondChild={
        <SelectFormField
          name={"zone"}
          register={register}
          listItems={zonesList}
          label={"Zone"}
          defaultValue={defaultValueZone ? defaultValueZone : ""}
          disabled={!zonesList?.length > 0}
          required
        />
      }
    />
  );
};

export default LevelZoneForm;
