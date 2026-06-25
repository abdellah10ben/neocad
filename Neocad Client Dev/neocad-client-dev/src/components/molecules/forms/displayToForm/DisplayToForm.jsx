import DisplayToFormView from "./DisplayToForm.View";

const DisplayToForm = ({register, data, disabled}) => {
    const array = Object.entries(data)
    return <DisplayToFormView dataArray={array} register={register} disabled={disabled} />
}

export default DisplayToForm;