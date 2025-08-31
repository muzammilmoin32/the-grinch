import { Box, useMediaQuery } from "@mui/material";
import { useStyles } from "./styles";
import beads from "../../assets/beads.png";
import maxGrinch from "../../assets/max-grinch.png";
import theGrinch from "../../assets/the-grinch.png";
import PropTypes from "prop-types";
import { useEffect } from "react";
import gsap from "gsap";
import { theme } from "../../utils/theme";
import { ScrollTrigger } from "gsap/ScrollTrigger"; 

gsap.registerPlugin(ScrollTrigger); 
const Hero = ({ children }) => {
  const { classes, cx } = useStyles();
  const isMd = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: "#home",
            start: "top 10%",
            end: "center 10%",
            scrub: 1,
          },
        })
        .from(
          ".scale-down-grinch-text",
          {
            width: "150%",
            delay: 0.3,
            duration: 2,
            ease: "elastic.out(0.3, 0.2)",
          },
          "scale-down"
        )
        .from(
          ".scale-down-grinch-char",
          {
            width: "100%",
            delay: 0.3,
            duration: 2,
            ease: "elastic.out(0.3, 0.2)",
          },
          "scale-down"
        )
        .to(
          ".scale-down-beads",
          {
            scale: 1,
            delay: 0.3,
            duration: 2,
            ease: "elastic.out(0.3, 0.2)",
          },
          "scale-down"
        );
    });

    return () => ctx.revert();
  }, [isMd]);

  return (
    <Box component="section" className={classes.root} id="home">
      {children}
      <img
        src={theGrinch}
        alt="The Grinch"
        className={cx(classes.grinchTextImage, "scale-down-grinch-text")}
      />
      {/* <img src={beads} className={cx(classes.beadsImage, "scale-down-beads")} /> */}
      <img
        src={maxGrinch}
        alt="Max Grinch"
        className={cx(classes.grinchCharImage, "scale-down-grinch-char")}
      />
    </Box>
  );
};

Hero.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Hero;
