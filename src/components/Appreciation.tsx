import { useProductStore } from "../utils/store";
import { useEffect } from "react";

const Appreciation = () => {
    const clearCart = useProductStore((state) => state.clearCart);

  useEffect(() => {
    // This runs once when the component is "mounted" (displayed)
    clearCart();
  }, [clearCart]);
  return (
        <div className="flex items-center justify-center max-h-screen bg-gray-100 p-1">
            {/* Main Card */}
            <div className="w-full  mt-[12px] ml-[12px] mr-[12px] bg-[#f3f4f6] rounded-[10px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.1)] lg:max-w-[450px]">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-[20px] font-bold text-gray-900 mb-2">Hurray!</h1>
                     <p className="text-gray-500 text-sm">Your food has been packaged & is on it's way to you</p>
                </div>
            </div>
        </div>
  )
}

export default Appreciation