import Fz from "./Fz";
import { useState, useEffect } from 'react';
import {supabase} from '../utils/supabaseClient'
import type { User } from '@supabase/supabase-js'
import { useNavigate } from 'react-router-dom';

const Authentication = () => {

const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const [, setUser] = useState<User | null>(null);
const [error, setError] = useState('');
const [success, setSuccess] = useState(false);
const [loading, setLoading] = useState(false);
const [account, setAccount] = useState(false);
const navigate = useNavigate();

const handleSignUp =  async () => {
    setError('');
    setLoading(true);
    const {data, error} = await supabase.auth.signUp({email,password});
    setLoading(false);

    if (error) return setError(error.message);

    setUser(data.user);
    // 5. Redirect to log in Page
      if (data.user) {
        setAccount(false);
        setSuccess(true);
      }
      
    
}

const handleLogin =  async () => {
    setSuccess(false);
    setError('');
    setLoading(true);
    const {data, error} = await supabase.auth.signInWithPassword({email,password});
    setLoading(false);

    if (error) return setError(error.message);

    setUser(data.user);
}

// to keep session + react to changes
useEffect(() => {

    const init = async () => {
        //1. Get the current session from supabase
        const { data: { session } } = await supabase.auth.getSession();
        //2. if a user is logged in, setUser updates the state with user data, else null
        setUser(session?.user ?? null);
    };

    init();

    //3. Listen to authentication state changes (login, logout, refresh)
    const { data: { subscription } } =
        supabase.auth.onAuthStateChange((_event, session) => {
    // 4. Update the user state whenever auth changes
     setUser(session?.user ?? null);

     // 5. Redirect to cart on SIGNED_IN event
      if (session) {
        navigate('/cart');
      }
    });


    // 6. Cleanup: unsubscribe (prevents memeory leaks or duplicated subscriptions)
    return () => subscription.unsubscribe();


}, [])

  return (
    <div  className="w-full flex flex-row items-center lg:pl-[50px]">
        <Fz />
        {account? 
        (
            <>
                <div className="w-full  ml-[12px] mt-[12px] mr-[12px] flex items-center justify-center max-h-screen bg-gray-100 p-1 lg:ml-[120px] lg:max-w-[400px]">
                {/* Main Card */}
                <div className="w-full bg-white rounded-[10px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] lg:min-w-[400px] lg:rounded-3xl">
                    
                    {/* Header */}
                    <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Your Account</h1>
                    <p className="text-gray-500 text-sm">Join Food Zone Today!</p>
                    </div>
                    {error && <p className="text-[red]">{error}</p>}
                    {/* Form */}
                    <form className="space-y-4">
                    <div>
                        <input
                        type="email"
                        placeholder="Email"
                        className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-orange-400 outline-none transition-all placeholder:text-gray-400"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        />
                    </div>

                    <div>
                        <input
                        type="password"
                        placeholder="Password"
                        className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-orange-400 outline-none transition-all placeholder:text-gray-400"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        />
                    </div>

                    <button
                        type="submit" 
                        className="w-full py-4 bg-[#FF8A3D] text-white font-bold rounded-full shadow-lg shadow-orange-200 hover:bg-orange-600 transition-colors uppercase tracking-wider text-sm mt-4"
                        disabled = {loading}
                        onClick={handleSignUp}
                    >
                         {loading ? 'Please Wait' : 'Sign Up'}
                    </button>
                    </form>

                    {/* Footer Link */}
                    <div className="mt-8 text-center">
                    <p className="text-gray-400 text-sm" onClick={() => setAccount(false)}>
                        Already have an account? <span className="text-orange-500 font-semibold cursor-pointer">Sign In</span>
                    </p>
                    </div>
                </div>
             </div>

            </>
        ) : (
             <div className="w-full mr-[12px] mt-[12px] ml-[12px] flex items-center justify-center max-h-screen bg-gray-100 p-1 lg:ml-[120px] lg:max-w-[400px]">
                {/* Main Card */}
                <div className="w-full bg-[white] rounded-[10px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.09)] lg:min-w-[400px] lg:rounded-3xl">
                    
                    {/* Header */}
                    <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
                    <p className="text-gray-500 text-sm">Sign In To Your Account</p>
                    </div>
                    {success && <p className="text-[green]">Sign Up was successful <br/>
                        <span className="text-[red]">But you have to verify email first,
                        check your email<br/> for the verification link from Supabase</span></p>}
                     {error && <p className="text-[#FF8233]">{error}</p>}
                    {/* Form */}
                    <form className="space-y-4">
                    <div>
                        <input
                        type="email"
                        placeholder="Email"
                        className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-orange-400 outline-none transition-all placeholder:text-gray-400"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        />
                    </div>

                    <div>
                        <input
                        type="password"
                        placeholder="Password"
                        className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-orange-400 outline-none transition-all placeholder:text-gray-400"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        />
                    </div>

                    <button
                        type="submit" 
                        className="w-full py-4 bg-[#FF8A3D] text-white font-bold rounded-full shadow-lg shadow-orange-200 hover:bg-orange-600 transition-colors uppercase tracking-wider text-sm mt-4"
                        disabled = {loading || !email || !password}
                        onClick={handleLogin}
                    >
                       {loading ? 'Please Wait' : 'Sign In'}
                    </button>
                    </form>

                    {/* Footer Link */}
                    <div className="mt-8 text-center">
                    <p className="text-gray-400 text-sm" onClick={() => setAccount(true)}>
                        Don't have an account? <span className="text-orange-500 font-semibold cursor-pointer">Sign Up</span>
                    </p>
                    </div>
                </div>
             </div>
        )}
    </div>
  )
}

export default Authentication