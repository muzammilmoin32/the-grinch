import { makeStyles } from "../../utils/theme";

export const useStyles = makeStyles()((theme) => ({
  root: {
    background: "linear-gradient(180deg, #A2CC44 0%, #A2CC44 100%)",
    borderTopLeftRadius: "1rem",
    borderTopRightRadius: "1rem",
  },
  logo: {
    width: "150px",
  },
  container: {
    display: "flex",
    alignItems: "center",
    // flexWrap: "wrap",
    justifyContent: "space-between",
    [theme.breakpoints.down("md")]: {
      flexDirection: "column",
      gap: "1.2rem",
    },
  },
  grinchText: {
    [theme.breakpoints.down("md")]: {
      display: "none",
    },
  },

  socialIcon: {
    width: "60px",

    "& img": {
      width: "100%",
    },
  },
}));
