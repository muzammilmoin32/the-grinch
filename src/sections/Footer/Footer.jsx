import { Box, IconButton, Typography } from "@mui/material";
import Container from "../../components/Container/Container";
import { useStyles } from "./styles";
import logo from "../../assets/grinch-logo.svg";
import twitter from "../../assets/twitter.svg";
import telegram from "../../assets/telegram.svg";
import reddit from "../../assets/reddit.svg";

const Footer = () => {
  const { classes } = useStyles();

  return (
    <Box className={classes.root}>
      <Container className={classes.container}>
        <img src={logo} className={classes.logo} />

        <Typography
          variant="body1"
          color="white"
          className={classes.grinchText}
        >
          The Grinch {new Date().getFullYear()}
        </Typography>

        <Box>
          {/* Twitter Link */}
          <a
            href="https://x.com/grinch__token"
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconButton className={classes.socialIcon}>
              <img src={twitter} alt="Twitter" />
            </IconButton>
          </a>

          {/* Telegram Link */}
          <a
            href="https://t.me/GrinchPortal"
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconButton className={classes.socialIcon}>
              <img src={telegram} alt="Telegram" />
            </IconButton>
          </a>

          {/* Reddit Link */}
          <a
            href="https://grinch.world"
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconButton className={classes.socialIcon}>
              <img src={reddit} alt="Reddit" />
            </IconButton>
          </a>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
