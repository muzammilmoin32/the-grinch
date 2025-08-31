import { Box, Button, Typography, useMediaQuery } from "@mui/material";
import { useStyles } from "./styles";
import Container from "../Container/Container";
import grinchLogo from "../../assets/grinch-logo.svg";
import { navLinks } from "../../utils/constants";
import { theme } from "../../utils/theme";
import DrawerNav from "../Drawer/Drawer";

const DesktopNav = () => {
  const { classes } = useStyles();

  return (
    <>
      <Box className={classes.navLinks}>
        {navLinks.map((link) => (
          <Typography
            key={link.title}
            component="a"
            variant="body1"
            href={link.path}
            className={classes.navLink}
          >
            {link.title}
          </Typography>
        ))}
      </Box>

      <Button>Buy Now</Button>
    </>
  );
};

const Navbar = () => {
  const { classes } = useStyles();
  const isLg = useMediaQuery(theme.breakpoints.down("lg"));

  return (
    <Box component="nav" className={classes.root}>
      <Container className={classes.container}>
        <Box className={classes.logo}>
          <img src={grinchLogo} />
        </Box>

        {!isLg ? <DesktopNav /> : <DrawerNav />}
      </Container>
    </Box>
  );
};

export default Navbar;
