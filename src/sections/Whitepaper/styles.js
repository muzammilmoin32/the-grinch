import { makeStyles } from "../../utils/theme";
import whitepaperBg from "../../assets/whitepaper-bg.png";
import smallIce from "../../assets/small-ice.png";

export const useStyles = makeStyles()((theme) => ({
  root: {
    marginTop: "10rem",
    paddingTop: "5rem",
    paddingBottom: "5rem",
    width: "100%",
    height: "70vh",
    background: `url(${whitepaperBg})`,
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    position: "relative",

    "@media screen and (max-width: 1920px)": {
      height: "100vh",
    },

    [theme.breakpoints.down("md")]: {
      height: "100%",
    },
  },
  smallIce: {
    width: "100%",
    height: "200px",
    marginTop: "-5rem",
    background: `url(${smallIce})`,
    position: "absolute",
    top: 0,
    backgroundSize: "100% 100%",
    backgroundRepeat: "no-repeat",
    [theme.breakpoints.down("md")]: {
      backgroundSize: "cover",
    },
  },
  container: {
    overflow: "hidden",
    width: "85%",
    paddingTop: "5rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",

    [theme.breakpoints.down("md")]: {
      flexDirection: "column-reverse",
    },
  },

  whitepaperContent: {},

  whitepaperBook: {
    "& img": {
      width: "90%",
    },
  },
}));
