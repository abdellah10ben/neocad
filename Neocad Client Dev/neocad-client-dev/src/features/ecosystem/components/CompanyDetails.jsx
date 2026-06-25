import VisibilityIcon from "@mui/icons-material/Visibility";
import CustomModal from "../../../layouts/containers/CustomModal";
import { useToggle } from "../../../hooks/useToggle";
import FormHeader from "../../../components/molecules/forms/FormHeader";
import IconButton from "../../../components/atoms/buttons/IconButton";
import Description from "../../../components/atoms/typographies/Description";
import { Box } from "@mui/material";
import theme from "../../../style/theme";
import Subtitle from "../../../components/atoms/typographies/Subtitle";
import UploadTextFile from "../../../components/molecules/upload/UploadTextFile";

const CompanyDetails = ({ company }) => {
  const [isOpen, setIsOpen] = useToggle(false);
  return (
    <>
      <IconButton
        onClick={setIsOpen}
        icon={<VisibilityIcon />}
        size="small"
        type="button"
        variant="outlined"
      />
      <CustomModal handleClose={setIsOpen} open={isOpen}>
        <FormHeader
          title={`Détails de ${company?.name}`}
          handleClose={setIsOpen}
        />
        <br />
        <Box component="div" sx={styles.body}>
          <Box component="div" sx={styles.subsection}>
            <Subtitle child={"Informations"} />
            <br />
            {company.siret && (
              <Description child={`Siret: ${company?.siret}`} />
            )}
            {company.business_sector && (
              <Description child={`Secteur: ${company?.business_sector}`} />
            )}
            <Box component="div" sx={styles.inlineInfos}>
              {company.company_type && (
                <Description child={`${company?.company_type}`} />
              )}
              {company.status && <Description child={`${company?.status}`} />}
            </Box>
          </Box>
          <Box sx={styles.line} />
          <Box component="div" sx={styles.subsection}>
            <Subtitle child={"Validations"} />
            <br />
            <Box component="div" sx={styles.buttons}>
              <UploadTextFile color={"error"}>Fiche d'accueil</UploadTextFile>
            </Box>
          </Box>
        </Box>
      </CustomModal>
    </>
  );
};

const styles = {
  body: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    height: "100%",
    width: "100%",
    padding: "5px",
  },
  subsection: {
    display: "flex",
    flexDirection: "column",
    width: "45%",
  },
  buttons: {
    width: "12rem",
  },
  line: {
    width: "3px",
    minHeight: "90%",
    backgroundColor: theme.palette.primary.main,
    borderRadius: "15%",
  },
  inlineInfos: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: "5px",
  },
};

export default CompanyDetails;
