import {
  List,
  ListItemButton,
  ListItemText,
  ListSubheader,
  Stack,
} from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import { navigationItems } from "../data/navigationItems";
import { useGlobalStore } from "../store/globalStore";
import { useCurrentProjectState } from "../store/currentProjectStore";

function SideBarNavigation() {
  const { isSidebarOpen } = useGlobalStore();
  const { pathname } = useLocation();
  const { currentProject } = useCurrentProjectState();

  const projectIdFromPath = (() => {
    const [, root, projectId] = pathname.split("/");
    return root === "projects" && projectId && projectId !== "undefined"
      ? projectId
      : null;
  })();
  const projectId = currentProject?._id || projectIdFromPath;

  const getItemUrl = (child) => {
    if (child.url) return child.url;
    return projectId ? `/projects/${projectId}/${child.path}` : "/projects";
  };

  const isCurrentModule = (value) => {
    return pathname
      .split("/")
      .filter((val) => val !== "projects")
      .includes(value);
  };

  const activeStyle = {
    borderLeft: (theme) => `5px solid ${theme.palette.secondary.main}`,
    backgroundColor: "rgba(0,0,0,0.15)",
  };

  return (
    <Stack spacing={2} paddingTop="25px">
      {navigationItems.map((item) => (
        <List
          key={item.id}
          sx={{
            width: "100%",
            opacity: isSidebarOpen ? 1 : 0,
            transition: "opacity 0.3s ease-in-out",
          }}
          subheader={
            <ListSubheader
              sx={{
                textTransform: "uppercase",
                backgroundColor: "primary.main",
                color: "rgba(255, 255, 255, 0.7)",
                fontSize: 11,
                lineHeight: "36px",
              }}
            >
              {item.title}
            </ListSubheader>
          }
        >
          {item.children.map((child) => (
            <Link key={child.id} to={getItemUrl(child)}>
              <ListItemButton
                sx={
                  isCurrentModule(child.path || child.id)
                    ? activeStyle
                    : {
                        "&:hover": {
                          borderLeft: (theme) =>
                            `5px solid ${theme.palette.secondary.main}`,
                          backgroundColor: "rgba(0,0,0,0.10)",
                        },
                        transition: "all 0.15s ease",
                      }
                }
              >
                <ListItemText
                  primary={child.title}
                  primaryTypographyProps={{
                    color: "white",
                    fontWeight: 700,
                    fontSize: 16,
                  }}
                />
              </ListItemButton>
            </Link>
          ))}
        </List>
      ))}
    </Stack>
  );
}

export default SideBarNavigation;
