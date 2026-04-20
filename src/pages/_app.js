import "@/styles/globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect } from "react";
import Header from "@/components/Navbar";
import Footer from "@/components/Footer";


export default function App({ Component, pageProps }) {
  useEffect(() => {
    import ("bootstrap/dist/js/bootstrap.min.js");
    
  })
  if (Component.getLayout) {
    return Component.getLayout(<Component {...pageProps} /> )
  }
  return <> <Header /> <Component {...pageProps} /> 
    <Footer/>
  </> ;
}
