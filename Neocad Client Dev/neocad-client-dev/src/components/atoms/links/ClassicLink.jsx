import { Link } from "react-router-dom";

const ClassicLink = ({ href, children, underline, color }) => {
  return (
    <Link to={href} underline={underline} color={color}>
      {children}
    </Link>
  );
};

export default ClassicLink;
