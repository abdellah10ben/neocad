import { useQuery } from "@tanstack/react-query";
import { createContext } from "react";
import { getUser } from "../api/userServices";
import { useCurrentUserState } from "../store/currentUserStore";

const UserContext = createContext(null);
export function UserContextProvider({ children }) {
	const { isLoggedIn, setCurrentUser } = useCurrentUserState();
	const currUserId = localStorage.getItem("user_id");
	useQuery({
		queryKey: ["users", currUserId],
		queryFn: () => getUser(currUserId),
		enabled: Boolean(currUserId) && isLoggedIn,
		onSuccess: (data) => {
			setCurrentUser(data.results);
		},
	});
	return <UserContext.Provider value={{}}>{children}</UserContext.Provider>;
}
