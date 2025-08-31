import { Box } from "@mui/material";
import { useStyles } from "./styles";
import PropTypes from "prop-types";

const Container = ({ children, className }) => {
  const { classes, cx } = useStyles();

  return <Box className={cx(classes.root, className)}>{children}</Box>;
};

Container.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};

export default Container;
