import { AppCacheProvider } from '@mui/material-nextjs/v16-pagesRouter';

export default function App(props) {
  const { Component, pageProps } = props;

  return (
    <AppCacheProvider {...props}>
      <Component {...pageProps} />
    </AppCacheProvider>
  );
}
