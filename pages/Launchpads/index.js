import Link from 'next/link';
import React from 'react';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Head from 'next/head';
import CardContent from '@mui/material/CardContent';
import { fetchLaunchpads } from '../../lib/launchpads';

const AllLaunchpads = ( { allData } ) =>  {

  return (
    <>

      <Head>
        <title>Launchpads Land</title>
      </Head>
  
      <center>
      <Breadcrumbs aria-label="breadcrumb">

        <Link style={{ color: 'inherit' }} href="/">
          Main Page
        </Link>
        <Link style={{ color: 'inherit' }} href="/Launchpads">
          All Launchpads
        </Link>

      </Breadcrumbs>


      <Card variant="outlined">

        <CardContent>
          
          <Typography variant="h1" component="h2" color="blue" gutterBottom>
              Launchpads Land
          </Typography>

          <Typography variant="h6" component="h2" color="blue" gutterBottom>
              Click on a Launchpad below!
          </Typography>

        </CardContent>

      </Card>

      <br></br>
      
      {allData.map((value) => (
      
        <Card key={value.id}>
          <Link href={{ pathname: `/Launchpads/${value.id}`}}>
                <Typography variant="h5" component="h5" gutterBottom>
                {value.full_name}
                </Typography>
          </Link>

        </Card>

        ))
        }

        </center>
        
      </>
    )
  }

 export const getStaticProps = async () => {
  const allData = await fetchLaunchpads();
  return { props: { allData } };
};

export default AllLaunchpads;