import { Grid } from "@mui/material";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import AddButton from "../../../components/atoms/buttons/AddButton";
import FilterButton from "../../../components/atoms/buttons/FilterButton";
import Loader from "../../../components/atoms/icons/Loader";
import Subtitle from "../../../components/atoms/typographies/Subtitle";
import MissionCard from "./MissionCard";
import FormHeader from "../../../components/molecules/forms/FormHeader";
import { useToggle } from "../../../hooks/useToggle";
import { useUserMissions } from "../../../hooks/useUserMissions";
import ClassicContainer from "../../../layouts/containers/ClassicContainer";
import CustomModal from "../../../layouts/containers/CustomModal";
import FullPageHeader from "../../../layouts/containers/FullPageHeader";
import CardsDisplayWrapper from "../../../layouts/wrappers/CardsDisplayWrapper";
import ModuleDashboardLayer from "../../../layouts/wrappers/ModuleDashboardLayer";
import { useCurrentUserState } from "../../../store/currentUserStore";
import { filterMissions } from "../utils/filterMissions";
import AddMissionForm from "./AddMissionForm";
import FilterMissionsForm from "./FilterMissionsForm";
import SwitchCalendarCardButton from "../../../components/molecules/tools/SwitchCalendarCardButton";
import MissionsSchedulerDisplay from "./scheduler/MissionsSchedulerDisplay";

function MissionsDisplay() {
  // current user state
  const { currentUser } = useCurrentUserState();
  // new mission modal state
  const [isOpenFormModal, setIsOpenFormModal] = useToggle();
  // filter modal state
  const [isOpenFilterModal, setIsOpenFilterModal] = useToggle();

  // get query params
  let [searchParams] = useSearchParams();
  const isNewMission = searchParams.get("new-mission");

  // filters state
  const [filters, setFilters] = useState(null);

  const handleFiltersUpdate = (newFilters) => {
    setFilters(newFilters);
  };
  //save in local storage the preferred view
  const LSCalendarView =
    Boolean(JSON.parse(localStorage.getItem("currentCalendarView"))) || false;
  const [calendarView, setCalendarView] = useState(LSCalendarView);
  const handleCalendarView = (boolean) => {
    localStorage.setItem("currentCalendarView", JSON.stringify(boolean));
    setCalendarView(boolean);
  };

  // get user missions
  const { missions, isLoading: isLoadingMissions } = useUserMissions();
  if (isLoadingMissions) return <Loader />;

  const filteredMissions = filters
    ? filterMissions(missions, filters)
    : missions;

  if (!isOpenFormModal && isNewMission) setIsOpenFormModal();

  return (
    <>
      <FullPageHeader
        title={"Mes missions"}
        tools={
          <>
            <SwitchCalendarCardButton
              calendarView={calendarView}
              handleCalendarView={handleCalendarView}
            />
            <FilterButton withLabel="Filtrer" onClick={setIsOpenFilterModal} />
            <AddButton
              withLabel="Nouvelle mission"
              onClick={setIsOpenFormModal}
            />
          </>
        }
      />
      <ModuleDashboardLayer
        body={
          filteredMissions.length > 0 ? (
            calendarView ? (
              <MissionsSchedulerDisplay missions={filteredMissions} />
            ) : (
              <CardsDisplayWrapper
                cards={filteredMissions?.map((mission, index) => (
                  <Grid item key={`${mission._id}-${index}`}>
                    <MissionCard
                      index={index}
                      mission={mission}
                      categoriesList={[]}
                    />
                  </Grid>
                ))}
                numberPerRow={3}
              />
            )
          ) : (
            <ClassicContainer variant="classic">
              <Subtitle
                child={
                  filters && filteredMissions.length === 0
                    ? "Aucune mission ne correspond à votre recherche"
                    : "Ajouter votre première mission..."
                }
              />
            </ClassicContainer>
          )
        }
      />
      {
        <CustomModal
          handleClose={setIsOpenFilterModal}
          open={isOpenFilterModal}
        >
          <FormHeader
            title={"Filtrer les missions"}
            handleClose={setIsOpenFilterModal}
          />
          <FilterMissionsForm
            handleClose={setIsOpenFilterModal}
            filters={filters}
            handleFiltersUpdate={handleFiltersUpdate}
          />
        </CustomModal>
      }
      {currentUser?.role?.position <= 2 ? (
        <CustomModal handleClose={setIsOpenFormModal} open={isOpenFormModal}>
          <FormHeader
            title={"Ajouter une nouvelle mission"}
            handleClose={setIsOpenFormModal}
          />
          <AddMissionForm handleClose={setIsOpenFormModal} />
        </CustomModal>
      ) : null}
    </>
  );
}

export default MissionsDisplay;
