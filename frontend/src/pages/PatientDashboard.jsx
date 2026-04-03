import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { User, Calendar, Clock, Contact, FileText } from 'lucide-react';
import api from '../services/api';

const PatientDashboard = () => {
  const { user } = useSelector(state => state.auth);
  const [activeTab, setActiveTab] = useState('doctors');
  
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        if (activeTab === 'doctors') {
          const res = await api.get('/doctors');
          setDoctors(res.data);
        } else if (activeTab === 'appointments') {
          const res = await api.get('/appointments');
          setAppointments(res.data);
        } else if (activeTab === 'prescriptions') {
          const res = await api.get(`/prescriptions/${user._id}`);
          setPrescriptions(res.data);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [activeTab, user._id]);

  const handleBookAppointment = async (doctorId) => {
    try {
      const date = prompt('Enter date (YYYY-MM-DD):', '2026-05-01');
      if (!date) return;
      const time = prompt('Enter time (HH:MM AM/PM):', '10:00 AM');
      if (!time) return;

      await api.post('/appointments', { doctorId, date, time });
      alert('Appointment booked successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Error booking appointment');
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-6">
      {/* Sidebar */}
      <div className="w-full md:w-64 flex-shrink-0">
        <div className="card p-4 flex flex-col gap-2">
          <div className="p-4 bg-slate-50 rounded-xl mb-4 border border-slate-100 flex items-center gap-3">
             <div className="bg-primary-100 p-2 rounded-full">
               <User className="text-primary-600 w-6 h-6" />
             </div>
             <div>
               <p className="text-sm text-slate-500">Patient</p>
               <h3 className="font-bold text-slate-800">{user?.name}</h3>
             </div>
          </div>
          
          <button 
            onClick={() => setActiveTab('doctors')}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${activeTab === 'doctors' ? 'bg-primary-50 text-primary-700 font-medium' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Contact className="w-5 h-5" /> Find a Doctor
          </button>
          
          <button 
            onClick={() => setActiveTab('appointments')}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${activeTab === 'appointments' ? 'bg-primary-50 text-primary-700 font-medium' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Calendar className="w-5 h-5" /> My Appointments
          </button>
          
          <button 
            onClick={() => setActiveTab('prescriptions')}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${activeTab === 'prescriptions' ? 'bg-primary-50 text-primary-700 font-medium' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <FileText className="w-5 h-5" /> Prescriptions
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {loading ? (
          <div className="card h-64 flex items-center justify-center text-slate-500">
            <Clock className="w-6 h-6 animate-spin mr-2" /> Loading...
          </div>
        ) : (
          <div className="space-y-4">
            {activeTab === 'doctors' && (
              <>
                <h2 className="text-2xl font-bold text-slate-800 mb-6">Available Doctors</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {doctors.map(doctor => (
                    <div key={doctor._id} className="card flex flex-col items-start gap-4">
                      <div>
                        <h3 className="font-bold text-lg text-slate-800">Dr. {doctor.userId?.name}</h3>
                        <p className="text-primary-600 font-medium">{doctor.specialization}</p>
                      </div>
                      <div className="text-sm text-slate-500 space-y-1">
                        <p>Experience: {doctor.experience} Years</p>
                        <p>Fee: ${doctor.fees}</p>
                      </div>
                      <button 
                        onClick={() => handleBookAppointment(doctor.userId._id)}
                        className="btn btn-primary w-full mt-2"
                      >
                        Book Appointment
                      </button>
                    </div>
                  ))}
                </div>
              </>
            )}

            {activeTab === 'appointments' && (
              <>
                <h2 className="text-2xl font-bold text-slate-800 mb-6">My Appointments</h2>
                <div className="flex flex-col gap-4">
                  {appointments.length === 0 ? (
                    <p className="text-slate-500">No appointments found.</p>
                  ) : appointments.map(apt => (
                    <div key={apt._id} className="card flex items-center justify-between">
                      <div>
                        <h3 className="font-bold text-slate-800">Dr. {apt.doctorId?.name}</h3>
                        <p className="text-slate-500 text-sm">{new Date(apt.date).toLocaleDateString()} at {apt.time}</p>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                        apt.status === 'approved' ? 'bg-green-100 text-green-700' :
                        apt.status === 'rejected' ? 'bg-red-100 text-red-700' :
                        'bg-amber-100 text-amber-700'
                      }`}>
                        {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {activeTab === 'prescriptions' && (
              <>
                <h2 className="text-2xl font-bold text-slate-800 mb-6">My Prescriptions</h2>
                <div className="flex flex-col gap-4">
                  {prescriptions.length === 0 ? (
                    <p className="text-slate-500">No prescriptions found.</p>
                  ) : prescriptions.map(pres => (
                    <div key={pres._id} className="card space-y-4">
                      <div className="border-b border-slate-100 pb-4">
                        <h3 className="font-bold text-slate-800">Prescribed by Dr. {pres.doctorId?.name}</h3>
                        <p className="text-sm text-slate-500">{new Date(pres.createdAt).toLocaleDateString()}</p>
                      </div>
                      <ul className="space-y-2">
                        {pres.medicines.map((med, idx) => (
                           <li key={idx} className="flex flex-col bg-slate-50 p-3 rounded-lg">
                             <span className="font-medium text-slate-800">{med.name}</span>
                             <span className="text-sm text-slate-500">{med.dosage} for {med.duration}</span>
                           </li>
                        ))}
                      </ul>
                      {pres.notes && <p className="text-sm text-slate-600 bg-blue-50 p-3 rounded-lg">{pres.notes}</p>}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientDashboard;
