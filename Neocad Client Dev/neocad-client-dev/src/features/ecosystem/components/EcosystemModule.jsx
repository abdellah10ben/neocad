import { useState } from "react";
import { useToggle } from "../../../hooks/useToggle";
import DataGrid from "../../../components/molecules/dataGrid/DataGrid";
import { useCurrentUserState } from "../../../store/currentUserStore";
import TextButton from "../../../components/atoms/buttons/TextButton";
import AddButton from "../../../components/atoms/buttons/AddButton";
import DataVizualizator from "../../../layouts/wrappers/DataVizualizator";
import ModuleHeaderWrapper from "../../../layouts/wrappers/ModuleHeaderWrapper";
import Tabs from "../../../components/molecules/tabs/tabsWithComponents/Tabs";
import CustomModal from "../../../layouts/containers/CustomModal";
import FormHeader from "../../../components/molecules/forms/FormHeader";
import CompanyForm from "./CompanyForm";
import CollaboratorForm from "./CollaboratorForm";
import { useAllUsers } from "../../../hooks/useAllUsers";
import { useAllCompanies } from "../../../hooks/useAllCompanies";
import UploadWithCSVButton from "./UploadWithCSVButton";

const EcosystemModule = () => {
	const { currentUser } = useCurrentUserState();
	const [openForm, setOpenForm] = useToggle(false);
	// hook for companies list
	const { companies: companiesList, isLoading: isLoadingCompanies } = useAllCompanies();
	// hook for the collaborators list
	const { users: collaboratorsList, isLoading: isLoadingUsers } = useAllUsers();

	//components props for the tab label and its component
	const components = [
		{
			title: "Entreprises",
			component: <DataGrid dataList={companiesList} module={"companies"} />,
		},
		{
			title: "Collaborateurs",
			component: <DataGrid dataList={collaboratorsList} module={"collaborators"} />,
		},
	];
	//hook for the index value of the selected tab to render the right component and the right form
	const [indexValue, setIndexValue] = useState(0);

	const addButtonChoice = () => {
		if (currentUser?.role) {
			if (currentUser.role?.position <= 2) {
				if (companiesList?.length < 1 && indexValue === 0) {
					return (
						<TextButton onClick={setOpenForm} type={"button"}>
							Ajouter une première entreprise à votre écosystème ici <AddButton />
						</TextButton>
					);
				} else if (collaboratorsList?.length < 1 && indexValue === 1) {
					return (
						<TextButton onClick={setOpenForm} type={"button"}>
							Ajouter un premier collaborateur à votre écosystème ici <AddButton />
						</TextButton>
					);
				}
			}
			return (
				<>
					<UploadWithCSVButton entity={indexValue === 0 ? "companies" : "users"} />
					<AddButton onClick={setOpenForm} withLabel="Ajouter" />
				</>
			);
		}
		return null;
	};

	return (
		<>
			<DataVizualizator
				isDataLoading={isLoadingCompanies && isLoadingUsers}
				header={<ModuleHeaderWrapper title={"Mon écosystème"} tools={addButtonChoice()} />}
				dataGrid={<Tabs indexValue={indexValue} setIndexValue={setIndexValue} components={components} />}
			/>
			<CustomModal handleClose={setOpenForm} open={openForm}>
				<FormHeader
					title={indexValue === 0 ? "Ajouter une nouvelle entreprise" : "Ajouter un nouveau collaborateur"}
					handleClose={setOpenForm}
				/>
				{indexValue === 0 ? <CompanyForm handleClose={setOpenForm} /> : <CollaboratorForm handleClose={setOpenForm} />}
			</CustomModal>
		</>
	);
};

export default EcosystemModule;
