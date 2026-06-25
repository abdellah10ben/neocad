import { useLocation, useNavigate } from "react-router-dom";
import { useCurrentUserState } from "../../../../store/currentUserStore";
import { useCurrentProjectState } from "../../../../store/currentProjectStore";
import { Box } from "@mui/material";
import MenuButton from "../../../atoms/buttons/MenuButton";

const MenuSideBar = () => {
  const { pathname } = useLocation();
  const { currentUser } = useCurrentUserState();
  const { currentProject } = useCurrentProjectState();
  //navigation hook
  const navigate = useNavigate();

  let modules;
  if (currentUser?.isAdmin) {
    // module values and name to display if admin board
    modules = [
      { name: "Dashboard", value: "dashboard" },
      { name: "Clients", value: "prospects" },
      { name: "Collaborateurs", value: "collaborators" },
    ];
  } else {
    if (currentUser?.access) {
      //module values and name to display if user classic from function formatting the access modules
      modules = [
        { name: "Mes chantiers", value: "projects" },
        { name: "Dashboard", value: "dashboard" },
        { name: "Missions", value: "missions" },
        { name: "Plans", value: "plans" },
        { name: "Fichiers", value: "files" },
        { name: "Planning", value: "planning" },
        { name: "Formulaires", value: "forms" },
      ];
      /* let moduleAccess = getModulesFromAccess(currentUser?.access);
			moduleAccess.forEach((element) => modules.push(element)); */
    }
  }

  const isCurrentModule = (value) =>
    pathname
      .split("/")
      .filter((val) => val !== "projects")
      .includes(value);

  const projectIdFromPath = (() => {
    const [, root, projectId] = pathname.split("/");
    return root === "projects" && projectId && projectId !== "undefined"
      ? projectId
      : null;
  })();

  function handleClick(e) {
    const module = e.currentTarget.value;

    if (currentUser?.isAdmin) {
      navigate(`/admin/${module}`);
      return;
    }

    if (module === "projects") {
      navigate("/projects");
      return;
    }

    const projectId = currentProject?._id || projectIdFromPath;
    navigate(projectId ? `/projects/${projectId}/${module}` : "/projects");
  }

  return (
    <Box component="div" sx={style}>
      {modules?.map((e, i) => (
        <MenuButton
          key={i}
          child={e.name}
          value={e.value}
          variant={isCurrentModule(e.value) ? "sidebarfocus" : "sidebar"}
          onClick={handleClick}
        />
      ))}
    </Box>
  );
};

const style = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  width: "100%",
};

export default MenuSideBar;
