import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMediaQuery } from "@mui/material";
import { theme } from "../utils/theme";

gsap.registerPlugin(ScrollTrigger);

const useScrollTriggerAnimation = (trigger, animations) => {
  const isMd = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger,
          start: "top 10%",
          end: "center 40%",
          scrub: 1,
        },
      });

      animations.forEach((animation) => {
        timeline.to(animation.target, animation.props, animation.position);
      });
    });

    return () => ctx.revert();
  }, [trigger, animations, isMd]);
};

export default useScrollTriggerAnimation;
