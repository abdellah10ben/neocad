import { Button, ButtonGroup } from "@mui/material";

const MultipleButtons = ({ children, variant }) => {
  return (
    <ButtonGroup variant={variant}>
      {children?.map((element) => (
        <Button onClick={element.onClick}>{element.display}</Button>
      ))}
    </ButtonGroup>
  );
};

export default MultipleButtons;
