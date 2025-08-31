import {
  createTheme,
  responsiveFontSizes,
  useTheme,
} from "@mui/material/styles";
import { createMakeStyles } from "tss-react";

const primary = "#269046";

let theme = createTheme({
  palette: {
    primary: {
      main: primary,
    },

    background: {
      default:
        "radial-gradient(97.69% 97.69% at 66.07% 63.15%, #A2CC44 0%, #279147 100%)",
    },
  },

  typography: {
    fontSize: 16,
    fontFamily: "Inter, sans-serif",

    h2: {
      fontFamily: "grinched",
    },
  },

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          background:
            "linear-gradient(93.92deg, #269046 0.43%, #A2CC44 98.88%)",
          color: "white",
          textTransform: "none",
          borderRadius: "0.5rem",
          fontSize: "1.3rem",
          fontWeight: 400,
          padding: "0.2rem 1.2rem",
        },
      },
      variants: [
        {
          props: { variant: "contained" },
          style: {
            border: "2px solid transparent",
            background: "white",
            color: primary,

            "&:hover": {
              border: "2px solid transparent",
              background: "white",
              color: primary,
            },
          },
        },
        {
          props: { variant: "outlined" },
          style: {
            background: "transparent",
            border: "2px solid white",
            color: "white",

            "&:hover": {
              background: "transparent",
              border: "2px solid white",
              color: "white",
            },
          },
        },
      ],
    },
  },
});

theme = responsiveFontSizes(theme);

export const { makeStyles } = createMakeStyles({
  useTheme,
});

export { theme };
