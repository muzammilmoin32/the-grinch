import { makeStyles } from "../../utils/theme";

export const useStyles = makeStyles()((theme) => ({
  root: {
    background: "white",
    width: "100%",
    height: "100vh",
  },
  container: {
    width: "100%",
    height: "100%",
    paddingTop: "8rem",
    paddingBottom: "4rem",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",

    [theme.breakpoints.down("md")]: {
      paddingTop: "1rem",
      paddingBottom: "1rem",
    },
  },
  roadmapBox: {
    width: "70%",
    height: "600px",
    position: "relative",

    "@media screen and (max-width: 1920px)": {
      width: "90%",
    },
  },

  roadmapPath: {
    position: "absolute",
    width: "100%",
    bottom: 0,
    height: "110%",
  },

  roadmapMain: {
    height: "100%",
  },

  roadmapGrinch: {
    position: "absolute",
    top: "70%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "20%",
  },

  standingGrinch: {
    opacity: 0,
    position: "absolute",
    top: "60%",
    left: "55%",
    transform: "translate(-50%, -50%)",
    width: "40%",
  },

  one: {
    width: "120px",
    height: "120px",
    position: "absolute",
    bottom: 0,
    left: "-4%",

    "&:hover p": {
      opacity: 1,
    },
  },
  two: {
    width: "120px",
    height: "120px",
    position: "absolute",
    top: "-25%",
    left: "45%",

    "&:hover p": {
      opacity: 1,
    },
  },
  three: {
    width: "120px",
    height: "120px",
    position: "absolute",
    bottom: 0,
    right: "-4%",
    "&:hover p": {
      opacity: 1,
    },
  },
  roadmapDetails: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  roadmapDetailsMobile: {
    marginTop: "4rem",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "2rem",
    position: "relative",
  },

  roadmapText: {
    transition: "opacity 0.2s ease-in-out",
    opacity: 0,
    padding: "1rem",
    border: `3px dashed ${theme.palette.primary.main}`,
    marginTop: "1rem",
    textAlign: "center",
    minWidth: "280px",
    background: "white",
  },

  roadmapMobile: {
    marginTop: "-60px",
    height: "100%",
    justifyContent: "space-evenly",
  },

  mobilePath: {
    height: "130%",
    position: "absolute",
    left: "60px",
    transform: "translateX(-50%)",

    "@media screen and (min-width: 370px)": {
      left: "65px",
    },
    "@media screen and (min-width: 400px)": {
      left: "85px",
      height: "100%",
    },
    "@media screen and (min-width: 450px)": {
      left: "125px",
    },

    [theme.breakpoints.up("sm")]: {
      left: "34%",
    },
    [theme.breakpoints.up("md")]: {
      left: "37.5%",
    },
  },

  oneMobile: {
    position: "relative",
    zIndex: 2,
  },
  twoMobile: {
    position: "relative",
    zIndex: 2,
  },
  threeMobile: {
    position: "relative",
    zIndex: 2,
  },

  oneImageMobile: {
    marginLeft: "-2%",
    width: "60px",
    height: "60px",
  },
  twoImageMobile: {
    marginLeft: "-2%",
    width: "60px",
    height: "60px",
  },
  threeImageMobile: {
    marginLeft: "-2%",
    width: "60px",
    height: "60px",
  },
  roadmapTextMobile: {
    // opacity: 0,
    maxWidth: "200px",
    background: "white",
    border: `3px dashed ${theme.palette.primary.main}`,
    padding: "0.4rem",
  },
}));
