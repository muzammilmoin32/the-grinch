 import React, { useState, useEffect } from "react";
import { Box } from "@mui/material";
import ReactPlayer from "react-player";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import { makeStyles } from "./utils/theme";
import Hero from "./sections/Hero/Hero";
import About from "./sections/About/About";
import Tokenomics from "./sections/Tokenomics/Tokenomics";
import Whitepaper from "./sections/Whitepaper/Whitepaper";
import Roadmap from "./sections/Roadmap/Roadmap";
import Timer from "./sections/Timer/Timer";
import Footer from "./sections/Footer/Footer";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import websiteLoader from "./assets/videos/Website loader.mp4";

gsap.registerPlugin(ScrollTrigger);

const useStyles = makeStyles()(() => ({
  root: {
    background: "white",
    minHeight: "100vh",
  },
  videoLoader: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    zIndex: 9999,

    "& div": {
      "& video": {
        objectFit: "cover",
      },
    },
  },
  video: {
    "& video": {
      width: "100vw !important",
    },
  },
}));

function App() {
  const { classes } = useStyles();
  const [videoEnded, setVideoEnded] = useState(false);
  const videoRef = React.useRef();
  useEffect(() => {
    console.log("videoEnded: ", videoEnded);
    if (videoRef.current && videoEnded) {
      videoRef.current.pause();
    }
  }, [videoEnded]);
  useEffect(() => {
    document.getElementsByTagName("body")[0].style.overflow = "hidden";
    document.getElementsByTagName("body")[0].style.height = "100vh";
    if (videoEnded) {
      gsap.to("#videoLoader", {
        opacity: 0,
        duration: 1,
        onComplete: () => {
          document.getElementsByTagName("body")[0].style.overflow = "auto";
          document.getElementsByTagName("body")[0].style.height = "auto";
          document.getElementById("videoLoader").style.display = "none";
        },
      });
      gsap.to("#mainContent", { opacity: 1, duration: 1 });
    }
  }, [videoEnded]);

  return (
    <Box component="main" className={classes.root}>
      <div id="videoLoader" className={classes.videoLoader}>
        {/* <ReactPlayer
          url={websiteLoader}
          playing={!videoEnded}
          width={"100%"}
          height={"100%"}
          muted
          onEnded={() => {
            setVideoEnded(true);
          }}
        /> */}
        <video
          ref={videoRef}
          className={classes.video}
          src={websiteLoader}
          onEnded={() => {
            setVideoEnded(true);
          }}
          autoPlay
          muted
          playsInline
          style={{
            objectFit: "cover",
            width: "100%",
            height: "100%",
          }}
        >
          <source src={websiteLoader} type="video/mp4" />
        </video>
      </div>
      <Box component="main" id="mainContent" style={{ opacity: 0 }}>
        <Hero>
          <Navbar />
        </Hero>
        <About />
        <Tokenomics />
        <Whitepaper />
        <Roadmap />
        <Timer />
        <Footer />
      </Box>
    </Box>
  );
}

export default App;
