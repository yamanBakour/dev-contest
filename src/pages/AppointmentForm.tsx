// components/appointment-form.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "~/components/ui/Button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/Form";
import { Input } from "~/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/Card";
import { Calendar, Clock, User, Stethoscope } from "lucide-react";

// Dummy patients for dropdown
const dummyPatients = [
  { id: "1", name: "John Doe" },
  { id: "2", name: "Jane Smith" },
  { id: "3", name: "Mike Johnson" },
  { id: "4", name: "Sarah Wilson" },
];

const appointmentSchema = z.object({
  patientId: z.string().min(1, "Patient is required"),
  appointmentDate: z.string().min(1, "Date is required"),
  appointmentTime: z.string().min(1, "Time is required"),
});

type AppointmentFormData = z.infer<typeof appointmentSchema>;

export function AppointmentForm() {
  const form = useForm<AppointmentFormData>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      patientId: "",
      appointmentDate: "",
      appointmentTime: "",
    },
  });

  const onSubmit = async (data: AppointmentFormData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log("Appointment data:", data);
    alert("Appointment scheduled successfully!");
    form.reset();
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 p-6">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-br from-sky-600 to-blue-700 bg-clip-text text-transparent">
          Schedule Appointment
        </h1>
        <p className="text-gray-600 text-lg">
          Book a new appointment for a patient
        </p>
      </div>

      <Card className="shadow-xl border-0 bg-white/70 backdrop-blur-sm">
        <CardHeader className="text-center pb-6">
          <CardTitle className="text-2xl font-semibold text-gray-800 flex items-center justify-center gap-2">
            <Stethoscope className="h-6 w-6 text-sky-500" />
            Appointment Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              {/* Patient Selection */}
              <FormField
                control={form.control}
                name="patientId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700">
                      Select Patient
                    </FormLabel>
                    <div className="relative">
                      <FormControl>
                        <select
                          className="flex h-12 w-full rounded-lg border border-gray-200 bg-white/80 pl-10 pr-3 py-2 text-sm ring-offset-white focus:outline-none focus:ring-2 focus:ring-sky-200 focus:ring-offset-2 focus:border-sky-300 transition-all duration-200"
                          {...field}
                        >
                          <option value="">Select a patient</option>
                          {dummyPatients.map((patient) => (
                            <option key={patient.id} value={patient.id}>
                              {patient.name}
                            </option>
                          ))}
                        </select>
                      </FormControl>
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    </div>
                    <FormMessage className="text-red-500 text-xs" />
                  </FormItem>
                )}
              />

              {/* Date & Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="appointmentDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700">
                        Appointment Date
                      </FormLabel>
                      <div className="relative">
                        <FormControl>
                          <Input
                            type="date"
                            className="pl-10 h-12 bg-white/80 border-gray-200 focus:border-sky-300 focus:ring-sky-200 transition-all duration-200"
                            {...field}
                          />
                        </FormControl>
                        <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      </div>
                      <FormMessage className="text-red-500 text-xs" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="appointmentTime"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700">
                        Appointment Time
                      </FormLabel>
                      <div className="relative">
                        <FormControl>
                          <Input
                            type="time"
                            className="pl-10 h-12 bg-white/80 border-gray-200 focus:border-sky-300 focus:ring-sky-200 transition-all duration-200"
                            {...field}
                          />
                        </FormControl>
                        <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      </div>
                      <FormMessage className="text-red-500 text-xs" />
                    </FormItem>
                  )}
                />
              </div>

              <Button
                type="submit"
                disabled={form.formState.isSubmitting}
                className="w-full h-12 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-semibold shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 transition-all duration-200 transform hover:scale-[1.02]"
              >
                {form.formState.isSubmitting
                  ? "Scheduling..."
                  : "Schedule Appointment"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
