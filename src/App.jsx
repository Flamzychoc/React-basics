//import { useState } from 'react'
import './index.css'
import Todolist from './components/todoList';
import NavBar from './components/navBar';
import Hero from './components/hero';
import Analytics from './components/Analytics';
import NewsLetter from './components/NewsLetter';
import Cards from './components/Cards';
import Footer from './components/Footer'

function App() {
/*  const products = [
    {name: 'cake', price: 4, color: "green", isPresent: true}, 
    {name: 'sweet', price: 8, color: 'red', isPresent: false}, 
    {name: 'bread', price: 16, color: 'yellow', isPresent: true}, 
    {name: 'biscuit', price: 42, color: 'gold', isPresent: true}
  ]
  const priceDiscount = products.map((product) =>{
    let category;
    if(product.color === 'green'){category = 'nature'}
    else if(product.color === 'red'){category = 'cribs'}
    else if(product.color === 'yellow')category = 'imagination';
    else category = 'important'
    return {...product, price: product.price * 0.5, category}
  })
  const affordableProducts = priceDiscount.filter((product) => product.price < 17)
  console.log(affordableProducts)
  
  const presentTotal = products.filter((product) => product.isPresent)
                                  .map(product => product.price * 0.5)
                                  .reduce((total, price) => {
                                    return total + price
                                  }, 0)
  console.log(presentTotal)                                
  console.log(priceDiscount)                                
  */
  return (
    <>
    <NavBar />
    <Hero />
    <Analytics />
    <NewsLetter />
    <Cards />
    <Footer />
    </>
  )
}

export default App
