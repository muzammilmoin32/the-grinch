import { makeStyles } from "../../utils/theme";

export const useStyles = makeStyles()((theme) => ({
  root: {
    width: "100%",
    paddingTop: "10rem",
    overflow: "hidden",
    background: "white",
    minHeight: "120vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    position: "relative",

    [theme.breakpoints.down("lg")]: {
      minHeight: "100%",
    },
  },
  container: {
    width: "100%",
    height: "100%",
    padding: "0px 0px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "5rem",
    justifyContent: "center",
  },
  progresses: {
    padding: "0px 0vw",
    width: "100%",
    display: "flex",
    flexWrap: "wrap",
    zIndex: 2,
    justifyContent: "space-between",

    [theme.breakpoints.down("lg")]: {
      gap: "7rem",
      justifyContent: "center",
    },
  },
  addressContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "5rem",
    width: "100%",
    height: "80px",
    background: theme.palette.primary.main,
  },
  grinchImage: {
    position: "absolute",
    width: "12%",
    height: "auto",
    bottom: -20,

    [theme.breakpoints.down("md")]: {
      display: "none",
    },
  },
  grinchImageRight: {
    position: "absolute",
    width: "12%",
    height: "auto",
    bottom: -20,

    right: 0,
    transform: "scaleX(-1)",
    [theme.breakpoints.down("md")]: {
      display: "none",
    },
  },
}));
