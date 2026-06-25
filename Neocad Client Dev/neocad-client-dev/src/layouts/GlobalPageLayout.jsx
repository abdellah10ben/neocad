import { Outlet } from "react-router-dom";
import UpperBar from "../components/organisms/upperBar/UpperBar";
import FullPageWrapper from "./wrappers/FullPageWrapper";

function GlobalPageLayout() {
	return (
		<>
			<UpperBar />
			<FullPageWrapper>
				<Outlet />
			</FullPageWrapper>
		</>
	);
}

export default GlobalPageLayout;
