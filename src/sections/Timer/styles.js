import { makeStyles } from "../../utils/theme";
import timerBg from "../../assets/timer-bg.png";
import smallIce from "../../assets/small-ice.png";

export const useStyles = makeStyles()((theme) => ({
  root: {
    marginTop: "600px",
    marginBottom: "300px",
    paddingTop: "10rem",
    paddingBottom: "15rem",
    width: "100%",
    height: "100vh",
    background: `url(${timerBg})`,
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    position: "relative",

    [theme.breakpoints.down("md")]: {
      height: "100%",
      marginBottom: "160px",
    },
  },
  bgGradient: {
    overflow: "hidden",
    opacity: 0,
    width: "50vw",
    height: "50vw",
    borderRadius: "50%",
    filter: "blur(120px)",
    background: "#FBFAFA",
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    willChange: "opacity",

    [theme.breakpoints.down("md")]: {
      width: "100%",
      height: "100%",
    },
  },
  content: {
    width: "100%",
    height: "100%",
    position: "relative",
    zIndex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  timerMain: {
    marginTop: "2rem",
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "3rem",

    [theme.breakpoints.down("md")]: {
      gridTemplateColumns: "repeat(2, 1fr)",
    },
  },
  time: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  timeCount: {
    minWidth: "100px",
    minHeight: "100px",
    textAlign: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: "0.8rem",
    background: theme.palette.primary.main,
    borderRadius: "0.5rem",
  },

  timerContent: {
    maxWidth: "800px",
    padding: "0px 1rem",

    [theme.breakpoints.down("md")]: {
      maxWidth: "550px",
    },
  },

  notifyBtn: {
    marginTop: "3rem",
    padding: "0.5rem 2.5rem",
    transform: "translateY(50px) scale(2)",
    fontSize: "1.2rem",
    willChange: "transform",
  },

  smallIceTop: {
    position: "absolute",
    top: "100px",
    left: 0,
    width: "100%",
    height: "250px",
    marginTop: "-200px",
    background: `url(${smallIce})`,
    backgroundSize: "100% 100%",
    backgroundRepeat: "no-repeat",

    [theme.breakpoints.down("md")]: {
      backgroundSize: "cover",
    },
  },
  timerGrinchImage: {
    width: "18%",
    position: "absolute",
    bottom: 0,
    left: 0,
    opacity: 1,
    transform: "translateX(-100%)",

    [theme.breakpoints.down("md")]: {
      display: "none",
    },
  },

  smallIceBottom: {
    position: "absolute",
    bottom: "-160px",
    left: 0,
    zIndex: 1,
    width: "100%",
    height: "250px",
    marginTop: "-200px",
    background: `url(${smallIce})`,
    backgroundSize: "100% 100%",
    backgroundRepeat: "no-repeat",

    [theme.breakpoints.down("md")]: {
      backgroundSize: "cover",
    },
  },
}));
