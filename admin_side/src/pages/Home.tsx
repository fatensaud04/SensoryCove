import React from 'react'
import { useState } from 'react'
import './Home.css'
import logo from '../assets/sensory_cove_logo_bg.png'
import { useNavigate } from 'react-router-dom'
import { RiMoneyDollarCircleFill } from "react-icons/ri";
import { RiShoppingCart2Fill } from "react-icons/ri";
import { RiUserFill } from "react-icons/ri";

const Home = () => {

    const navigate = useNavigate();
    const [revenue, setRevenue] = useState<number>(5000);
    const [orders, setOrders] = useState<number>(3421);
    const [users, setUsers] = useState<number>(251);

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
        <div className='box2'>
            <div className='insight_boxes'>
                <div className='insight_box'>
                    <div className='title_box'>
                        <p className='title'>Total revenue</p>
                        <RiMoneyDollarCircleFill className='money'/>
                    </div>
                    <p className='value'>R{revenue}</p>
                </div>
                <div className='insight_box'>
                    <div className='title_box'>
                        <p className='title'>Total orders</p>
                        <RiShoppingCart2Fill className='order'/>
                    </div>
                    <p className='value'>{orders}</p>
                </div>
                <div className='insight_box'>
                    <div className='title_box'>
                        <p className='title'>Total users</p>
                        <RiUserFill className='user'/>
                    </div>
                    <p className='value'>{users}</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Home
