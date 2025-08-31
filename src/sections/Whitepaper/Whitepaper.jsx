import { Box, Button, Typography } from "@mui/material";
import { useStyles } from "./styles";
import Container from "../../components/Container/Container";
import whitepaperBook from "../../assets/whitepaper-book.png";
import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger"; // Import the ScrollTrigger plugin

gsap.registerPlugin(ScrollTrigger);

const Whitepaper = () => {
  const { classes, cx } = useStyles();

  useEffect(() => {
    gsap.set(".whitepaper-content, .whitepaper-btn, .whitepaper-book", {
      yPercent: -200,
      rotate: -360,
      opacity: 0,
    });

    gsap.to(".whitepaper-content", {
      scrollTrigger: {
        trigger: "#whitepaper",
        start: "top 10%",
        end: "center 40%",
        scrub: 1,
      },
      yPercent: 0,
      duration: 1.3,
      ease: "elastic.out(0.3, 0.4)",
      opacity: 1,
    });

    gsap.to(".whitepaper-book", {
      scrollTrigger: {
        trigger: "#whitepaper",
        start: "top 10%",
        end: "center 40%",
        scrub: 1,
      },
      yPercent: 0,
      duration: 1.3,
      rotate: 0,
      opacity: 1,
      ease: "elastic.out(0.1, 0.2)",
    });

    gsap.to(".whitepaper-btn", {
      scrollTrigger: {
        trigger: "#whitepaper",
        start: "top 10%",
        end: "center 40%",
        scrub: 1,
      },
      yPercent: 0,
      duration: 1.3,
      opacity: 1,
      ease: "elastic.out(0.1, 0.2)",
    });
  }, []);

  return (
    <Box className={classes.root} id="whitepaper">
      <Box className={classes.smallIce} />

      <Container className={classes.container}>
        <Box className={classes.whitepaperContent}>
          <Box className={"whitepaper-content"}>
            <Typography variant="h2" color="white">
              Our Whitepaper
            </Typography>

            <Typography variant="body1" color="white" maxWidth={500} mt={4}>
              Our detailed whitepaper delves into the technical aspects and the
              whimsical inspiration behind GrinhCoin. Download it to explore the
              full story of our Grinch-inspired project.
            </Typography>
          </Box>

          <Button
            variant="contained"
            disableElevation
            sx={{ p: 1.5, mt: 8 }}
            onClick={() => window.open("/Grinch_Whitepaper.pdf", "_blank")}
            className={"whitepaper-btn"}
          >
            Download Whitepaper
          </Button>
        </Box>
        <Box className={cx(classes.whitepaperBook, "whitepaper-book")}>
          <img src={whitepaperBook} alt="Whitepaper" />
        </Box>
      </Container>
    </Box>
  );
};

export default Whitepaper;
