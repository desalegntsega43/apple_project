import React from 'react'
import './Resources/css/bootstrap.css'
import './Resources/css/styles.css'
import Header from './Components/header/Header'
import Alert from './Components/alert/alert'
import Section1 from './Components/section1/section1'
import Section2 from './Components/section2/section2'
import Section3 from './Components/section3/section3'
import Section4 from './Components/section4/section4'
import Section5 from './Components/section5/section5'
import Section6 from './Components/section6/section6'
import Footer from './Components/footer/footer'
function App() {
  return (
    <>
    <Header/>
    <Alert/>
    <Section1/>
    <Section2/>
    <Section3/>
    <Section4/>
    <Section5/>
    <Section6/>
    <Footer/>
    </>
    
  )
}
export default App