import React from "react";
import Header from "./Header.jsx";
import Main from "./MainContent.jsx";
import Footer from "./Footer.jsx";
function App() {
  return (
    <Page/>
  )
  }
function Page(){
  return(

    <React.Fragment >

     <Header/>
     <Main/>
     <Footer/>
    </React.Fragment>
  )
}
export default App;