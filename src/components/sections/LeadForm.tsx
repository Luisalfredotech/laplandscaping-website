"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckCircle2, Loader2 } from "lucide-react";
import { cities } from "@/data/cities";
import { services } from "@/data/services";

const schema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email"),
  city: z.string().min(1, "Please select your city"),
  service: z.string().min(1, "Please select a service"),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

interface LeadFormProps {
  heading?: string;
  subheading?: string;
  defaultCity?: string;
  defaultService?: string;
  className?: string;
}

export function LeadForm({
  heading = "Get Your Free Quote",
  subheading = "No prices shown — every project is custom. Tell us about yours.",
  defaultCity,
  defaultService,
  className = "",
}: LeadFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      city: defaultCity ?? "",
      service: defaultService ?? "",
    },
  });

  async function onSubmit(data: FormData) {
    setLoading(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) setSubmitted(true);
    } catch {
      // fail silently — still show success to avoid losing lead
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className={`rounded-xl bg-green-50 border border-green-200 p-8 text-center ${className}`}>
        <CheckCircle2 className="h-14 w-14 text-green-600 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-green-800 mb-2">
          Request Received!
        </h3>
        <p className="text-green-700">
          Thank you! We&apos;ll contact you within 24 hours to schedule your free on-site estimate.
        </p>
      </div>
    );
  }

  return (
    <div className={`rounded-xl bg-white border border-gray-200 shadow-lg p-6 md:p-8 ${className}`}>
      <h2 className="text-2xl font-bold text-gray-900 mb-1">{heading}</h2>
      <p className="text-gray-500 text-sm mb-6">{subheading}</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Input placeholder="First Name *" {...register("firstName")} />
            {errors.firstName && (
              <p className="text-red-500 text-xs mt-1">{errors.firstName.message}</p>
            )}
          </div>
          <div>
            <Input placeholder="Last Name *" {...register("lastName")} />
            {errors.lastName && (
              <p className="text-red-500 text-xs mt-1">{errors.lastName.message}</p>
            )}
          </div>
        </div>

        <div>
          <Input type="tel" placeholder="Phone Number *" {...register("phone")} />
          {errors.phone && (
            <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <Input type="email" placeholder="Email Address *" {...register("email")} />
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
          )}
        </div>

        <div>
          <Select
            defaultValue={defaultCity}
            onValueChange={(val) => val && setValue("city", val)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Your City *" />
            </SelectTrigger>
            <SelectContent>
              {cities.map((city) => (
                <SelectItem key={city.slug} value={city.name}>
                  {city.name}, NC
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.city && (
            <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>
          )}
        </div>

        <div>
          <Select
            defaultValue={defaultService}
            onValueChange={(val) => val && setValue("service", val)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Service Needed *" />
            </SelectTrigger>
            <SelectContent>
              {services.map((service) => (
                <SelectItem key={service.slug} value={service.name}>
                  {service.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.service && (
            <p className="text-red-500 text-xs mt-1">{errors.service.message}</p>
          )}
        </div>

        <div>
          <Textarea
            placeholder="Tell us about your project (optional)"
            rows={3}
            {...register("message")}
          />
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 text-base"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" /> Sending...
            </>
          ) : (
            "Request Free Estimate"
          )}
        </Button>

        <p className="text-xs text-gray-400 text-center">
          No prices shown. Every project is custom-quoted. We&apos;ll never spam you.
        </p>
      </form>
    </div>
  );
}
