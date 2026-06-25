import AddButton from "../../../../../../neocad-client/src/components/atoms/buttons/AddButton";
import ModuleHeaderWrapper from "../../../../layouts/wrappers/ModuleHeaderWrapper";
import React, { useState } from "react";
import { Box, ButtonGroup } from "@mui/material";
import SelectFilterButton from "../../../../../../neocad-client/src/components/atoms/buttons/SelectFilterButton";
import QueryBuilderIcon from "@mui/icons-material/QueryBuilder";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import FormHeader from "../../forms/FormHeader";
import CustomModal from "../../../../layouts/containers/CustomModal";
import CategoryMissionForm from "../../../../features/missions/components/categoryMissionForm/CategoryMissionForm";
import { useUserInfos } from "../../../stores/UserInfosContext";

const styles = {
  toolBox: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    width: "500px",
    justifyContent: "space-between",
  },
};

const MissionAndTaskHeaderView = ({
  handleOpenPopOverAddForm,
  dateFilter,
  setDateFilter,
  selectValuesForDates,
  setFilters,
  categoriesList,
  setCategoriesList,
  categoryFilter,
  setCategoryFilter,
  selectValuesForCategories,
  title,
  entity,
}) => {
  //user context
  const { userInfos } = useUserInfos();

  //menu anchor for dates filter
  const [anchorElDates, setAnchorElDates] = useState(null);
  const openDates = Boolean(anchorElDates);
  const handleCloseMenuDates = () => {
    setAnchorElDates(null);
  };
  const onClickDates = (e) => {
    handleCloseMenuDates();
    setDateFilter(e);
    setFilters((current) => ({ ...current, date: e.value }));
  };

  //menu anchor for category filter
  const [anchorElCategory, setAnchorElCategory] = useState(null);
  const openCategories = Boolean(anchorElCategory);
  const handleCloseMenuCategory = () => {
    setAnchorElCategory(null);
  };
  const onClickCategory = (e) => {
    handleCloseMenuCategory();
    setCategoryFilter(e);
    setFilters((current) => ({ ...current, category: e._id }));
  };

  //hook for popover add new mission category
  const [openPopOverCategory, setOpenPopOverCategory] = useState(false);
  const handleOpenPopOverCategory = () => setOpenPopOverCategory(true);
  const handleClosePopOverCategory = () => setOpenPopOverCategory(false);

  return (
    <>
      <ModuleHeaderWrapper
        title={title}
        tools={
          <Box component="div" sx={styles.toolBox}>
            <ButtonGroup>
              <SelectFilterButton
                listItems={selectValuesForCategories}
                onClick={onClickCategory}
                icon={<LocalOfferIcon fontSize={"small"} />}
                anchorEl={anchorElCategory}
                setAnchorEl={setAnchorElCategory}
                handleCloseMenu={handleCloseMenuCategory}
                open={openCategories}
                id={"category"}
                errorMessage={"Pas de catégorie"}
              >
                {categoryFilter ? categoryFilter.name : "Catégories"}
              </SelectFilterButton>

              <AddButton onClick={handleOpenPopOverCategory} />

              <CustomModal
                child={
                  <>
                    <FormHeader
                      title={"Ajouter une nouvelle catégorie"}
                      handleClose={handleClosePopOverCategory}
                    />
                    <br />
                    <CategoryMissionForm
                      categoriesList={categoriesList}
                      setCategoriesList={setCategoriesList}
                      handleCloseMenuCategory={handleCloseMenuCategory}
                      entity={entity}
                    />
                  </>
                }
                handleClose={handleClosePopOverCategory}
                open={openPopOverCategory}
              />
            </ButtonGroup>
            <SelectFilterButton
              listItems={selectValuesForDates}
              onClick={onClickDates}
              icon={<QueryBuilderIcon fontSize={"small"} />}
              anchorEl={anchorElDates}
              setAnchorEl={setAnchorElDates}
              handleCloseMenu={handleCloseMenuDates}
              open={openDates}
              id={"date"}
            >
              {dateFilter ? dateFilter.name : "Date"}
            </SelectFilterButton>
            {userInfos.role?.position <= 2 || title === "Mes tâches" ? (
              <AddButton onClick={handleOpenPopOverAddForm} />
            ) : null}
          </Box>
        }
      />
    </>
  );
};

export default MissionAndTaskHeaderView;
