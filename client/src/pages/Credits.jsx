import React, { useState, useEffect } from 'react';

import { dummyPlans } from '../assets/assets'

function Credits() {

  const [plans , setPlans] = useState([])
  const [loading , setLoading] = useState(true)

  const fetchPlans = async () => {
    setPlans(dummyPlans)
    setLoading(false)
  }

  useEffect(()=> {
    fetchPlans()
  },[])

  return (
<div className="max-w-7xl h-screen overflow-y-scroll mx-auto px-5 py-5 md:px-10 xl:px-30 2xl:pr-40 dark:bg-[#121212] bg-white transition-colors duration-500 ease-in-ou">
    
<h2 className='text-3xl font-semibold text-center mb-8 text-gray-800 dark:text-white'>Credits Plan</h2>

    <div className='flex flex-wrap justify-center gap-8'>
      {plans.map((plan)=>(
        <div key={plan._id} className= {`border border-gray-200 dark:border-purple-700 rounded-lg shadow hover:shadow-lg transition-shadow p-6 min-w-[300px] flex flex-col ${plan._id === "pro" ? "bg-purple-50 dark:bg-purple-900" : "bg-white dark:bg-transparent" }`}>
          <div className='flex-1'>
            <h3 className='text-xl font-semibold text-gray-900 dark:text-white mb-2'>{plan.name}</h3>
            <p>${plan.price}
              <span>{' '}/{plan.credits} credits</span>
            </p>
           <ul className="list-disc list-inside text-sm text-gray-700 dark:text-purple-200 space-y-1">
  {plan.features.map((feature, index) => (
    <li key={index}>{feature}</li>
  ))}
</ul>
          </div>
          <button className='mt-6 bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-medium py-2 rounded transition-colors cursor-pointer'>Buy Now</button>
        </div>
      ))}

    </div>
   </div>
  )
}

export default Credits