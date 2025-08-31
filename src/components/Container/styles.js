import { makeStyles } from "../../utils/theme";

export const useStyles = makeStyles()((theme) => ({
  root: {
    maxWidth: "80%",
    margin: "0 auto",

    [theme.breakpoints.down("md")]: {
      maxWidth: "95%",
    },
  },
}));
