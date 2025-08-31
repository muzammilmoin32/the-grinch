import { Box, CircularProgress, Typography } from "@mui/material";
import gsap from "gsap";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { makeStyles } from "../../utils/theme";

const useStyles = makeStyles()(() => ({
  circle: {
    stroke: "url(#linearColors)",
  },
  bgcircle: {
    stroke: "url(#bgLinearColors)",
    position: "absolute",
    top: 0,
    left: 0,
  },
  circleContainer: {
    position: "absolute",
  },
  bgCircleContainer: {
    position: "absolute",
  },
  description: {
    position: "absolute",
    bottom: -60,

    whiteSpace: "nowrap",
    left: "50%",
    transform: "translateX(-50%)",
  },
}));
const animVal = { value: 0 };

export default function CustomCircularProgress({
  value,
  size = 250,
  thickness = 6,
  text,
  description,
}) {
  const { classes } = useStyles();

  const [animation, setAnimation] = useState({ value: 0 });

  useEffect(() => {
    gsap.fromTo(
      animVal,
      {
        value: 0,
      },
      {
        value: value,
        duration: 0.1,
        ease: "linear",
        scrollTrigger: {
          trigger: "#tokenomics",
          start: "top 10%",
          end: "center 100%",
          scrub: 1,
        },
        onUpdate: () => {
          setAnimation({ value: animVal.value });
        },
      }
    );
  }, [value]);

  return (
    <Box
      sx={{
        position: "relative",
        width: `${size}px`,
        height: `${size}px`,
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      >
        <Typography variant="h4" color="primary" fontWeight={"bold"}>
          {text}
        </Typography>
      </Box>

      <svg style={{ position: "absolute" }}>
        <linearGradient id="linearColors" x1="0" y1="0" x2="1" y2="1">
          <stop offset="10%" stopColor="#269046" />
          <stop offset="50.25%" stopColor="#A2CC44" />
        </linearGradient>
      </svg>
      <svg style={{ position: "absolute" }}>
        <linearGradient id="bgLinearColors" x1="0" y1="0" x2="1" y2="1">
          <stop offset="20%" stopColor="rgba(38, 144, 70, 0.3)" />
          <stop offset="90%" stopColor="rgba(162, 204, 68, 0.3)" />
        </linearGradient>
      </svg>
      <CircularProgress
        variant="determinate"
        thickness={thickness}
        size={size}
        className={classes.circleContainer}
        classes={{ circle: classes.circle }}
        value={animation.value}
      />
      <CircularProgress
        variant="determinate"
        thickness={thickness}
        size={size}
        className={classes.bgCircleContainer}
        classes={{ circle: classes.bgcircle }}
        value={100}
      />

      <Typography variant="h5" fontWeight={600} className={classes.description}>
        {description}
      </Typography>
    </Box>
  );
}

CustomCircularProgress.propTypes = {
  value: PropTypes.number.isRequired,
  size: PropTypes.number,
  thickness: PropTypes.number,
  text: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
};
