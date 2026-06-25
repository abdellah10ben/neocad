import { getDateFromTimeStamps } from "./date";
import CompanyDetails from "../features/ecosystem/components/CompanyDetails";
import ValidateCompany from "../features/ecosystem/components/ValidateCompany";

//define rows depending on which module the data will be displayed
export function getFormattedRows(data, module) {
	if (!data) return [];
	let rows = [];
	switch (module) {
		case "prospects":
			for (let i = 0; i < data.length; i++) {
				const object = {
					id: i + 1,
					firstname: data[i].firstname,
					lastname: data[i].lastname,
					email: data[i].email,
					phone: data[i].phone,
					companyname: data[i].companyname,
					access: data[i].access[0] ? data[i].access?.map((e) => e.name).join(", ") : null,
					status: data[i].isActive ? "Actif" : "Inactif",
				};
				rows.push(object);
			}
			return rows;
		case "collaboratorsNeocad":
			for (let i = 0; i < data.length; i++) {
				const object = {
					id: i + 1,
					firstname: data[i].firstname,
					lastname: data[i].lastname,
					email: data[i].email,
				};
				rows.push(object);
			}
			return rows;
		case "companies":
			for (let i = 0; i < data.length; i++) {
				const object = {
					id: i + 1,
					identifier: data[i]._id,
					name: data[i].name,
					siret: data[i].siret,
					business_sector: data[i].business_sector?.name,
					administrator: data[i].administrator
						? `${data[i].administrator?.firstname} ${data[i].administrator?.lastname}`
						: null,
					company_type: data[i].company_type?.name,
					access: data[i].access?.map((element) => element.name).join(", "),
					status: data[i].status === "isActive" ? "Actif" : "Inactif",
					parent_company: data[i].parent_company?.name,
					createdAt: getDateFromTimeStamps(data[i].createdAt),
					postal_code: data[i].postal_code,
					has_been_validated: data[i].has_been_validated,
					is_valid_company: data[i].is_valid_company,
				};
				rows.push(object);
			}
			return rows;
		case "collaborators":
			for (let i = 0; i < data.length; i++) {
				const object = {
					id: i + 1,
					firstname: data[i].firstname,
					lastname: data[i].lastname,
					email: data[i].email,
					status: data[i].status === "isActive" ? "Actif" : "Inactif",
					createdAt: getDateFromTimeStamps(data[i].createdAt),
				};
				rows.push(object);
			}
			return rows;
		case "projects":
			for (let i = 0; i < data.length; i++) {
				const object = {
					id: i + 1,
					name: data[i].name,
					address: data[i].address,
					description: data[i].description,
					createdAt: getDateFromTimeStamps(data[i].createdAt),
					start_date: getDateFromTimeStamps(data[i].start_date),
					end_date: getDateFromTimeStamps(data[i].end_date),
				};
				rows.push(object);
			}
			return rows;
		case "reminder":
			for (let i = 0; i < data.length; i++) {
				const object = {
					id: i + 1,
					zone: data[i].zone,
					ouvrage: data[i].ouvrage,
					date: data[i].date,
				};
				rows.push(object);
			}
			return rows;
		case "tasks":
			for (let i = 0; i < data.length; i++) {
				const object = {
					id: i + 1,
					name: data[i].name,
					description: data[i].description,
					level: data[i].level?.name,
					zone: data[i].zone?.name,
				};
				rows.push(object);
			}
			return rows;
		case "files":
			for (let i = 0; i < data.length; i++) {
				const docFilters = data[i]?.filters;
				const object = {
					id: data[i]._id,
					name: data[i].name,
					typeOfFile: data[i].name.split(".")[1].toUpperCase(),
					upload_by: docFilters.emitter
						? `${docFilters.emitter.firstname} ${docFilters.emitter.lastname}`
						: null,
					createdAt: getDateFromTimeStamps(data[i].createdAt),
					updatedAt: getDateFromTimeStamps(data[i].updatedAt),
					emitter: docFilters.emitter
						? `${docFilters.emitter.firstname} ${docFilters.emitter.lastname}`
						: null,
					category: docFilters.document_category?.name,
					level: docFilters.level?.name,
					zone: docFilters.zone?.name,
					phase: docFilters.phase?.name,
					lot: docFilters.lot?.name,
					link: data[i].file_url,
					indice: data[i].indice,
					versions:
						data[i].versions?.map((v) => ({
							id: v._id,
							name: v.name,
							typeOfFile: v.name.split(".")[1].toUpperCase(),
							indice: v.indice,
							upload_by: v.emitter ? `${v.emitter.firstname} ${v.emitter.lastname}` : null,
							createdAt: getDateFromTimeStamps(v.createdAt),
							link: v.file_url,
						})) || [],
				};
				rows.push(object);
			}
			return rows;
		default:
			return rows;
	}
}

//define columns depending on which module the data will be displayed
export function getFormattedColumns(data, module) {
	switch (module) {
		case "prospects":
			return [
				{ field: "id", headerName: "ID", width: 50 },
				{ field: "lastname", headerName: "Nom", width: 150 },
				{ field: "firstname", headerName: "Prénom" },
				{ field: "email", headerName: "Email", width: 200 },
				{ field: "phone", headerName: "Téléphone" },
				{ field: "companyname", headerName: "Entreprise", width: 160 },
				{ field: "access", headerName: "Modules", width: 220 },
				{ field: "status", headerName: "Status", width: 75 },
			];
		case "collaboratorsNeocad":
			return [
				{ field: "id", headerName: "ID", width: 50 },
				{ field: "lastname", headerName: "Nom", width: 150 },
				{ field: "firstname", headerName: "Prénom" },
				{ field: "email", headerName: "Email", width: 200 },
			];
		case "companies":
			return [
				{ field: "id", headerName: "ID", width: 50 },
				{ field: "name", headerName: "Nom", width: 150 },
				{ field: "siret", headerName: "Siret", width: 150 },
				{ field: "business_sector", headerName: "Secteur", width: 80 },
				{ field: "company_type", headerName: "Type d'entreprise", width: 150 },
				{ field: "administrator", headerName: "Administrateur", width: 150 },
				{ field: "access", headerName: "Modules", width: 150 },
				{ field: "status", headerName: "Status", width: 60 },
				{ field: "parent_company", headerName: "Compagnie Parent", width: 150 },
				{ field: "createdAt", headerName: "Ajoutée le", width: 95 },
				{
					field: "seeMore",
					renderCell: (cellValues) => {
						return <CompanyDetails company={cellValues.row} />;
					},
					headerName: "Infos",
					width: 60,
				},
				{
					field: "validate",
					renderCell: (cellValues) => {
						return <ValidateCompany company={cellValues.row} />;
					},
					headerName: "Est vérifiée",
					width: 95,
				},
			];
		case "collaborators":
			return [
				{ field: "id", headerName: "ID", width: 50 },
				{ field: "lastname", headerName: "Nom", width: 150 },
				{ field: "firstname", headerName: "Prénom" },
				{ field: "email", headerName: "Email", width: 200 },
				{ field: "status", headerName: "Status", width: 60 },
				{ field: "createdAt", headerName: "Créé le", width: 95 },
			];
		case "projects":
			return [
				{ field: "id", headerName: "ID", width: 50 },
				{ field: "name", headerName: "Nom du Chantier", width: 200 },
				{ field: "address", headerName: "Adresse", width: 250 },
				{ field: "description", headerName: "Description", width: 200 },
				{ field: "createdAt", headerName: "Créé le", width: 95 },
				{ field: "start_date", headerName: "Débute le", width: 95 },
				{ field: "end_date", headerName: "Fini le", width: 95 },
			];
		case "reminder":
			return [
				{ field: "id", headerName: "ID", width: 50 },
				{ field: "zone", headerName: "Zone", width: 70 },
				{ field: "ouvrage", headerName: "Ouvrage", width: 270 },
				{ field: "date", headerName: "Date", width: 95 },
			];
		case "tasks":
			return [
				{ field: "id", headerName: "ID", width: 20 },
				{ field: "name", headerName: "Tâche", width: 120 },
				{ field: "description", headerName: "Description", width: 250 },
				{ field: "level", headerName: "Level", width: 50 },
				{ field: "zone", headerName: "Zone", width: 30 },
			];
		case "files":
			return [
				{ field: "id", headerName: "ID", width: 20 },
				{ field: "name", headerName: "Nom du fichier", width: 450 },
				{ field: "typeOfFile", headerName: "Type de fichier", width: 130 },
				{ field: "upload_by", headerName: "Ajouté par", width: 250 },
				{ field: "createdAt", headerName: "Ajouté le", width: 100 },
			];
		default:
			return [];
	}
}
