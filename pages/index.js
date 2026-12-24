import Link from 'next/link';
import Button from '@mui/material/Button';
import React from 'react';
import Typography from '@mui/material/Typography';
import Head from 'next/head';

const App = () =>  {

  return (

    <>

      <Head>
        <title>Launchpads Land</title>
      </Head>
          <Typography  variant="h1" component="h2" color="blue" gutterBottom>
                <center>Welcome to Launchpads Land</center>        
            </Typography>

          <Typography variant="h5" component="h2" color="blue" gutterBottom>
                <center>This is a simple interface for finding basic information about SpaceX Launchpads!</center>        
          </Typography>

          <center><Button component={Link} href="/Launchpads" variant="contained" color="primary">Click Here To Get Started</Button></center>

    </>
  )
}

export default App;        