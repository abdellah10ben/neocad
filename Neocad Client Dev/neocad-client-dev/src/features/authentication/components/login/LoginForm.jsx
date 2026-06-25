import { useForm } from "react-hook-form";
import { Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";

import Portal from "../../../../layouts/wrappers/Portal";
import MainTitle from "../../../../components/atoms/typographies/titles/MainTitle";
import UniqueField from "../../../../layouts/containers/UniqueField";
import TextInput from "../../../../components/atoms/formFields/TextInput";
import PasswordInput from "../../../../components/atoms/formFields/PasswordInput";
import TextButton from "../../../../components/atoms/buttons/TextButton";
import ClassicLink from "../../../../components/atoms/links/ClassicLink";
import { useCurrentUserState } from "../../../../store/currentUserStore";
import { loginUser } from "../../../../api/authServices";

//default values of the form
const defaultLoginValues = {
	email: "",
	password: "",
};

const LoginForm = () => {
	//navigation hook
	const navigate = useNavigate();

	// set current user isloggedin state
	const { setLoggedIn } = useCurrentUserState();

	// login mutation
	const { mutate: loginMutation } = useMutation({
		mutationFn: (data) => loginUser(data),
		onSuccess: () => {
			setLoggedIn();
			return navigate("/projects");
		},
		onError: (error) => {
			console.log(error);
		},
	});

	//request to the api when triggered, navigate to the user projects page if success
	const onLoginUser = async (e) => {
		loginMutation(e);
	};

	//call methods from react hook form, assign default values in the form from the hook
	const { handleSubmit, register } = useForm({ defaultValues: defaultLoginValues });

	return (
		<Portal>
			<MainTitle>Se connecter</MainTitle>
			<Box component="form" sx={style} onSubmit={handleSubmit(onLoginUser)}>
				<UniqueField>
					<TextInput
						label="Email"
						name="email"
						register={register}
						required={true}
						placeholder={"email@email.com"}
						id={"input-login-email"}
					/>
				</UniqueField>
				<UniqueField>
					<PasswordInput id={"input-login-password"} register={register} required={true} />
				</UniqueField>
				<br />
				<TextButton type="submit">Connexion</TextButton>
			</Box>
			<ClassicLink href={"/"} underline={"hover"} color={"primary"}>
				Mot de passe oublié
			</ClassicLink>
		</Portal>
	);
};

const style = {
	display: "flex",
	flexDirection: "column",
	alignItems: "center",
	justifyContent: "space-around",
	padding: "20px",
};

export default LoginForm;
