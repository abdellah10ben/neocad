import ProfileWrapper from "../../../layouts/wrappers/ProfileWrapper";
import ModuleTitle from "../../../components/atoms/typographies/titles/ModuleTitle";

const Preferences = () => {
	return <ProfileWrapper title={<ModuleTitle child={"Préférences"} />} body={<p>here is your preferences</p>} />;
};

export default Preferences;
