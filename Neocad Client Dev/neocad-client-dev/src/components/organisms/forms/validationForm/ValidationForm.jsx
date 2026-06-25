import ValidationFormView from "./ValidationForm.View";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateOneTask } from "../../../../api/taskServices";
import { toast } from "react-toastify";

const ValidationForm = ({ task, handleClose }) => {
  const [filesUploaded, setFilesUploaded] = useState(null);
  const { register, handleSubmit } = useForm();
  const queryClient = useQueryClient();
  const { mutate: mutateTask } = useMutation({
    mutationFn: (data) => updateOneTask(data, task?._id),
    onSuccess: () => {
      queryClient.invalidateQueries(["tasks", task?._id]);
      handleClose();
      return toast.success("Tâche complétée");
    },
  });
  const onSubmit = (e) => {
    e.files = filesUploaded;
    try {
      mutateTask({ is_completed: true });
    } catch (e) {
      console.error(e);
    }
  };
  return (
    <ValidationFormView
      filesUploaded={filesUploaded}
      setFilesUploaded={setFilesUploaded}
      register={register}
      handleSubmit={handleSubmit}
      onSubmit={onSubmit}
    />
  );
};

export default ValidationForm;
