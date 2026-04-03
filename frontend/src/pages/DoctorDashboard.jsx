import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { User, Calendar, FileText, Check, X } from 'lucide-react';
import api from '../services/api';

const DoctorDashboard = () => {
  const { user } = useSelector(state => state.auth);
  const [activeTab, setActiveTab] = useState('appointments');
  
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const res = await api.get('/appointments');
      setAppointments(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'appointments') {
      fetchAppointments();
    }
  }, [activeTab]);

  const handleUpdateStatus = async (id, status) => {
    try {
      await api.put(`/appointments/${id}`, { status });
      fetchAppointments();
    } catch (err) {
      alert(err.response?.data?.message || 'Error updating appointment');
    }
  };

  const handleAddPrescription = async (patientId) => {
    const medName = prompt('Medicine Name:');
    if (!medName) return;
    const dosage = prompt('Dosage:');
    const duration = prompt('Duration:');
    const notes = prompt('Notes:');

    try {
      await api.post('/prescriptions', {
        patientId,
        medicines: [{ name: medName, dosage, duration }],
        notes
      });
      alert('Prescription added successfully!');
    } catch (err) {
      alert('Error adding prescription');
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
               <p className="text-sm text-slate-500">Doctor</p>
               <h3 className="font-bold text-slate-800">Dr. {user?.name}</h3>
             </div>
          </div>
          
          <button 
            onClick={() => setActiveTab('appointments')}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${activeTab === 'appointments' ? 'bg-primary-50 text-primary-700 font-medium' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Calendar className="w-5 h-5" /> Manage Appointments
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {activeTab === 'appointments' && (
          <>
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Upcoming Appointments</h2>
            {loading ? (
              <p>Loading...</p>
            ) : (
              <div className="flex flex-col gap-4">
                {appointments.length === 0 ? (
                  <p className="text-slate-500">No appointments scheduled.</p>
                ) : appointments.map(apt => (
                  <div key={apt._id} className="card flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div>
                      <h3 className="font-bold text-lg text-slate-800">{apt.patientId?.name}</h3>
                      <p className="text-slate-500">{new Date(apt.date).toLocaleDateString()} at {apt.time}</p>
                    </div>
                    
                    <div className="flex items-center gap-2 w-full md:w-auto">
                      {apt.status === 'pending' && (
                        <>
                          <button 
                            onClick={() => handleUpdateStatus(apt._id, 'approved')}
                            className="bg-green-100 text-green-700 p-2 rounded-lg hover:bg-green-200 transition-colors flex-1 md:flex-none flex justify-center"
                            title="Approve"
                          >
                            <Check className="w-5 h-5" />
                          </button>
                          <button 
                            onClick={() => handleUpdateStatus(apt._id, 'rejected')}
                            className="bg-red-100 text-red-700 p-2 rounded-lg hover:bg-red-200 transition-colors flex-1 md:flex-none flex justify-center"
                            title="Reject"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </>
                      )}
                      {apt.status === 'approved' && (
                        <button
                           onClick={() => handleAddPrescription(apt.patientId._id)}
                           className="btn btn-primary flex items-center gap-2 w-full md:w-auto"
                        >
                           <FileText className="w-4 h-4" /> Prescribe
                        </button>
                      )}
                      
                      {apt.status !== 'pending' && (
                         <div className={`px-3 py-1 rounded-full text-sm font-medium ml-2 ${
                          apt.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default DoctorDashboard;
