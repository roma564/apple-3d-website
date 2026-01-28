import { useEffect, useRef, } from 'react'
import './App.css'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap' // named import
import { NavBar } from './components/NavBar'
import Hero from './components/Hero'
import ProductViewer from './components/ProductViewer'


import { ScrollTrigger } from 'gsap/all';
import Showcase from './components/Showcase'

gsap.registerPlugin(ScrollTrigger);


function App() {



  return (
    <>
      <div className='text-3xl font-bold  text-indigo-700'>
        <NavBar/>
        <Hero/>
        <ProductViewer/>
        <Showcase/>
      </div>
     
      


    </>
  )
}

export default App
