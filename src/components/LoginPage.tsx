import { useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export const LoginPage = () => {
  const [manual, setManual] = useState(false);
  const [manualLink, setManualLink] = useState('');

  const handleLogin = async () => {
    if (!isSupabaseConfigured) {
      alert('Supabase is not configured. Please check environment variables.');
      return;
    }
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
      },
    });
    if (error) {
      console.error('Error logging in:', error.message);
      alert('Error logging in: ' + error.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50">
       <h1 className="text-4xl font-bold text-orange-500 mb-8">FoodFix</h1>
       <button onClick={handleLogin} className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-2xl font-bold mb-4">Login</button>
       {!manual && <button className="text-slate-400 text-xs hover:underline" onClick={() => setManual(true)}>Enter authentication link manually</button>}
       {manual && (
         <div className="flex flex-col gap-2 mt-4 w-64">
           <input 
             className="border border-slate-200 rounded-xl p-2 text-sm focus:ring-1 focus:ring-orange-500" 
             placeholder="Paste link..." 
             value={manualLink}
             onChange={(e) => setManualLink(e.target.value)}
           />
           <button onClick={() => window.location.href = manualLink} className="bg-slate-900 hover:bg-slate-800 text-white py-2 rounded-xl text-sm font-bold">Go</button>
         </div>
       )}
    </div>
  );
};
