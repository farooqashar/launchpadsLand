import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from 'next/link';
import Head from 'next/head';
import React, { useState } from "react";
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import Collapse from '@mui/material/Collapse';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LinkIcon from '@mui/icons-material/Link';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import { fetchLaunchpads } from '../../lib/launchpads';

const SpecificLaunchPad = ( {allData} ) =>  {
  const [expanded, setExpanded] = useState(false);
  const [favorites, setFavorites] = useState(false);
  const [open, setOpen] = useState(false);

    const handleExpandClick = () => {
      setExpanded(!expanded);
    };
  
    const handleFavorites = (favorites) => {
      (favorites? setOpen(false) : setOpen(true))
      setFavorites(!favorites);

    };
  
    const handleFavoritesClose = (_event, reason) => {
      if (reason === 'clickaway') {
        return;
      }
      setOpen(false);
    };
  
  return (
      <>

      <Head>
          <title>Selected LaunchPad Information</title>
      </Head>

      <Breadcrumbs aria-label="breadcrumb">
          <Link style={{ color: 'inherit' }} href="/">
            Main Page
          </Link>
          <Link style={{ color: 'inherit' }} href="/Launchpads">
            All Launchpads
          </Link>
          <Link style={{ color: 'inherit' }} href={`/Launchpads/${allData.id}`}>
            Specific Launchpad
          </Link>
        </Breadcrumbs>

        
      <h1 style={{ color: 'blue', textAlign: 'center' }}>Information</h1>

      <Card >

        <CardHeader
          avatar={
            <Avatar aria-label="Name" >
              LL
            </Avatar>
          }
          title= {allData.name}
          subheader = {allData.full_name}
        />

        <CardContent>
          <Typography variant="body2" color="textSecondary" component="p">
            {allData.details}
          </Typography>
        </CardContent>

        <CardActions disableSpacing>

        <IconButton aria-label="Favorites" onClick = {() => handleFavorites(favorites)}>
          {(favorites? <FavoriteIcon/> : <FavoriteBorderOutlinedIcon /> )}

        </IconButton>

        <Snackbar open={open} autoHideDuration={1500} onClose={handleFavoritesClose}>
          <MuiAlert elevation={6} variant="filled">
              {allData.name} has been added to Favorites!
          </MuiAlert>
        </Snackbar>

        <IconButton href="https://www.spacex.com/" aria-label="Link">
          <LinkIcon />
        </IconButton>

        <IconButton
          onClick={handleExpandClick}
          aria-expanded={expanded}
          aria-label="More"
        >
          <ExpandMoreIcon />
        </IconButton>

        </CardActions>

        <Collapse in={expanded} timeout="auto" unmountOnExit>

        <CardContent>
          
          <Typography paragraph>
            Locality: {allData.locality}
          </Typography>

          <Typography paragraph>
            Longitude : {allData.longitude}
          </Typography>

          <Typography paragraph>
            Time Zone : {allData.timezone}
          </Typography>

          <Typography paragraph>
            Status : {allData.status}
          </Typography>

          <Typography paragraph>
            ID : {allData.id}
          </Typography> 

        </CardContent>
        </Collapse>

      </Card>

        </>
      )
    };

    
export const getStaticProps = async (context) => {

  const allData = await fetchLaunchpads(context.params.launchpad);

  return { props: { allData } };

};

export const getStaticPaths = async () =>  {

  const launchpads = await fetchLaunchpads();
  const paths = launchpads.map(({ id }) => ({ params: { launchpad: id } }));

  return {
    paths:  paths,
    fallback: false,
  }
}


  export default SpecificLaunchPad;