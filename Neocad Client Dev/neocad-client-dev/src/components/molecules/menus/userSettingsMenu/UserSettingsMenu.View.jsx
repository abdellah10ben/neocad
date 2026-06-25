import ProfileIcon from "../../../atoms/icons/ProfileIcon";
import { Typography, MenuItem } from "@mui/material";
import theme from "../../../../style/theme";
import { useState } from "react";
import UpperBarButton from "../../../atoms/buttons/UpperBarButton";
import ContainedMenu from "../../../../layouts/containers/ContainedMenu";

const styles = {
	name: {
		fontWeight: "Medium",
		fontSize: 15,
		"&:hover": {
			color: theme.palette.primary.main,
		},
		padding: "5px",
		textTransform: "capitalize",
	},
	menu: {
		width: "100%",
	},
	profileText: {
		color: theme.palette.text.main,
	},
};

const UserSettingsMenuView = ({ child, menuItems }) => {
	//menu anchor
	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);
	//handle event to open and close the menu
	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};

	return (
		<>
			<UpperBarButton
				style={{ width: "100%" }}
				menu="user-settings-menu"
				handleClick={handleClick}
				open={open}
				variant={"text"}>
				<ProfileIcon color={styles.profileText.color} afterColor={"primary"} />
				{child && child.firstname ? (
					<Typography component={"p"} sx={styles.name}>{`${child?.firstname} ${child?.lastname}`}</Typography>
				) : (
					<p>loading...</p>
				)}
			</UpperBarButton>
			<ContainedMenu menuId="user-settings-menu" open={open} handleClose={handleClose} anchorEl={anchorEl}>
				{menuItems.map((element, i) => (
					<MenuItem
						key={i}
						onClick={() => {
							setAnchorEl(null);
							return element.onClick();
						}}>
						{element.label}
					</MenuItem>
				))}
			</ContainedMenu>
		</>
	);
};

export default UserSettingsMenuView;
