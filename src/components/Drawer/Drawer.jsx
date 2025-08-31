import MenuIcon from "@mui/icons-material/Menu";
import { Box, Drawer, IconButton, Typography } from "@mui/material";
import PropTypes from "prop-types";
import { useState } from "react";
import logo from "../../assets/grinch-logo.svg";
import { useStyles } from "./styles";
import { navLinks } from "../../utils/constants";

const DrawerList = ({ open, setClose }) => {
  const { classes } = useStyles();

  return (
    <Drawer
      anchor={"right"}
      open={open}
      PaperProps={{
        sx: {
          background: (theme) => theme.palette.primary.main,
        },
      }}
      onClose={setClose}
    >
      <Box sx={{ padding: "1.5rem 2.5rem" }}>
        <Box className={classes.logo}>
          <img src={logo} />
        </Box>
        <Box className={classes.navlinks}>
          {navLinks.map((link) => (
            <Typography
              key={link.title}
              onClick={() => {
                setClose();
              }}
              component="a"
              href={link.path}
              variant="body1"
              color="white"
              className={classes.navlink}
            >
              {link.title}
            </Typography>
          ))}
        </Box>
      </Box>
    </Drawer>
  );
};

DrawerList.propTypes = {
  open: PropTypes.bool.isRequired,
  setClose: PropTypes.func.isRequired,
};

const DrawerNav = () => {
  const [open, setOpen] = useState(false);

  function handleOpen() {
    setOpen(true);
  }

  function handleClose() {
    setOpen(false);
  }

  return (
    <Box>
      <IconButton onClick={handleOpen}>
        <MenuIcon color="primary" fontSize="large" />
      </IconButton>

      <DrawerList open={open} setClose={handleClose} />
    </Box>
  );
};

export default DrawerNav;
