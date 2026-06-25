import DescriptionCardView from "./DescriptionCard.View";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { toast } from "react-toastify";

export const DescriptionCard = ({ state, mutation, moreInfo }) => {
  //hook for editing datas display
  const [editMode, setEditMode] = useState(false);

  // calls function for form
  const { register, handleSubmit } = useForm();

  // update datas on trigger and turn off the edit display mode
  const onSubmit = async (e) => {
    console.log(e);
    try {
      mutation(e);
      setEditMode(false);
      return toast.success("Informations modifié!");
    } catch (e) {
      console.error(e);
    }
  };
  return (
    <DescriptionCardView
      state={state}
      register={register}
      handleSubmit={handleSubmit}
      onSubmit={onSubmit}
      editMode={editMode}
      setEditMode={setEditMode}
      moreInfo={moreInfo}
    />
  );
};
