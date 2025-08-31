import { Box, Button, Typography } from "@mui/material";
import { useCountdown } from "../../hooks/useCountdown";
import { useStyles } from "./styles";
import { useEffect } from "react";
import gsap from "gsap";
import timerGrinch from "../../assets/timer-grinch.png";

const now = Date.now();

export const CountdownTimer = () => {
  const { timeLeft } = useCountdown(now + 2 * 24 * 60 * 60 * 1000);
  const { classes } = useStyles();

  return (
    <Box className={classes.timerMain}>
      <Box className={classes.time}>
        <Typography
          variant="h4"
          fontWeight={"bold"}
          color="white"
          className={classes.timeCount}
        >
          {timeLeft.days}
        </Typography>
        <Typography variant="body1" color="primary" fontWeight="bold">
          Days
        </Typography>
      </Box>
      <Box className={classes.time}>
        <Typography
          variant="h4"
          fontWeight={"bold"}
          color="white"
          className={classes.timeCount}
        >
          {timeLeft.hours}
        </Typography>
        <Typography variant="body1" color="primary" fontWeight="bold">
          Hours
        </Typography>
      </Box>
      <Box className={classes.time}>
        <Typography
          variant="h4"
          fontWeight={"bold"}
          color="white"
          className={classes.timeCount}
        >
          {timeLeft.minutes}
        </Typography>
        <Typography variant="body1" color="primary" fontWeight="bold">
          Minutes
        </Typography>
      </Box>
      <Box className={classes.time}>
        <Typography
          variant="h4"
          fontWeight={"bold"}
          color="white"
          className={classes.timeCount}
        >
          {timeLeft.seconds}
        </Typography>
        <Typography variant="body1" color="primary" fontWeight="bold">
          Seconds
        </Typography>
      </Box>
    </Box>
  );
};

const Timer = () => {
  const { classes, cx } = useStyles();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: "#nfts",
            start: "top",
            end: "top 30%",
            scrub: 1, 
          },
        })
        .to(".bg-gradient", {
          opacity: 1,
          duration: 1.2,
          // ease: "elastic.out(0.3, 0.4)",
        })
        .to(
          ".notify-btn",
          {
            scale: 1,
            y: 0,
            // ease: "elastic.out(0.3, 0.4)",
          },
          "-=0.8"
        )
        .to(
          ".timer-grinch-image",
          {
            x: 0,
            duration: 1,
            opacity: 1,
          },
          "-=0.6"
        );
    });

    return () => ctx.revert();
  }, []);

  return (
    <Box component={"section"} className={classes.root} id="nfts">
      <Box className={classes.smallIceTop} />
      <Box className={classes.smallIceBottom} />

      <Box className={cx(classes.bgGradient, "bg-gradient")}></Box>

      <img
        src={timerGrinch}
        alt="Grinch"
        className={cx(classes.timerGrinchImage, "timer-grinch-image")}
      />

      <Box className={classes.content}>
        <Typography variant="h2" color="primary" textAlign={"center"}>
          Our NFTS Are Coming soon!!
        </Typography>
        <Typography
          className={classes.timerContent}
          textAlign={"center"}
          mt={2}
          color="primary"
        >
          The Grinch is gearing up to bring an exclusive collection of NFTs to
          Whoville! Get ready to capture and own cherished moments from the
          mischievously heartwarming world of the Grinch.
        </Typography>

        <CountdownTimer />

        <Button className={cx(classes.notifyBtn, "notify-btn")}>
          Notify Me
        </Button>
      </Box>
    </Box>
  );
};

export default Timer;
