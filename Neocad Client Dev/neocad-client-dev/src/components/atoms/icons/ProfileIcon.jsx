import AccountCircleTwoToneIcon from "@mui/icons-material/AccountCircleTwoTone";

const style = {
  padding: "5px",
};

const ProfileIcon = ({ color }) => {
  return <AccountCircleTwoToneIcon color={color} fontSize="large" sx={style} />;
};

export default ProfileIcon;
