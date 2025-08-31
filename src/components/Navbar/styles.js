import { makeStyles } from "../../utils/theme";

export const useStyles = makeStyles()((theme) => ({
  root: {
    background: "rgba(251, 250, 250, 0.8)",
    position: "relative",
    width: "100%",
    zIndex: 10,
  },
  container: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logo: {
    width: "160px",

    "& > img": {
      width: "100%",
    },
  },
  navLinks: {
    display: "flex",
    gap: "2rem",
  },
  navLink: {
    color: theme.palette.primary.main,
    textDecoration: "none",
    fontWeight: 400,
  },
}));
