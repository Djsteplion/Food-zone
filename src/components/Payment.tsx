import { useState } from 'react'
import { useProductStore } from '../utils/store';
import { useNavigate } from 'react-router-dom';

 const Payment = () => {

 const [cardNumber, setCardNumber] = useState('');
 const [email, setEmail] = useState('');  
 const [cvv, setCvv] = useState('');   
 const [expirationDate, setExpirationDate] = useState('');  

 const grandTotal = useProductStore((state) => state.getGrandTotal());

 // Hook to handle programmatic navigation
const navigate = useNavigate();

const toAppreciation = (e: React.SyntheticEvent) => {
  e.preventDefault(); // Prevents the browser from reloading
 if(cardNumber && email && cvv && expirationDate){
 navigate('/appreciation')
 }else {
   alert("Please fill in all fields");
  }
}


  return (
    <div className="flex items-center justify-center max-h-screen bg-gray-100 p-1">
      {/* Delivery Card */}
      <div className="w-full bg-white mt-[12px] ml-[12px] mr-[12px] rounded-[10px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] lg:max-w-[490px]">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-[20px] font-bold text-gray-900 mb-2">Payment Information</h1>
          <p className="text-gray-500 text-sm">Input your card details below</p>
        </div>

        {/* Form */}
        <form className="space-y-4">
         
          <div>
            <input
              type="number"
              placeholder="Enter credit card number"
              className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-orange-400 outline-none transition-all placeholder:text-gray-400"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              required
            />
          </div>

          <div className='w-full flex justify-between flex-row gap-4 items-center'>
             <div>
                <input
                type="text"
                placeholder="Expiration Date"
                className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-orange-400 outline-none transition-all placeholder:text-gray-400"
                value={expirationDate}
                onChange={(e) => setExpirationDate(e.target.value)}
                required
                />
            </div>

            <div>
                <input
                type="text"
                placeholder="CVV"
                className="w-full ml-auto px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-orange-400 outline-none transition-all placeholder:text-gray-400"
                value={cvv}
                onChange={(e) => setCvv(e.target.value)}
                required
                />
            </div>
          </div>

          <div>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-orange-400 outline-none transition-all placeholder:text-gray-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button
            type="submit" 
            className="w-full py-4 bg-[#FF8A3D] text-white font-bold rounded-full shadow-lg shadow-orange-200 hover:bg-orange-600 transition-colors uppercase tracking-wider text-sm mt-4"
            onClick={toAppreciation}
          >
           Pay ${grandTotal.toString()}
          </button>
        </form>

      </div>
    </div>
  )
}

export default Payment