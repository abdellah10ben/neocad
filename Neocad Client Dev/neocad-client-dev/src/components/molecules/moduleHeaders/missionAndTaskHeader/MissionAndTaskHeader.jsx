import MissionAndTaskHeaderView from "./MissionAndTaskHeader.View";
import { useEffect, useState } from "react";

const MissionAndTaskHeader = ({
  handleOpenPopOverAddForm,
  setFilters,
  categoriesList,
  setCategoriesList,
  title,
  entity,
}) => {
  //values for the select filter date
  const selectValuesForDates = [
    { _id: 1, value: 1, name: "Toutes les dates" },
    {
      _id: 2,
      value: 2,
      name: "Aujourd'hui",
    },
    { value: 3, _id: 3, name: "Cette semaine" },
    { _id: 4, value: 4, name: "Ce mois" },
  ];

  //function to add an all categories to the select values for categories filter
  const getSelectValuesForCategories = (categoriesList) => {
    return [{ _id: 0, name: "Toutes catégories" }, ...categoriesList];
  };
  //hook for the select values of the category filter
  const [selectValuesForCategories, setSelectValuesForCategories] = useState(
    []
  );
  //triggered when categories list change and render the select values list for the category filter
  useEffect(() => {
    if (categoriesList.length > 0) {
      setSelectValuesForCategories(
        getSelectValuesForCategories(categoriesList)
      );
    }
  }, [categoriesList]);

  //hooks for the label of the chosen filter
  const [dateFilter, setDateFilter] = useState(selectValuesForDates[0]);
  const [categoryFilter, setCategoryFilter] = useState(null);

  return (
    <MissionAndTaskHeaderView
      handleOpenPopOverAddForm={handleOpenPopOverAddForm}
      dateFilter={dateFilter}
      setDateFilter={setDateFilter}
      selectValuesForDates={selectValuesForDates}
      setFilters={setFilters}
      categoriesList={categoriesList}
      setCategoriesList={setCategoriesList}
      categoryFilter={categoryFilter}
      setCategoryFilter={setCategoryFilter}
      selectValuesForCategories={selectValuesForCategories}
      title={title}
      entity={entity}
    />
  );
};

export default MissionAndTaskHeader;
