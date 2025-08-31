import { makeStyles } from "../../utils/theme";
import snowfall from "../../assets/videos/snowfall2.gif";

export const useStyles = makeStyles()((theme) => ({
  root: {
    // background: theme.palette.background.default,
    position: "relative",
    width: "100%",
    height: "100vh",
    overflow: "hidden",
    backgroundImage: `url(${snowfall})`,
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
  },
  beadsImage: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transform: "scale(1.3)",
  },
  grinchCharImage: {
    width: "50%",
    position: "absolute",
    top: "60%",
    left: "50%",
    transform: "translate(-50%, -50%)",

    [theme.breakpoints.down("md")]: {
      width: "80%",
      top: "80%",
    },
  },
  grinchTextImage: {
    width: "100%",
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
  },
}));
