import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { loginSuccess } from '../store/authSlice';
import api from '../services/api';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: 'admin',
    email: 'admin',
    password: 'admin',
    role: 'patient',
    age: '',
    gender: 'Other',
    specialization: '',
    experience: '',
    fees: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      // Hardcoded bypass for testing without backend
      if (formData.email === 'admin' && formData.password === 'admin') {
         setTimeout(() => {
           const mockUser = {
             _id: 'admin123',
             name: formData.name,
             email: 'admin',
             role: formData.role
           };
           dispatch(loginSuccess({ user: mockUser, token: 'mock-token-abc' }));
           
           if (formData.role === 'doctor') {
             navigate('/doctor-dashboard');
           } else {
             navigate('/patient-dashboard');
           }
           setLoading(false);
         }, 500);
         return;
      }

      const response = await api.post('/auth/register', formData);
      dispatch(loginSuccess({ user: response.data, token: response.data.token }));
      
      if (response.data.role === 'doctor') {
        navigate('/doctor-dashboard');
      } else {
        navigate('/patient-dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center py-8">
      <div className="card w-full max-w-lg">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Create an Account</h2>
        
        {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">{error}</div>}
        
        <form onSubmit={handleRegister} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
              <input type="text" name="name" className="input" value={formData.name} onChange={handleChange} required />
            </div>
            
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
              <input type="text" name="email" className="input" value={formData.email} onChange={handleChange} required />
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <input type="password" name="password" className="input" value={formData.password} onChange={handleChange} required />
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">I am a...</label>
              <select name="role" className="input" value={formData.role} onChange={handleChange}>
                <option value="patient">Patient</option>
                <option value="doctor">Doctor</option>
              </select>
            </div>
          </div>

          {formData.role === 'patient' && (
             <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50 rounded-lg border border-slate-100">
               <div>
                 <label className="block text-sm font-medium text-slate-700 mb-1">Age</label>
                 <input type="number" name="age" className="input" value={formData.age} onChange={handleChange} required />
               </div>
               <div>
                 <label className="block text-sm font-medium text-slate-700 mb-1">Gender</label>
                 <select name="gender" className="input" value={formData.gender} onChange={handleChange}>
                   <option value="Male">Male</option>
                   <option value="Female">Female</option>
                   <option value="Other">Other</option>
                 </select>
               </div>
             </div>
          )}

          {formData.role === 'doctor' && (
             <div className="space-y-4 p-4 bg-slate-50 rounded-lg border border-slate-100">
               <div>
                 <label className="block text-sm font-medium text-slate-700 mb-1">Specialization</label>
                 <input type="text" name="specialization" className="input" value={formData.specialization} onChange={handleChange} required />
               </div>
               <div className="grid grid-cols-2 gap-4">
                 <div>
                   <label className="block text-sm font-medium text-slate-700 mb-1">Experience (Years)</label>
                   <input type="number" name="experience" className="input" value={formData.experience} onChange={handleChange} required />
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-slate-700 mb-1">Consultation Fees ($)</label>
                   <input type="number" name="fees" className="input" value={formData.fees} onChange={handleChange} required />
                 </div>
               </div>
             </div>
          )}

          <button type="submit" className="btn btn-primary w-full py-3 mt-4" disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>
        
        <p className="text-center text-slate-500 mt-6 text-sm">
          Already have an account? <Link to="/login" className="text-primary-600 font-medium hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
