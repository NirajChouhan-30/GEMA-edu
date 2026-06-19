import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const registrationSchema = z.object({
  studentName: z.string().min(2, "Student Name is required"),

  age: z
    .string()
    .min(1, "Age is required")
    .refine((val) => Number(val) >= 8 && Number(val) <= 14, {
      message: "Age must be between 8 and 14 years",
    }),

  grade: z.string().min(1, "Grade is required"),

  parentName: z.string().min(2, "Parent Name is required"),

  phone: z.string().regex(
    /^\d{10}$/,
    "Phone number must be exactly 10 digits"
  ),

  email: z.string().email("Please enter a valid email"),

  address: z.string().min(5, "Address is required"),
});

type RegistrationFormData = z.infer<typeof registrationSchema>;

export const RegisterPage: React.FC = () => {
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      studentName: '',
      age: '',
      grade: 'Grade 1',
      parentName: '',
      phone: '',
      email: '',
      address: '',
    }
  });

  const onSubmit = async (data: RegistrationFormData) => {
    setLoading(true);
    const toastId = toast.loading('Submitting your registration...');

    try {
      const response = await axios.post(`${API_URL}/api/enquiry`, {
  studentName: data.studentName,
  age: Number(data.age),
  grade: data.grade,
  parentName: data.parentName,
  email: data.email,
  phone: data.phone,
  address: data.address,
});

      if (response.data.success) {
        toast.success(response.data.message || 'Registration submitted successfully!', { id: toastId });
        reset();
      } else {
        toast.error(response.data.message || 'Registration failed. Please try again.', { id: toastId });
      }
    } catch (error: any) {
      console.error('Registration submission error:', error);
      const errorMsg = error.response?.data?.message || 'Failed to submit registration. Please check your connection.';
      toast.error(errorMsg, { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background text-on-surface font-body-md selection:bg-secondary-fixed selection:text-on-secondary-fixed min-h-screen relative flex flex-col">
      {/* Navigation */}
      <Navbar showLinks={false} />

      <main className="pt-20 flex-1 py-12 px-4 md:px-gutter max-w-container-max-width mx-auto w-full">
        {/* Back Navigation */}
        <div className="mb-8">
          <Link className="inline-flex items-center text-primary font-label-bold text-label-bold hover:underline transition-all" to="/">
            <span className="material-symbols-outlined mr-2">arrow_back</span>
            Back to Workshop Details
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Registration Form Area */}
          <div className="lg:col-span-8">
            <div className="bg-surface-container-lowest rounded-[32px] p-8 md:p-12 soft-card border border-surface-variant">
              <header className="mb-10">
                <div className="font-headline-md text-headline-md font-black tracking-tighter text-primary dark:text-primary-fixed-dim flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined !text-[40px]">smart_toy</span>
                  ROBO-CAMP
                </div>
                <p className="text-on-surface-variant font-body-md">Join the next generation of innovators. Please fill out the details below to secure your spot.</p>
              </header>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                {/* Student Section */}
                <section>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                      <span className="material-symbols-outlined">child_care</span>
                    </div>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">Student Information</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2 group">
                      <label className="block font-label-bold text-label-bold text-on-surface-variant px-1 group-focus-within:text-primary transition-colors">Student Name</label>
                      <input 
                        {...register('studentName')}
                        className="w-full bg-surface-container-lowest border-2 border-outline-variant rounded-xl p-4 font-body-md focus:border-primary focus:ring-0 input-focus-glow transition-all outline-none" 
                        placeholder="Full name of student" 
                        type="text"
                        disabled={loading}
                      />
                      {errors.studentName && (
                        <p className="text-error text-xs px-1 mt-1 font-medium">{errors.studentName.message}</p>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2 group">
                        <label className="block font-label-bold text-label-bold text-on-surface-variant px-1 group-focus-within:text-primary transition-colors">Age</label>
                        <input 
                          {...register('age')}
                          className="w-full bg-surface-container-lowest border-2 border-outline-variant rounded-xl p-4 font-body-md focus:border-primary focus:ring-0 input-focus-glow transition-all outline-none" 
                          placeholder="Years" 
                          type="number"
                          disabled={loading}
                        />
                        {errors.age && (
                          <p className="text-error text-xs px-1 mt-1 font-medium">{errors.age.message}</p>
                        )}
                      </div>
                      <div className="space-y-2 group">
                        <label className="block font-label-bold text-label-bold text-on-surface-variant px-1 group-focus-within:text-primary transition-colors">Grade</label>
                        <select 
                          {...register('grade')}
                          className="w-full bg-surface-container-lowest border-2 border-outline-variant rounded-xl p-4 font-body-md focus:border-primary focus:ring-0 input-focus-glow transition-all outline-none"
                          disabled={loading}
                        >
                          <option value="Grade 1">Grade 1</option>
                          <option value="Grade 2">Grade 2</option>
                          <option value="Grade 3">Grade 3</option>
                          <option value="Grade 4">Grade 4</option>
                          <option value="Grade 5">Grade 5</option>
                          <option value="Grade 6">Grade 6</option>
                          <option value="Grade 7">Grade 7</option>
                          <option value="Grade 8">Grade 8</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Parent Section */}
                <section>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed">
                      <span className="material-symbols-outlined">family_restroom</span>
                    </div>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">Parent / Guardian</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2 group">
                      <label className="block font-label-bold text-label-bold text-on-surface-variant px-1 group-focus-within:text-primary transition-colors">Parent's Name</label>
                      <input 
                        {...register('parentName')}
                        className="w-full bg-surface-container-lowest border-2 border-outline-variant rounded-xl p-4 font-body-md focus:border-primary focus:ring-0 input-focus-glow transition-all outline-none" 
                        placeholder="Full name" 
                        type="text"
                        disabled={loading}
                      />
                      {errors.parentName && (
                        <p className="text-error text-xs px-1 mt-1 font-medium">{errors.parentName.message}</p>
                      )}
                    </div>
                    <div className="space-y-2 group">
                      <label className="block font-label-bold text-label-bold text-on-surface-variant px-1 group-focus-within:text-primary transition-colors">Phone Number</label>
                      <input 
                        {...register('phone')}
                        className="w-full bg-surface-container-lowest border-2 border-outline-variant rounded-xl p-4 font-body-md focus:border-primary focus:ring-0 input-focus-glow transition-all outline-none" 
                        placeholder="10-digit number" 
                        type="tel"
                        disabled={loading}
                      />
                      {errors.phone && (
                        <p className="text-error text-xs px-1 mt-1 font-medium">{errors.phone.message}</p>
                      )}
                    </div>
                    <div className="md:col-span-2 space-y-2 group">
                      <label className="block font-label-bold text-label-bold text-on-surface-variant px-1 group-focus-within:text-primary transition-colors">Parent's Email</label>
                      <input 
                        {...register('email')}
                        className="w-full bg-surface-container-lowest border-2 border-outline-variant rounded-xl p-4 font-body-md focus:border-primary focus:ring-0 input-focus-glow transition-all outline-none" 
                        placeholder="email@example.com" 
                        type="email"
                        disabled={loading}
                      />
                      {errors.email && (
                        <p className="text-error text-xs px-1 mt-1 font-medium">{errors.email.message}</p>
                      )}
                    </div>
                    <div className="md:col-span-2 space-y-2 group">
                      <label className="block font-label-bold text-label-bold text-on-surface-variant px-1 group-focus-within:text-primary transition-colors">Home Address</label>
                      <textarea 
                        {...register('address')}
                        className="w-full bg-surface-container-lowest border-2 border-outline-variant rounded-xl p-4 font-body-md focus:border-primary focus:ring-0 input-focus-glow transition-all outline-none" 
                        placeholder="Complete mailing address" 
                        rows={3}
                        disabled={loading}
                      ></textarea>
                    </div>
                  </div>
                </section>

                <div className="pt-6 border-t border-surface-variant flex flex-col md:flex-row items-center justify-between gap-6">
                  <p className="text-on-surface-variant text-label-bold font-label-bold max-w-sm">
                    By clicking 'Register Now', you agree to our Terms of Service and Privacy Policy for workshop participation.
                  </p>
                  <button 
                    className="w-full md:w-auto px-12 py-5 bg-primary text-on-primary rounded-full font-headline-sm text-headline-sm primary-button flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed" 
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="material-symbols-outlined animate-spin">sync</span> 
                        Processing...
                      </>
                    ) : (
                      <>
                        Register Now
                        <span className="material-symbols-outlined">rocket_launch</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Workshop Summary Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* Summary Card */}
            <div className="bg-primary-container text-on-primary-container rounded-[32px] p-8 soft-card relative overflow-hidden">
              {/* Decorative Circle */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full"></div>
              <div className="relative z-10">
                <span className="inline-block px-4 py-1 bg-white/20 rounded-full font-label-bold text-label-bold mb-4">Workshop Details</span>
                <h3 className="font-headline-sm text-headline-sm mb-6 leading-tight">AI &amp; Robotics Summer Workshop</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <span className="material-symbols-outlined opacity-80 mt-1">calendar_month</span>
                    <div>
                      <p className="font-label-bold text-label-bold opacity-70">DATE</p>
                      <p className="font-body-lg text-body-lg font-bold">15 July 2026</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="material-symbols-outlined opacity-80 mt-1">schedule</span>
                    <div>
                      <p className="font-label-bold text-label-bold opacity-70">TIMING</p>
                      <p className="font-body-lg text-body-lg font-bold">10:00 AM - 4:00 PM</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="material-symbols-outlined opacity-80 mt-1">payments</span>
                    <div>
                      <p className="font-label-bold text-label-bold opacity-70">REGISTRATION FEE</p>
                      <p className="text-headline-sm font-headline-sm">₹2,999</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="bg-surface-container-high rounded-[32px] p-8 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-tertiary-container text-on-tertiary-container flex items-center justify-center">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 1' }}>verified_user</span>
                </div>
                <div>
                  <p className="font-label-bold text-label-bold text-on-surface">Certified Instructors</p>
                  <p className="text-on-surface-variant text-[12px]">Expert mentorship from industry pros.</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary-container text-on-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 1' }}>science</span>
                </div>
                <div>
                  <p className="font-label-bold text-label-bold text-on-surface">Hands-on Kits</p>
                  <p className="text-on-surface-variant text-[12px]">Individual robotics kits included.</p>
                </div>
              </div>
            </div>

            {/* Visual Asset */}
            <div className="rounded-[32px] overflow-hidden aspect-[4/3] relative soft-card border border-surface-variant">
              <img 
                className="w-full h-full object-cover" 
                alt="A bright, colorful photograph of a modern STEM laboratory for children." 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCV_id7XaL_-vqtlCVCmWrRWDKScv2Pt2r3gDzTtMgtrHWBwwkFAVKbKg6GCFGTXLt9djqkSmIkahICvkAq6bwTuAxcHTG1V_MR9BPVukonUaeili2ck4r_9dss7J-kSCLhr50eMF42KcmzvLyflx5iFFo1Lvl-o-rzY7sTbLZUGnJhPF3bSKxCbgMuPj-tgjv6JPH_pZ0JTbm2k9jELdHo-97bcQ_30DH_S9pPHzI_HFAyikaUnQYgODKIpW_t-tOQEEp27NYnvQ"
              />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default RegisterPage;
