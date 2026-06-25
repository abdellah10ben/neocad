require("dotenv").config();

const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");

const { ObjectId } = mongoose.Types;

const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/neocad-testdb";
const demoPassword = "Admin75@";

function id() {
	return new ObjectId();
}

async function upsertOne(collection, filter, data) {
	const now = new Date();
	await collection.updateOne(
		filter,
		{
			$set: { ...data, updatedAt: now },
			$setOnInsert: { _id: data._id || id(), createdAt: now },
		},
		{ upsert: true }
	);
	return collection.findOne(filter);
}

async function upsertByName(db, collectionName, items) {
	const collection = db.collection(collectionName);
	const result = {};
	for (const item of items) {
		const doc = await upsertOne(collection, { name: item.name }, item);
		result[item.name] = doc;
	}
	return result;
}

function pickIds(docs) {
	return docs.filter(Boolean).map((doc) => doc._id);
}

async function main() {
	await mongoose.connect(uri);
	const db = mongoose.connection.db;
	const passwordHash = await bcrypt.hash(demoPassword, 10);

	const roles = await upsertByName(db, "roles", [
		{ name: "account_owner", description: "Proprietaire du compte", position: 1 },
		{ name: "account_admin", description: "Administrateur du compte", position: 2 },
		{ name: "account_member", description: "Membre du compte", position: 3 },
		{ name: "account_guest", description: "Invite lecture seule", position: 4 },
	]);

	const projectRoles = await upsertByName(db, "projectroles", [
		{ name: "admin", description: "Admin du chantier", position: 1 },
		{ name: "editor", description: "Edition chantier", position: 2 },
		{ name: "user", description: "Utilisateur chantier", position: 3 },
		{ name: "client", description: "Client chantier", position: 4 },
	]);

	await upsertByName(db, "neocadroles", [
		{ name: "neocad_owner", description: "Owner NeoCAD", position: 1 },
		{ name: "neocad_admin", description: "Admin NeoCAD", position: 2 },
		{ name: "neocad_member", description: "Membre NeoCAD", position: 3 },
	]);

	const modules = await upsertByName(db, "modules", [
		{ name: "chantier", description: "Gestion des chantiers" },
		{ name: "fichiers", description: "Documents et fichiers" },
		{ name: "planning", description: "Planning et calendrier" },
		{ name: "formulaires", description: "Formulaires terrain" },
	]);

	const phases = await upsertByName(db, "phases", [
		{ name: "conception" },
		{ name: "preparation" },
		{ name: "construction" },
		{ name: "reception" },
		{ name: "maintenance" },
	]);

	const priorities = await upsertByName(db, "priorities", [
		{ name: "priority-1", position: 1 },
		{ name: "priority-2", position: 2 },
		{ name: "priority-3", position: 3 },
		{ name: "priority-4", position: 4 },
		{ name: "priority-5", position: 5 },
	]);

	const companyTypes = await upsertByName(db, "companytypes", [
		{ name: "maitre d'ouvrage" },
		{ name: "maitre d'oeuvre" },
		{ name: "entreprise generale" },
		{ name: "sous-traitant" },
		{ name: "bureau d'etudes" },
	]);

	const projectTypes = await upsertByName(db, "projecttypes", [
		{ name: "logement" },
		{ name: "bureaux" },
		{ name: "equipement public" },
		{ name: "renovation" },
	]);

	const projectStatuses = await upsertByName(db, "status", [
		{ name: "started", type: "project" },
		{ name: "done", type: "project" },
		{ name: "validated", type: "project" },
		{ name: "delivered", type: "project" },
		{ name: "todo", type: "mission" },
		{ name: "done", type: "mission" },
		{ name: "validated", type: "mission" },
		{ name: "overdue", type: "mission" },
		{ name: "todo", type: "task" },
		{ name: "done", type: "task" },
		{ name: "validated", type: "task" },
		{ name: "contested", type: "task" },
	]);

	const tags = await upsertByName(db, "tags", [
		{ name: "Urgent", color: "#D64545" },
		{ name: "Qualite", color: "#2E7D6B" },
		{ name: "Securite", color: "#D99221" },
		{ name: "Client", color: "#3658D6" },
	]);

	await upsertByName(db, "jobs", [
		{ name: "Conducteur de travaux" },
		{ name: "Architecte" },
		{ name: "Chef de chantier" },
		{ name: "Ingenieur CVC" },
		{ name: "Electricien" },
	]);

	await upsertByName(db, "teams", [
		{ name: "Direction travaux" },
		{ name: "Gros oeuvre" },
		{ name: "Second oeuvre" },
		{ name: "Synthese technique" },
	]);

	const moduleIds = Object.values(modules).map((mod) => mod._id);

	const companiesData = [
		{
			name: "NeoCAD Construction",
			siret: "10000000000001",
			address: "12 avenue de la Republique, Paris",
			postal_code: "75011",
			company_type: companyTypes["entreprise generale"]._id,
			business_sector: "Entreprise generale",
			access: moduleIds,
			status: "isActive",
			has_been_validated: true,
			is_valid_company: true,
		},
		{
			name: "Atelier Horizon Architecture",
			siret: "10000000000002",
			address: "18 rue Garibaldi, Lyon",
			postal_code: "69006",
			company_type: companyTypes["maitre d'oeuvre"]._id,
			business_sector: "Architecture",
			access: moduleIds,
			status: "isActive",
			has_been_validated: true,
			is_valid_company: true,
		},
		{
			name: "Beton Sud Gros Oeuvre",
			siret: "10000000000003",
			address: "4 chemin des Carrieres, Marseille",
			postal_code: "13011",
			company_type: companyTypes["sous-traitant"]._id,
			business_sector: "Gros oeuvre",
			access: [modules.chantier._id, modules.planning._id],
			status: "isActive",
			has_been_validated: true,
			is_valid_company: true,
		},
		{
			name: "FluxTech CVC",
			siret: "10000000000004",
			address: "27 rue des Freres Lumiere, Nantes",
			postal_code: "44000",
			company_type: companyTypes["bureau d'etudes"]._id,
			business_sector: "CVC",
			access: [modules.chantier._id, modules.fichiers._id],
			status: "isActive",
			has_been_validated: true,
			is_valid_company: true,
		},
		{
			name: "Lumiere Elec",
			siret: "10000000000005",
			address: "9 rue Ampere, Lille",
			postal_code: "59000",
			company_type: companyTypes["sous-traitant"]._id,
			business_sector: "Electricite",
			access: [modules.chantier._id, modules.formulaires._id],
			status: "isActive",
			has_been_validated: true,
			is_valid_company: true,
		},
	];

	const companies = {};
	for (const company of companiesData) {
		companies[company.name] = await upsertOne(db.collection("companies"), { name: company.name }, company);
	}

	const usersData = [
		{
			firstname: "Admin",
			lastname: "Local",
			email: "admin@neocad.local",
			password: passwordHash,
			role: roles.account_owner._id,
			role_title: "account_owner",
			project_role: projectRoles.admin._id,
			project_role_title: "admin",
			job: "Conducteur de travaux",
			access: moduleIds,
			status: "isActive",
			is_verified: true,
			is_first_connection: false,
			company: companies["NeoCAD Construction"]._id,
			collaborates_in: pickIds(Object.values(companies)),
		},
		{
			firstname: "Sarah",
			lastname: "Martin",
			email: "sarah.martin@neocad.local",
			password: passwordHash,
			role: roles.account_admin._id,
			role_title: "account_admin",
			project_role: projectRoles.editor._id,
			project_role_title: "editor",
			job: "Architecte",
			access: moduleIds,
			status: "isActive",
			is_verified: true,
			is_first_connection: false,
			company: companies["Atelier Horizon Architecture"]._id,
			collaborates_in: pickIds([companies["NeoCAD Construction"], companies["Atelier Horizon Architecture"]]),
		},
		{
			firstname: "Yanis",
			lastname: "Benali",
			email: "yanis.benali@neocad.local",
			password: passwordHash,
			role: roles.account_member._id,
			role_title: "account_member",
			project_role: projectRoles.user._id,
			project_role_title: "user",
			job: "Chef de chantier",
			access: [modules.chantier._id, modules.planning._id],
			status: "isActive",
			is_verified: true,
			is_first_connection: false,
			company: companies["Beton Sud Gros Oeuvre"]._id,
			collaborates_in: pickIds([companies["NeoCAD Construction"], companies["Beton Sud Gros Oeuvre"]]),
		},
		{
			firstname: "Camille",
			lastname: "Durand",
			email: "camille.durand@neocad.local",
			password: passwordHash,
			role: roles.account_member._id,
			role_title: "account_member",
			project_role: projectRoles.user._id,
			project_role_title: "user",
			job: "Ingenieur CVC",
			access: [modules.chantier._id, modules.fichiers._id],
			status: "isActive",
			is_verified: true,
			is_first_connection: false,
			company: companies["FluxTech CVC"]._id,
			collaborates_in: pickIds([companies["NeoCAD Construction"], companies["FluxTech CVC"]]),
		},
	];

	const users = {};
	for (const user of usersData) {
		users[user.email] = await upsertOne(db.collection("users"), { email: user.email }, user);
	}

	await db.collection("companies").updateOne(
		{ name: "NeoCAD Construction" },
		{ $set: { administrator: users["admin@neocad.local"]._id, parent_company: null } }
	);
	for (const companyName of Object.keys(companies).filter((name) => name !== "NeoCAD Construction")) {
		await db.collection("companies").updateOne(
			{ name: companyName },
			{
				$set: {
					parent_company: companies["NeoCAD Construction"]._id,
					administrator: users["admin@neocad.local"]._id,
				},
			}
		);
	}

	const projectsData = [
		{
			name: "Residence Atlas",
			address: "24 rue Lafayette, 75009 Paris",
			description: "Construction de 42 logements avec parking souterrain et commerces en rez-de-chaussee.",
			type: projectTypes.logement._id,
			current_phase: phases.construction._id,
			status: projectStatuses.started._id,
			start_date: new Date("2026-02-03"),
			end_date: new Date("2026-12-18"),
			regulations: { horaires: "07:30-18:00", noise_level: 3 },
			participant_companies: pickIds([
				companies["NeoCAD Construction"],
				companies["Atelier Horizon Architecture"],
				companies["Beton Sud Gros Oeuvre"],
				companies["Lumiere Elec"],
			]),
		},
		{
			name: "Bureaux Horizon",
			address: "3 quai Victor Augagneur, 69003 Lyon",
			description: "Amenagement d'un immeuble tertiaire R+7 avec espaces collaboratifs et toiture technique.",
			type: projectTypes.bureaux._id,
			current_phase: phases.preparation._id,
			status: projectStatuses.started._id,
			start_date: new Date("2026-04-15"),
			end_date: new Date("2027-03-30"),
			regulations: { horaires: "08:00-17:30", noise_level: 2 },
			participant_companies: pickIds([
				companies["NeoCAD Construction"],
				companies["Atelier Horizon Architecture"],
				companies["FluxTech CVC"],
				companies["Lumiere Elec"],
			]),
		},
		{
			name: "Ecole Jules Ferry",
			address: "11 boulevard National, 13001 Marseille",
			description: "Renovation lourde d'une ecole publique: securite, accessibilite, salles de classe et cour.",
			type: projectTypes["equipement public"]._id,
			current_phase: phases.conception._id,
			status: projectStatuses.started._id,
			start_date: new Date("2026-06-01"),
			end_date: new Date("2027-01-20"),
			regulations: { horaires: "08:00-16:30", noise_level: 1 },
			participant_companies: pickIds([
				companies["NeoCAD Construction"],
				companies["Atelier Horizon Architecture"],
				companies["Beton Sud Gros Oeuvre"],
			]),
		},
	];

	const projects = {};
	for (const project of projectsData) {
		projects[project.name] = await upsertOne(db.collection("projects"), { name: project.name }, {
			...project,
			created_by: users["admin@neocad.local"]._id,
			created_at: new Date(),
			project_admin: users["admin@neocad.local"]._id,
			participant_users: pickIds(Object.values(users)),
			deleted_at: null,
			is_archived: false,
		});
	}

	const projectLevelZones = [
		{ level: "RDC", zones: ["Hall", "Accueil", "Local technique"] },
		{ level: "R+1", zones: ["Plateau nord", "Plateau sud", "Circulation"] },
		{ level: "Sous-sol", zones: ["Parking", "Stockage", "Livraison"] },
	];

	for (const project of Object.values(projects)) {
		const zoneIds = [];
		for (const levelDef of projectLevelZones) {
			const level = await upsertOne(
				db.collection("levels"),
				{ project_id: project._id, name: levelDef.level },
				{ project_id: project._id, name: levelDef.level }
			);
			for (const zoneName of levelDef.zones) {
				const zone = await upsertOne(
					db.collection("zones"),
					{ project_id: project._id, level: level._id, name: zoneName },
					{
						project_id: project._id,
						level: level._id,
						name: zoneName,
						zone_access_description: `Acces ${zoneName} - ${project.name}`,
					}
				);
				zoneIds.push(zone._id);
			}
		}
		await db.collection("projects").updateOne({ _id: project._id }, { $set: { zones: zoneIds } });
	}

	for (const project of Object.values(projects)) {
		for (const lot of ["Gros oeuvre", "Electricite", "CVC plomberie", "Peinture finitions"]) {
			await upsertOne(db.collection("lots"), { name: `${project.name} - ${lot}` }, { name: `${project.name} - ${lot}`, project_id: project._id });
		}
		for (const category of ["Execution", "Synthese", "Controle qualite"]) {
			await upsertOne(
				db.collection("missioncategories"),
				{ name: `${project.name} - ${category}` },
				{ name: `${project.name} - ${category}`, project_id: project._id }
			);
		}
		for (const category of ["A verifier", "Reserve", "Intervention"]) {
			await upsertOne(
				db.collection("taskcategories"),
				{ name: `${project.name} - ${category}` },
				{ name: `${project.name} - ${category}`, project_id: project._id }
			);
		}
		for (const category of ["PLN", "PV", "REP", "SYN", "DOE"]) {
			await upsertOne(
				db.collection("documentcategories"),
				{ name: `${project.name} - ${category}` },
				{ name: `${project.name} - ${category}`, project_id: project._id }
			);
		}
	}

	const levelDocs = await db.collection("levels").find({}).toArray();
	const zoneDocs = await db.collection("zones").find({}).toArray();
	function firstLevel(projectId) {
		return levelDocs.find((level) => String(level.project_id) === String(projectId));
	}
	function firstZone(projectId) {
		return zoneDocs.find((zone) => String(zone.project_id) === String(projectId));
	}

	const missions = [];
	for (const project of Object.values(projects)) {
		const categories = await db.collection("missioncategories").find({ project_id: project._id }).toArray();
		const level = firstLevel(project._id);
		const zone = firstZone(project._id);
		const missionDefs = [
			{ name: `${project.name} - Installation chantier`, progress: 35, priority: "priority-2" },
			{ name: `${project.name} - Coordination technique`, progress: 55, priority: "priority-3" },
			{ name: `${project.name} - Controle qualite`, progress: 15, priority: "priority-4" },
		];
		for (const def of missionDefs) {
			const mission = await upsertOne(
				db.collection("missions"),
				{ name: def.name },
				{
					name: def.name,
					description: `Mission demo pour ${project.name}`,
					created_by: users["admin@neocad.local"]._id,
					mission_manager: users["sarah.martin@neocad.local"]._id,
					assigned_to_companies: project.participant_companies,
					assigned_to_users: pickIds([users["admin@neocad.local"], users["sarah.martin@neocad.local"], users["yanis.benali@neocad.local"]]),
					project_id: project._id,
					mission_category: categories[0] ? categories[0]._id : null,
					zone: zone ? zone._id : null,
					level: level ? level._id : null,
					phase_id: project.current_phase,
					start_date: project.start_date,
					end_date: project.end_date,
					is_completed: false,
					is_overdue: false,
					priority_id: priorities[def.priority]._id,
					status_id: projectStatuses.todo._id,
					progress: def.progress,
					deleted_at: null,
					is_archived: false,
				}
			);
			missions.push(mission);
		}
	}

	for (const mission of missions) {
		const taskCategories = await db.collection("taskcategories").find({ project_id: mission.project_id }).toArray();
		const level = firstLevel(mission.project_id);
		const zone = firstZone(mission.project_id);
		const taskDefs = [
			{ name: `${mission.name} - Releve terrain`, priority: "priority-2", done: false, x: 42, y: 30 },
			{ name: `${mission.name} - Validation entreprise`, priority: "priority-3", done: false, x: 64, y: 52 },
		];
		for (const def of taskDefs) {
			await upsertOne(
				db.collection("tasks"),
				{ name: def.name },
				{
					name: def.name,
					description: `Tache demo rattachee a ${mission.name}`,
					mission_id: mission._id,
					created_by: users["admin@neocad.local"]._id,
					assigned_to_companies: mission.assigned_to_companies,
					assigned_to_users: mission.assigned_to_users,
					related_tasks: [],
					parent_task: null,
					task_category: taskCategories[0] ? taskCategories[0]._id : null,
					tags: pickIds([tags.Urgent, tags.Qualite]),
					task_checks: [
						{
							created_by: users["admin@neocad.local"]._id,
							description: "Verifier les informations terrain",
							is_checked: false,
						},
					],
					files: [],
					forms: [],
					medias: [],
					zone: zone ? zone._id : null,
					level: level ? level._id : null,
					start_date: mission.start_date,
					end_date: mission.end_date,
					is_completed: def.done,
					is_validated: false,
					validated_by: null,
					priority_id: priorities[def.priority]._id,
					status_id: projectStatuses.todo._id,
					position_x: def.x,
					position_y: def.y,
				}
			);
		}
	}

	const prospects = [
		{
			firstname: "Nadia",
			lastname: "Rousseau",
			email: "nadia.rousseau@example.com",
			companyname: "Rousseau Promotion",
			phone: "0601020304",
			isActive: true,
			access: [modules.chantier._id, modules.planning._id],
		},
		{
			firstname: "Marc",
			lastname: "Petit",
			email: "marc.petit@example.com",
			companyname: "Petit Patrimoine",
			phone: "0605060708",
			isActive: true,
			access: [modules.fichiers._id, modules.formulaires._id],
		},
	];
	for (const prospect of prospects) {
		await upsertOne(db.collection("prospects"), { email: prospect.email }, prospect);
	}

	await db.collection("adminusers").updateOne(
		{ email: "admin@neocad.fr" },
		{
			$set: {
				firstname: "Admin",
				lastname: "Neocad",
				email: "admin@neocad.fr",
				password: passwordHash,
				role_title: "neocad_owner",
				status: "isActive",
				is_verified: true,
				updatedAt: new Date(),
			},
			$setOnInsert: { _id: id(), createdAt: new Date() },
		},
		{ upsert: true }
	);

	const counts = {
		users: await db.collection("users").countDocuments(),
		companies: await db.collection("companies").countDocuments(),
		projects: await db.collection("projects").countDocuments(),
		missions: await db.collection("missions").countDocuments(),
		tasks: await db.collection("tasks").countDocuments(),
		prospects: await db.collection("prospects").countDocuments(),
	};

	console.log("Seed demo termine.");
	console.log(`Compte principal: admin@neocad.local / ${demoPassword}`);
	console.log(`Compte admin technique: admin@neocad.fr / ${demoPassword}`);
	console.log(JSON.stringify(counts, null, 2));
}

main()
	.catch((error) => {
		console.error(error);
		process.exitCode = 1;
	})
	.finally(async () => {
		await mongoose.disconnect();
	});
