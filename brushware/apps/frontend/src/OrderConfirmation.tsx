import React from 'react'
import { CheckCircleFill } from 'react-bootstrap-icons'
import { useLocation } from 'react-router-dom'

// order confirmation page

function OrderConfirmation() {
    const {search} = useLocation()
   const  query = React.useMemo(() => new URLSearchParams(search), [search])
  return (
    <div className='py-4'>
       <div className='flex justify-center '> <CheckCircleFill className='h-5 w-5 text-success '/></div>
    
        <p className='text-center text-lg font-bold mb-2'>You order have successfully been submited</p>
        <p className='text-center font-bold'>A confirmation email will be sent to you shortly</p>
        <p className='text-center'>Your order number is {query.get("orderId")}</p>
    </div>
  )
}

export default OrderConfirmation