import { Scheduler, useScheduler } from "@aldabil/react-scheduler";
import "date-fns";
import { useCallback, useEffect, useState } from "react";
import { missionColors } from "../../../style/missionsColors";
import { useNavigate } from "react-router-dom";
import { fr } from "date-fns/locale";
import { useCurrentProjectState } from "../../../store/currentProjectStore";
import AddMissionForm from "./AddMissionForm";
import FormHeader from "../../../components/molecules/forms/FormHeader";
import { Box } from "@mui/material";

const SchedulerMissions = ({ missions }) => {
  const [isLoading, setIsLoading] = useState(false);
  const { currentProject } = useCurrentProjectState();
  const onClickGoToSinglePage = (e) => {
    return navigate(`/projects/${currentProject?._id}/missions/${e.event_id}`);
  };
  const handleConfirm = async (event, action) => {
    if (action === "edit") {
      console.log("confirmed");
    } else if (action === "create") {
      console.log("created");
      console.log(event);
    }
    return event;
  };
  const navigate = useNavigate();

  const { setEvents } = useScheduler();

  const calendarEvents = useCallback((events) => {
    const res = [];
    let colorIndex = 0;
    for (let i = 0; i < events.length; i++) {
      const obj = {
        event_id: events[i]._id,
        title: events[i].name,
        color: missionColors[colorIndex],
        start: new Date(events[i].start_date),
        end: new Date(events[i].end_date),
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

  useEffect(() => {
    setIsLoading(true);
    setEvents(calendarEvents(missions));
    setIsLoading(false);
  }, [missions]);

  return (
    <Scheduler
      height={500}
      loading={isLoading}
      deletable={false}
      draggable={true}
      customEditor={(scheduler) => (
        <Box component={"div"} sx={styles.formCreate}>
          <FormHeader
            title={"Ajouter une mission"}
            handleClose={scheduler.close}
          />
          <AddMissionForm scheduler={scheduler} />
        </Box>
      )}
      locale={fr}
      onConfirm={(event, action) => handleConfirm(event, action)}
      onEventClick={(event) => onClickGoToSinglePage(event)}
      fields={[
        {
          name: "Description",
          type: "input",
          config: { label: "Description" },
        },
        {},
      ]}
      hourFormat={"24"}
      translations={{
        navigation: {
          month: "Mois",
          week: "Semaine",
          day: "Jour",
          today: "Aujourd'hui",
        },
        form: {
          addTitle: "Ajouter un évènement",
          editTitle: "Modifier un évènement",
          confirm: "Valider",
          delete: "Supprimer",
          cancel: "Annuler",
        },
        event: {
          title: "Titre",
          start: "Début",
          end: "Fin",
          allDay: "Toute la journée",
        },
        moreEvents: "Voir plus...",
        loading: "Loading...",
      }}
    />
  );
};

const styles = {
  formCreate: {
    padding: "20px",
  },
};

export default SchedulerMissions;
