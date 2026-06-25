import { Navigate, Route, Routes } from "react-router-dom";
import {
	DashboardPage,
	EcosystemPage,
	LoginPortal,
	MissionsPage,
	ProfilePage,
	ProjectsPage,
	SingleMissionPage,
	SingleProjectPage,
	SingleTaskPage,
} from "./pages/";
import ProtectedRoute from "./components/ProtectedRoute";
import { useCurrentUserState } from "./store/currentUserStore";
import GlobalPageLayout from "./layouts/GlobalPageLayout";
import FilesPage from "./pages/FilesPage";
import FormsDisplay from "./features/forms/components/FormsDisplay";
import MainLayout from "./layouts/MainLayout";
import SingleFormPage from "./features/forms/components/SingleFormPage";

function App() {
	const { isLoggedIn } = useCurrentUserState();
	return (
		<Routes>
			<Route path="/" element={<Navigate to="/auth/login" />} />
			<Route path="/first-connection/:id" element={<h1>First connection Page</h1>} />

			{/* Auth routes */}
			<Route path="/auth" element={<ProtectedRoute isAllowed={!isLoggedIn} redirectPath="/projects" />}>
				<Route path="login" element={<LoginPortal />} />
				<Route path="signup" element={<h1>Signup Page</h1>} />
			</Route>

			{/* Protected app routes */}
			<Route element={<ProtectedRoute isAllowed={isLoggedIn} redirectPath="/auth/login" />}>
				<Route path="/new-layout" element={<MainLayout />} />
				{/* Global pages routes */}
				<Route element={<GlobalPageLayout />}>
					<Route path="/projects" element={<ProjectsPage />} />
					<Route path="/profile" element={<ProfilePage />} />
					<Route path="/ecosystem" element={<EcosystemPage />} />
					<Route path="/settings" element={<h1>Paramètres bientôt disponible...</h1>} />
				</Route>

				{/* Single project routes */}
				<Route path="/projects/:id" element={<MainLayout />}>
					<Route index element={<SingleProjectPage />} />
					<Route path="dashboard" element={<DashboardPage />} />

					<Route path="missions" element={<MissionsPage />} />
					<Route path="missions/:id" element={<SingleMissionPage />} />

					<Route path="tasks/:id" element={<SingleTaskPage />} />

					<Route path="plans" element={<h1>Plans bientôt disponible...</h1>} />
					<Route path="files" element={<FilesPage />} />
					<Route path="planning" element={<h1>Planning bientôt disponible...</h1>} />
					<Route path="forms" element={<FormsDisplay />} />
					<Route path="forms/:id" element={<SingleFormPage />} />
				</Route>
			</Route>

			{/* 404 redirect to login or projects */}
			<Route path="*" element={<Navigate to="/" />} />
		</Routes>
	);
}

export default App;
