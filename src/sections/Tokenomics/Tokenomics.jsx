import { Box, Typography, useMediaQuery } from "@mui/material";
import Container from "../../components/Container/Container";
import CustomCircularProgress from "../../components/Icons/CustomCircularProgress";
import { useStyles } from "./styles";
import grinch from "../../assets/grinch.png";
import { CONTRACT_ADDRESS } from "../../utils/constants";
import { theme } from "../../utils/theme";

const Tokenomics = () => {
  const { classes } = useStyles();
  const isMd = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Box component={"section"} className={classes.root} id="tokenomics">
      <Container className={classes.container}>
        <Typography variant="h2" color="primary">
          Tokenomics
        </Typography>

        <Box className={classes.progresses}>
          <CustomCircularProgress
            value={100}
            text="100 M"
            description="Total Supply"
          />
          <CustomCircularProgress
            value={3}
            text="3%"
            description="Buy / Sell Tax"
          />
          <CustomCircularProgress value={34} text="34%" description="Presale" />
          <CustomCircularProgress
            value={17}
            text="17%"
            description="Liquidity"
          />
          <CustomCircularProgress
            value={3}
            text="3%"
            description="Marketing"
          />
        </Box>

        <Box className={classes.addressContainer}>
          <Typography
            variant={isMd ? "body2" : "h5"}
            color="white"
            fontWeight={100}
            fontSize={13}
            marginLeft={isMd ? 1 : 0}
            marginRight={isMd ? 1 : 0}
          >
            <b>{CONTRACT_ADDRESS}</b> 
          </Typography>
        </Box>
      </Container>
      <img src={grinch} className={classes.grinchImage} />
      <img src={grinch} className={classes.grinchImageRight} />
    </Box>
  );
};

export default Tokenomics;
