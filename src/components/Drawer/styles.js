import { makeStyles } from "../../utils/theme";

export const useStyles = makeStyles()(() => ({
  root: {},
  logo: {
    width: "150px",

    "& img": {
      width: "100%",
    },
  },
  navlinks: {
    marginTop: "3rem",
    display: "flex",
    alignItems: "center",
    flexDirection: "column",
    gap: "1.5rem",
  },

  navlink: {
    textDecoration: "none",
    display: "block",
  },
}));
