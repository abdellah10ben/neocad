import React from "react";
import FormHeader from "../../../components/molecules/forms/FormHeader";
import { useToggle } from "../../../hooks/useToggle";
import CustomModal from "../../../layouts/containers/CustomModal";
import PDFDocumentDisplay from "../../../components/molecules/displayFiles/PDFDocumentDisplay";

function GridFileLink({ data }) {
	const [isOpen, setIsOpen] = useToggle(false);

	return (
		<>
			<span style={{ cursor: "pointer", textDecoration: "underline", margin: 0 }} onClick={() => setIsOpen(true)}>
				{data.name}
			</span>
			<CustomModal handleClose={setIsOpen} open={isOpen}>
				<FormHeader handleClose={setIsOpen} title={`${data?.name}`} />
				<PDFDocumentDisplay fileURL={data.link} fileName={data.name} />
			</CustomModal>
		</>
	);
}

export default GridFileLink;
