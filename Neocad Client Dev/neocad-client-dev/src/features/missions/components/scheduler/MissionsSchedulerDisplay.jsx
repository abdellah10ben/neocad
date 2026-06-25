import "./missionsSchedulerDisplay.css";
import {
  ScheduleComponent,
  Day,
  Week,
  WorkWeek,
  Month,
  Agenda,
  Inject,
  ViewsDirective,
  ViewDirective,
  DragAndDrop,
} from "@syncfusion/ej2-react-schedule";
import { L10n } from "@syncfusion/ej2-base";
import { useCallback, useState } from "react";
import { missionColors } from "../../../../style/missionsColors";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateOneMission } from "../../../../api/missionServices";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useCurrentProjectState } from "../../../../store/currentProjectStore";
import CustomModal from "../../../../layouts/containers/CustomModal";
import AddMissionForm from "../AddMissionForm";
import { useToggle } from "../../../../hooks/useToggle";
import FormHeader from "../../../../components/molecules/forms/FormHeader";

//TODO apply french dates

L10n.load({
  en: {
    schedule: {
      day: "Jour",
      week: "Semaine",
      month: "Mois",
      workWeek: "Jours ouvrables",
      today: "Aujourd'hui",
      noEvents: "Pas d'évènements",
      saveButton: "Ajouter",
      cancelButton: "Annuler",
      deleteButton: "Supprimer",
      newEvent: "Ajouter une mission",
    },
  },
});

const MissionsSchedulerDisplay = ({ missions }) => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useToggle(false);
  const { currentProject } = useCurrentProjectState();
  const [dataForAddMissionForm, setDataForAddMissionForm] = useState(null);
  const calendarEvents = useCallback((events) => {
    const res = [];
    let colorIndex = 0;
    for (let i = 0; i < events.length; i++) {
      const obj = {
        Id: events[i]._id,
        Subject: events[i].name,
        StartTime: new Date(events[i].start_date),
        EndTime: new Date(events[i].end_date),
        CategoryColor: missionColors[colorIndex],
      };
      if (colorIndex < 8) {
        colorIndex++;
      } else {
        colorIndex = 0;
      }
      res.push(obj);
    }
    return res;
  }, []);
  let data = calendarEvents(missions);
  let scheduleObj;
  const eventSettings = { dataSource: data };
  function onEventRendered(args) {
    applyCategoryColor(args, scheduleObj.currentView);
  }
  function applyCategoryColor(args, currentView) {
    let categoryColor = args.data.CategoryColor;
    if (!args.element || !categoryColor) {
      return;
    }
    if (currentView === "Agenda") {
      args.element.firstChild.style.borderLeftColor = categoryColor;
    } else {
      args.element.style.backgroundColor = categoryColor;
    }
  }
  const queryClient = useQueryClient();
  const { mutate: mutateMission } = useMutation({
    mutationFn: (data) => updateOneMission(data, data._id),
    onSuccess: () => queryClient.invalidateQueries(["missions"]),
  });
  const onDragAndDropEdit = async (args) => {
    let formattedData = {
      _id: args.data.Id,
      start_date: args.data.StartTime,
      end_date: args.data.EndTime,
    };
    try {
      mutateMission(formattedData, formattedData._id);
      return toast.success("Mission mise à jour");
    } catch (e) {
      console.error(e);
    }
  };
  function onPopupOpen(args) {
    if (args.type === "Editor" && !!args.data.Id) {
      args.cancel = true;
      return navigate(
        `/projects/${currentProject?._id}/missions/${args.data.Id}`
      );
    }
    if (
      (args.type === "Editor" && !args.data.Id && !args.data.IsAllDay) ||
      (args.type === "QuickInfo" && !args.data.Id && !args.data.IsAllDay)
    ) {
      args.cancel = true;
      setIsOpen(true);
      setDataForAddMissionForm(args.data);
    }
    if (
      (args.type === "Editor" && !args.data.Id && args.data.IsAllDay) ||
      (args.type === "QuickInfo" && !args.data.Id && args.data.IsAllDay)
    ) {
      args.cancel = true;
    }
  }

  return (
    <>
      <ScheduleComponent
        height="75vh"
        dateFormat="dd/MM/yyyy"
        eventSettings={eventSettings}
        firstDayOfWeek={1}
        locale="en"
        eventRendered={onEventRendered}
        ref={(schedule) => (scheduleObj = schedule)}
        dragStop={onDragAndDropEdit}
        popupOpen={onPopupOpen}
      >
        <ViewsDirective>
          <ViewDirective option="Day" />
          <ViewDirective option="Week" startHour="05:00" />
          <ViewDirective option="WorkWeek" startHour="07:00" />
          <ViewDirective option="Month" />
        </ViewsDirective>
        <Inject services={[Day, Week, WorkWeek, Month, Agenda, DragAndDrop]} />
      </ScheduleComponent>
      <CustomModal handleClose={setIsOpen} open={isOpen}>
        <FormHeader
          handleClose={setIsOpen}
          title={"Ajouter une nouvelle mission"}
        />
        <AddMissionForm
          handleClose={setIsOpen}
          scheduler={dataForAddMissionForm}
        />
      </CustomModal>
    </>
  );
};

export default MissionsSchedulerDisplay;
