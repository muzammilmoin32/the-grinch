import { Box, Button, Typography } from "@mui/material";
import { useStyles } from "./styles";
import Container from "../../components/Container/Container";
import theGrinch from "../../assets/the-grinch.png";
import aboutUsImage from "../../assets/about-us-image.png";
import { useEffect } from "react";
import gsap from "gsap";
import useScrollTriggerAnimation from "../../hooks/useScrollTriggerAnimation";

const About = () => {
  const { classes, cx } = useStyles();

  const animationDetails = [
    {
      target: ".theGrinchText",
      props: {
        opacity: 0.1,
        scale: 0.8,
        duration: 1.1,
        ease: "elastic.out(0.3, 0.4)",
      },
      position: "-=0.8",
    },
    {
      target: ".content-container",
      props: {
        opacity: 1,
        duration: 1.1,
      },
      position: "-=0.8",
    },
    {
      target: ".about-content",
      props: {
        y: 0,
        opacity: 1,
        duration: 1.1,
        ease: "elastic.out(0.3, 0.4)",
      },
      position: "-=0.8",
    },
    {
      target: ".about-btn-container",
      props: {
        scale: 1,
        duration: 1.1,
        ease: "elastic.out(0.3, 0.4)",
      },
      position: "-=0.8",
    },
  ];
  useScrollTriggerAnimation("#about", animationDetails);

  return (
    <Box component={"section"} className={classes.root} id="about">
      <Box className={classes.largeIce} />
      <Box className={classes.smallIce} />

      <img
        src={theGrinch}
        alt="The Grinch"
        className={cx(classes.theGrinch, "theGrinchText")}
      />

      <Container className={cx(classes.container, "content-container")}>
        <Box className={classes.contentContainer}>
          <Box className={cx(classes.aboutContent, "about-content")}>
            <Typography variant="h2" color="white">
              About Us
            </Typography>
            <Typography variant="body1" fontWeight={400} color="white" mt={2}>
              Inspired by the iconic character The Grinch, born in 1957, I'm the
              Grinch from Whoville, and yes, I've had a change of heart about
              Christmas! This festive season, I'm here to joyfully celebrate
              with all my fans, accompanied by my loyal companion Max. Together,
              we'll spread holiday cheer, deck the halls, and share gifts with
              our incredible supporters.
              <br />
              <br />
              In this special "Greeting Season," Grinch Token is all set to
              celebrate Christmas with fans worldwide. As a new meme token on
              the block, our vision is to embrace the joy of Christmas globally.
              And guess what? We've got our sights set on celebrating with none
              other than the richest man in the world, Elon Musk! Because who
              wouldn't want to share the Christmas spirit with someone who loves
              memes and Grinch as much as we do? 🎄
            </Typography>
          </Box>

          <Box className={cx(classes.btnContainer, "about-btn-container")}>
            <Button variant="contained" disableElevation>
              Buy Now
            </Button>
            <Button variant="outlined" disableElevation>
              Learn More
            </Button>
          </Box>
        </Box>
        <Box className={classes.imageContainer}>
          <img src={aboutUsImage} />
        </Box>
      </Container>
    </Box>
  );
};

export default About;
