import aboutBg from "../../assets/about-bg.png";
import { makeStyles } from "../../utils/theme";
import largeIce from "../../assets/large-ice.png";
import smallIce from "../../assets/small-ice.png";

export const useStyles = makeStyles()((theme) => ({
  root: {
    width: "100%",
    height: "100vh",
    background: `url(${aboutBg}), ${theme.palette.background.default}`,
    backgroundSize: "100% 100%, 100% 100%",
    backgroundRepeat: "no-repeat",
    // overflow: "hidden",
    position: "relative",

    [theme.breakpoints.down("md")]: {
      height: "150vh",
    },
    [theme.breakpoints.down("sm")]: {
      height: "200vh",
    },
  },

  container: {
    opacity: 0,
    width: "100%",
    height: "100%",
    display: "flex",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "space-between",
    [theme.breakpoints.down("md")]: {
      height: "80%",
      display: "flex",
      flexDirection: "column-reverse",
      justifyContent: "flex-start",
    },
  },
  contentContainer: {
    maxWidth: "50%",
    marginTop: "2rem",
    [theme.breakpoints.down("md")]: {
      maxWidth: "90%",
    },
  },
  aboutContent: {
    transform: "translateY(-200%)",
    opacity: 0,

    willChange: "opacity transform",
  },
  largeIce: {
    width: "100%",
    height: "300px",
    background: `url(${largeIce})`,
    backgroundSize: "100% 100%",
    backgroundRepeat: "no-repeat",
    position: "absolute",
    top: "-6%",
    left: 0,

    [theme.breakpoints.down("md")]: {
      backgroundSize: "cover",
    },
  },
  smallIce: {
    width: "100%",
    height: "200px",
    background: `url(${smallIce})`,
    backgroundSize: "100% 100%",
    backgroundRepeat: "no-repeat",
    position: "absolute",
    bottom: "-150px",
    zIndex: 1,
    left: 0,
    [theme.breakpoints.down("md")]: {
      backgroundSize: "cover",
    },
  },
  theGrinch: {
    width: "90%",
    position: "absolute",
    top: "50%",
    opacity: 1,
    mixBlendMode: "hard-light",
    left: "50%",
    transform: "translate(-50%, -50%)",
  },
  btnContainer: {
    transform: "scale(0)",
    transformOrigin: "left center",
    willChange: "transform",
    position: "relative",
    marginTop: "3rem",
    display: "flex",
    gap: "2rem",

    [theme.breakpoints.down("md")]: {
      gap: "0.5rem",
      "& button": {
        fontSize: "1.1rem",
      },
    },
  },
  imageContainer: {
    width: "100%",
    height: "100%",
    position: "relative",

    "& > img": {
      width: "70%",
      position: "absolute",
      bottom: 0,
      right: 0,
    },
  },
}));
