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
import { Textarea } from "~/components/ui/Textarea";
import { User, Phone, Mail, MapPin, Calendar, User2 } from "lucide-react";

const patientSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  gender: z.enum(["male", "female", "other"]),
  phone: z.string().min(1, "Phone number is required"),
  email: z.string().email("Invalid email address"),
  address: z.string().min(1, "Address is required"),
});

type PatientFormData = z.infer<typeof patientSchema>;

export function PatientForm() {
  const form = useForm<PatientFormData>({
    resolver: zodResolver(patientSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      dateOfBirth: "",
      gender: undefined,
      phone: "",
      email: "",
      address: "",
    },
  });

  const onSubmit = async (data: PatientFormData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log("Patient data:", data);
    alert("Patient information saved successfully!");
    form.reset();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 p-6">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-br from-sky-600 to-blue-700 bg-clip-text text-transparent">
          New Patient
        </h1>
        <p className="text-gray-600 text-lg">Add a new patient to the system</p>
      </div>

      <Card className="shadow-xl border-0 bg-white/70 backdrop-blur-sm">
        <CardHeader className="text-center pb-6">
          <CardTitle className="text-2xl font-semibold text-gray-800 flex items-center justify-center gap-2">
            <User2 className="h-6 w-6 text-sky-500" />
            Patient Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              {/* Name Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700">
                        First Name
                      </FormLabel>
                      <div className="relative">
                        <FormControl>
                          <Input
                            placeholder="Enter first name"
                            className="pl-10 h-12 bg-white/80 border-gray-200 focus:border-sky-300 focus:ring-sky-200 transition-all duration-200"
                            {...field}
                          />
                        </FormControl>
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      </div>
                      <FormMessage className="text-red-500 text-xs" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700">
                        Last Name
                      </FormLabel>
                      <div className="relative">
                        <FormControl>
                          <Input
                            placeholder="Enter last name"
                            className="pl-10 h-12 bg-white/80 border-gray-200 focus:border-sky-300 focus:ring-sky-200 transition-all duration-200"
                            {...field}
                          />
                        </FormControl>
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      </div>
                      <FormMessage className="text-red-500 text-xs" />
                    </FormItem>
                  )}
                />
              </div>

              {/* Date of Birth & Gender Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="dateOfBirth"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700">
                        Date of Birth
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
                  name="gender"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700">
                        Gender
                      </FormLabel>
                      <div className="relative">
                        <FormControl>
                          <select
                            className="flex h-12 w-full rounded-lg border border-gray-200 bg-white/80 pl-10 pr-3 py-2 text-sm ring-offset-white focus:outline-none focus:ring-2 focus:ring-sky-200 focus:ring-offset-2 focus:border-sky-300 transition-all duration-200"
                            {...field}
                          >
                            <option value="">Select gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                          </select>
                        </FormControl>
                        <User2 className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      </div>
                      <FormMessage className="text-red-500 text-xs" />
                    </FormItem>
                  )}
                />
              </div>

              {/* Contact Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700">
                        Phone Number
                      </FormLabel>
                      <div className="relative">
                        <FormControl>
                          <Input
                            type="tel"
                            placeholder="Enter phone number"
                            className="pl-10 h-12 bg-white/80 border-gray-200 focus:border-sky-300 focus:ring-sky-200 transition-all duration-200"
                            {...field}
                          />
                        </FormControl>
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      </div>
                      <FormMessage className="text-red-500 text-xs" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700">
                        Email Address
                      </FormLabel>
                      <div className="relative">
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="Enter email address"
                            className="pl-10 h-12 bg-white/80 border-gray-200 focus:border-sky-300 focus:ring-sky-200 transition-all duration-200"
                            {...field}
                          />
                        </FormControl>
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      </div>
                      <FormMessage className="text-red-500 text-xs" />
                    </FormItem>
                  )}
                />
              </div>

              {/* Address */}
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700">
                      Address
                    </FormLabel>
                    <div className="relative">
                      <FormControl>
                        <Textarea
                          placeholder="Enter full address"
                          rows={3}
                          className="pl-10 bg-white/80 border-gray-200 focus:border-sky-300 focus:ring-sky-200 transition-all duration-200 resize-none"
                          {...field}
                        />
                      </FormControl>
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    </div>
                    <FormMessage className="text-red-500 text-xs" />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                disabled={form.formState.isSubmitting}
                className="w-full h-12 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-semibold shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 transition-all duration-200 transform hover:scale-[1.02]"
              >
                {form.formState.isSubmitting ? "Saving..." : "Save Patient"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
