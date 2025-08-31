import { Box, Typography, useMediaQuery } from "@mui/material";
import { useEffect, useRef, useState } from "react";
import one from "../../assets/one.svg";
import roadmapGrinch from "../../assets/roadmap-grinch.png";
import standingGrinch from "../../assets/standing-grinch.png";
import three from "../../assets/three.svg";
import two from "../../assets/two.svg";
import Container from "../../components/Container/Container";
import { useStyles } from "./styles";
import gsap from "gsap";
import roadmapPath from "../../assets/roadmap-path.png";
import { theme } from "../../utils/theme";
// import mobileRoadmapPath from "../../assets/mobile-roadmap-path.png";
import mobileRoadmapPath from "../../assets/mobilePath.png";

const Roadmap = () => {
  const { classes, cx } = useStyles();
  const firstRef = useRef(null);
  const secondRef = useRef(null);
  const thirdRef = useRef(null);

  const isLg = useMediaQuery(theme.breakpoints.down("lg"));
  const mouseOverAnim = useRef();
  const scaleDownAnim = useRef();
  const [scaleDown, setScaleDown] = useState(false);

  const [isEnterAnimCompleted, setIsEnterAnimCompleted] = useState(false);

  useEffect(() => {
    let ctx;

    ctx = gsap.context(() => {
      if (!mouseOverAnim.current && !scaleDownAnim.current) return;
      if (isEnterAnimCompleted) {
        mouseOverAnim.current.play();
      } else {
        mouseOverAnim.current.reverse();
      }

      if (scaleDown) {
        scaleDownAnim.current.play();
      } else {
        scaleDownAnim.current.reverse();
      }
    });

    return () => {
      if (ctx) ctx.revert();
    };
  }, [isEnterAnimCompleted, scaleDown]);

  useEffect(() => {
    if (!secondRef.current) return;

    mouseOverAnim.current = gsap
      .timeline({})
      .to(".roadmap-grinch", {
        opacity: 0,
        duration: 0.2,
      })
      .to(".standing-grinch", {
        opacity: 1,
        duration: 0.2,
      })
      .pause();

    scaleDownAnim.current = gsap
      .to(".roadmap-grinch", {
        scale: 0.7,
        y: 100,
        duration: 0.2,
      })
      .pause();

    firstRef.current.addEventListener("mouseenter", () => {
      setIsEnterAnimCompleted(true);
    });

    firstRef.current.addEventListener("mouseleave", () => {
      setIsEnterAnimCompleted(false);
    });

    secondRef.current.addEventListener("mouseenter", () => {
      setScaleDown(true);
    });

    secondRef.current.addEventListener("mouseleave", () => {
      setScaleDown(false);
    });

    thirdRef.current.addEventListener("mouseenter", () => {
      setIsEnterAnimCompleted(true);
    });
    thirdRef.current.addEventListener("mouseleave", () => {
      setIsEnterAnimCompleted(false);
    });
  }, []);

  return (
    <Box component={"section"} className={classes.root} id="roadmap">
      <Typography
        variant="h2"
        color="primary"
        textAlign={"center"}
        pt={10}
        pb={10}
      >
        Our Roadmap
      </Typography>
      <Container className={classes.container}>
        {isLg ? (
          <Box className={classes.roadmapMain}>
            <Box className={classes.roadmapMobile}>
              <img
                src={mobileRoadmapPath}
                alt="Roadmap Path"
                className={classes.mobilePath}
              />

              <Box className={classes.oneMobile}>
                <Box className={classes.roadmapDetailsMobile}>
                  <img src={one} className={classes.oneImageMobile} />

                  <Typography
                    variant="body1"
                    className={classes.roadmapTextMobile}
                  >
                    • Website Development <br />
                    • Smart Contract Development <br />
                    • Growing Socials <br />
                    • Whitepaper Release <br />
                    • KYC With Pinksale <br />
                    • Audit <br />
                    • Fairlaunch on Pinksale <br />
                  </Typography>
                </Box>
              </Box>

              <Box className={classes.twoMobile}>
                <Box className={classes.roadmapDetailsMobile}>
                  <img src={two} className={classes.twoImageMobile} />

                  <Typography
                    variant="body1"
                    className={classes.roadmapTextMobile}
                  >
                    • Post Launch Marketing <br />
                    • Pancakeswap Listing <br />
                    • CMC & CG Listing <br />
                    • Grinch NFTs <br />
                    • Burnt Event <br />
                    • More Marketing <br />
                    • CEX Listing <br />
                  </Typography>
                </Box>
              </Box>

              <Box className={classes.threeMobile}>
                <Box className={classes.roadmapDetailsMobile}>
                  <img src={three} className={classes.threeImageMobile} />
                  <Typography
                    variant="body1"
                    className={classes.roadmapTextMobile}
                  >
                    • 5000 Holders <br />
                    • Tier 1 CEX Listing <br />
                    • Partnership <br />
                    • Growing Team <br />
                    • Marketing <br />
                    • More CEX Listing <br />
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        ) : (
          <Box className={classes.roadmapBox}>
            <img
              src={roadmapPath}
              alt="Roadmap Path"
              className={classes.roadmapPath}
            />

            <img
              src={roadmapGrinch}
              className={cx(classes.roadmapGrinch, "roadmap-grinch")}
            />
            <img
              src={standingGrinch}
              className={cx(classes.standingGrinch, "standing-grinch")}
            />

            <Box className={classes.one} ref={firstRef}>
              <Box className={classes.roadmapDetails}>
                <img src={one} />

                <Typography variant="body1" className={classes.roadmapText}>
                  • Website Development <br />
                  • Smart Contract Development <br />
                  • Growing Socials <br />
                  • Whitepaper Release <br />
                  • KYC With Pinksale <br />
                  • Audit <br />
                  • Fairlaunch on Pinksale <br />
                </Typography>
              </Box>
            </Box>

            <Box className={classes.two} ref={secondRef}>
              <Box className={classes.roadmapDetails}>
                <img src={two} />

                <Typography variant="body1" className={classes.roadmapText}>
                  • Post Launch Marketing <br />
                  • Pancakeswap Listing <br />
                  • CMC & CG Listing <br />
                  • Grinch NFTs <br />
                  • Burnt Event <br />
                  • More Marketing <br />
                  • CEX Listing <br />
                </Typography>
              </Box>
            </Box>

            <Box className={classes.three} ref={thirdRef}>
              <Box className={classes.roadmapDetails}>
                <img src={three} />
                <Typography variant="body1" className={classes.roadmapText}>
                  • 5000 Holders <br />
                  • Tier 1 CEX Listing <br />
                  • Partnership <br />
                  • Growing Team <br />
                  • Marketing <br />
                  • More CEX Listing <br />
                </Typography>
              </Box>
            </Box>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default Roadmap;
