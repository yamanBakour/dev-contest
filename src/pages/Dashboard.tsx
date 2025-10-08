import { useState } from 'react'
import { Button } from '../components/ui/Button'
import { Textarea } from '../components/ui/Textarea'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Appointment } from '~/interfaces'

// Dummy data
const dummyAppointments: Appointment[] = [
  {
    id: '1',
    patientId: '1',
    patientName: 'John Doe',
    doctorId: '1',
    appointmentDate: new Date().toISOString().split('T')[0],
    appointmentTime: '09:00',
    status: 'scheduled'
  },
  {
    id: '2',
    patientId: '2',
    patientName: 'Jane Smith',
    doctorId: '1',
    appointmentDate: new Date().toISOString().split('T')[0],
    appointmentTime: '10:30',
    status: 'scheduled',
    diagnosis: 'Regular checkup',
    prescriptionImage: 'prescription_1.jpg'
  },
  {
    id: '3',
    patientId: '3',
    patientName: 'Mike Johnson',
    doctorId: '1',
    appointmentDate: new Date().toISOString().split('T')[0],
    appointmentTime: '14:00',
    status: 'scheduled'
  }
]

export function Dashboard() {
  const [appointments, setAppointments] = useState<Appointment[]>(dummyAppointments)
  const [editingAppointment, setEditingAppointment] = useState<string | null>(null)
  const [diagnosis, setDiagnosis] = useState('')
  const [prescriptionImage, setPrescriptionImage] = useState<File | null>(null)

  const handleAddMedicalInfo = (appointmentId: string) => {
    const updatedAppointments = appointments.map(apt => 
      apt.id === appointmentId 
        ? { 
            ...apt, 
            diagnosis, 
            prescriptionImage: prescriptionImage ? URL.createObjectURL(prescriptionImage) : undefined 
          }
        : apt
    )
    
    setAppointments(updatedAppointments)
    setEditingAppointment(null)
    setDiagnosis('')
    setPrescriptionImage(null)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPrescriptionImage(e.target.files[0])
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Today's Appointments</h1>
        <p className="text-gray-600">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>

      <div className="grid gap-6">
        {appointments.map((appointment) => (
          <Card key={appointment.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl">{appointment.patientName}</CardTitle>
                  <p className="text-gray-600">
                    Time: {appointment.appointmentTime} | Status: 
                    <span className={`ml-1 font-semibold ${
                      appointment.status === 'completed' ? 'text-green-600' : 
                      appointment.status === 'cancelled' ? 'text-red-600' : 'text-blue-600'
                    }`}>
                      {appointment.status}
                    </span>
                  </p>
                </div>
                {!appointment.diagnosis && (
                  <Button
                    onClick={() => setEditingAppointment(appointment.id)}
                    variant="outline"
                  >
                    Add Medical Info
                  </Button>
                )}
              </div>
            </CardHeader>
            
            <CardContent>
              {appointment.diagnosis && (
                <div className="space-y-2">
                  <div>
                    <strong>Diagnosis:</strong>
                    <p className="text-gray-700">{appointment.diagnosis}</p>
                  </div>
                  {appointment.prescriptionImage && (
                    <div>
                      <strong>Prescription:</strong>
                      <p className="text-blue-600">Image uploaded</p>
                    </div>
                  )}
                </div>
              )}

              {editingAppointment === appointment.id && (
                <div className="mt-4 p-4 border rounded-lg space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Diagnosis
                    </label>
                    <Textarea
                      value={diagnosis}
                      onChange={(e) => setDiagnosis(e.target.value)}
                      placeholder="Enter diagnosis..."
                      rows={3}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Prescription (Image)
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleAddMedicalInfo(appointment.id)}
                      disabled={!diagnosis.trim()}
                    >
                      Save
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setEditingAppointment(null)}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}