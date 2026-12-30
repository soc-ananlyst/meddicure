import React from 'react'
import { NavLink,Link } from 'react-router-dom'
import account_icon from '../assets/user-circle.svg'
import more_icon from '../assets/horizontal-dots.svg'
import ai_icon from '../assets/bolt.svg'
import booking_icon from '../assets/grid.svg'
import {ShopContext} from "../context/ShopContext"
import { useContext } from 'react'
const MenuBottom = () => {

    const {token,setToken} = useContext(ShopContext)
  return (
    <div>
       <div id="MenuBottom" className='w-full bg-teal-600 text-white h-[75px] rounded-lg px-5 py-4 dark:text-white dark:bg-gray-800'>
        <div className='flex justify-between'>

           

            <NavLink className={'flex flex-col gap-4 items-center'} to={'/pharmacy'}>
                <i  className='fa fa-shopping-cart w-6 text-sm' alt="" ></i>
                <p className=' text-white text-sm '>Shop</p>

            </NavLink>

              <NavLink to={'/doctors'} className={'flex flex-col gap-4 items-center'}>
                 <i  className='fa fa-grip-horizontal w-6 text-sm' alt="" ></i>
                <p className='text-white text-sm '>booking</p>
                

            </NavLink>

                <NavLink className={'flex flex-col gap-4 items-center'} to={'/'}>
                     <i  className='fa fa-home w-6 text-sm' alt="" ></i>
                <p className=' text-white text-sm '>home</p>


                </NavLink>
              
            {
            token ?
            <NavLink to={"/account"} className={'flex flex-col gap-4 items-center'}>
                <i  className='fa fa-user-circle w-6' alt="" ></i>
                <p className=' text-white text-sm '>profile</p>
                
            </NavLink>

            :
             <NavLink to={"/auth0"} className={'flex flex-col gap-4 items-center'}>
                <i  className='fa fa-user-circle w-6' alt="" ></i>
                <p className=' text-white text-sm '>login</p>
                
            </NavLink>
            }

             <NavLink to={'/more'} className={'flex flex-col gap-4 items-center'}>
                 <i className='fa fa-ellipsis-h w-6' alt="" ></i>
                <p className=' text-white text-sm '>more</p>
                

            </NavLink>

            

        </div>

       </div>
    </div>
  )
}

export default MenuBottom