import React from 'react'
import { useState } from 'react'
import './Orders.css'
import logo from '../assets/sensory_cove_logo_bg.png'
import { useNavigate } from 'react-router-dom'

const Home = () => {

    const navigate = useNavigate();

  return (
    <div className='home_container'>
        <div className='box1'>
            <img className='logo' src={logo}/>
            <div className='category_buttons'>
                <button className='category_button' onClick={() => navigate('/')}>Dashboard</button>
                <button className='category_button' onClick={() => navigate('/orders')}>Orders</button>
                <button className='category_button' onClick={() => navigate('/inventory')}>Inventory</button>
                <button className='category_button' onClick={() => navigate('/customers')}>Customers</button>
            </div>
        </div>
        <div className='box2'><p>Here are the orders!</p></div>
    </div>
  )
}

export default Home
