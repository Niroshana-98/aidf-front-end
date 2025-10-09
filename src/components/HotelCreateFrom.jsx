import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Hotel, CheckCircle, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useCreateHotelMutation } from "@/lib/api";
import { z } from "zod";
import toast from "react-hot-toast";


// Import all components
import { HotelPreview } from "./admin/create-hotel/HotelPreview";
import { BasicInfoSection } from "./admin/create-hotel/BasicInfoSection";
import { LocationSection } from "./admin/create-hotel/LocationSection";
import { PricingSection } from "./admin/create-hotel/PricingSection";
import { ContactSection } from "./admin/create-hotel/ContactSection";
import { AmenitiesSection } from "./admin/create-hotel/AmenitiesSection";

export default function HotelCreateForm() {
  const navigate = useNavigate();
  const [imagePreview, setImagePreview] = useState("");
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const hotelFormSchema = z.object({
    name: z.string().min(3, {
      message: "Hotel name must be at least 3 characters",
    }).max(100, {
      message: "Hotel name must not exceed 100 characters",
    }),
    description: z.string().min(20, {
      message: "Description must be at least 20 characters",
    }).max(1000, {
      message: "Description must not exceed 1000 characters",
    }),
    image: z.string().url({
      message: "Please enter a valid image URL",
    }),
    location: z.string().min(3, {
      message: "Location is required (e.g., New York, USA)",
    }),
    address: z.string().min(10, {
      message: "Full address is required",
    }),
    city: z.string().min(2, {
      message: "City name is required",
    }),
    country: z.string().min(2, {
      message: "Country name is required",
    }),
    latitude: z.coerce
      .number()
      .refine((val) => !isNaN(val), { message: "Latitude must be a valid number" })
      .min(-90, { message: "Latitude must be between -90 and 90" })
      .max(90, { message: "Latitude must be between -90 and 90" }),
    longitude: z.coerce
      .number()
      .refine((val) => !isNaN(val), { message: "Longitude must be a valid number" })
      .min(-180, { message: "Longitude must be between -180 and 180" })
      .max(180, { message: "Longitude must be between -180 and 180" }),
    price: z.number().min(1, {
      message: "Price must be at least $1",
    }).max(100000, {
      message: "Price seems too high",
    }),
    rating: z.number().min(0).max(5, {
      message: "Rating must be between 0 and 5",
    }).optional(),
    maxGuests: z.number().min(1).max(5, {
      message: "Maximum 5 guests allowed",
    }),
    beds: z.number().min(1).max(4, {
      message: "Maximum 4 beds allowed",
    }),
    totalRooms: z.number().min(1).max(50, {
      message: "Maximum 50 rooms allowed",
    }),
    category: z.string().min(1, {
      message: "Please select a hotel category",
    }),
    roomType: z.string().min(1, {
      message: "Please select a hotel room type",
    }),
    amenities: z.array(z.string()).optional(),
    phoneNumber: z.string().min(10, {
      message: "Please enter a valid phone number",
    }),
    phoneNumber: z.string().min(10, {
      message: "Please enter a valid phone number",
    }),
    email: z.string().email({
      message: "Please enter a valid email address",
    }),
  });

  const form = useForm({
    resolver: zodResolver(hotelFormSchema),
    defaultValues: {
      name: "",
      description: "",
      image: "",
      location: "",
      address: "",
      city: "",
      country: "",
      latitude: 0,
      longitude: 0,
      price: 0,
      rating: 0,
      maxGuests: 1,
      beds: 1,
      totalRooms: 5,
      category: "",
      roomType: "",
      amenities: [],
      phoneNumber: "",
      email: "",
    },
  });

  const [createHotel, { isLoading }] = useCreateHotelMutation();

  const toggleAmenity = (amenity) => {
    const newAmenities = selectedAmenities.includes(amenity)
      ? selectedAmenities.filter((a) => a !== amenity)
      : [...selectedAmenities, amenity];
    setSelectedAmenities(newAmenities);
    form.setValue("amenities", newAmenities);
  };

  const handleImageChange = (url) => {
    setImagePreview(url);
    form.setValue("image", url);
  };

  async function onSubmit(values) {
    const loadingToast = toast.loading("Creating hotel...");
    try {
      await createHotel(values).unwrap();

      toast.success("Hotel created successfully!", {
        id: loadingToast,
        icon: <CheckCircle className="text-green-600 h-5 w-5" />,
      });

      setTimeout(() => {
        form.reset();
        setImagePreview("");
        setSelectedAmenities([]);
        navigate("/admin/dashboard");
      }, 1500);
    } catch (error) {
      const errorMessage =
        error?.data?.message ||
        error?.data?.error ||
        error?.message ||
        "Failed to create hotel. Please check all required fields.";

      toast.error(errorMessage, {
        id: loadingToast,
        icon: <AlertCircle className="text-red-600 h-5 w-5" />,
      });
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <div className="p-2 bg-black rounded-lg">
              <Hotel className="h-6 w-6 text-white" />
            </div>
            Create New Hotel
          </h1>
          <p className="text-gray-600 mt-2">
            Add a new hotel to your booking platform
          </p>
        </div>

        {/* Success Alert */}
        {submitSuccess && (
          <Alert className="mb-6 border-green-500 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              Hotel created successfully! Redirecting to dashboard...
            </AlertDescription>
          </Alert>
        )}

        {/* Error Alert */}
        {submitError && (
          <Alert className="mb-6 border-red-500 bg-red-50">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">{submitError}</AlertDescription>
          </Alert>
        )}

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column - Preview */}
              <div className="lg:col-span-1">
                <HotelPreview
                  imagePreview={imagePreview}
                  setImagePreview={setImagePreview}
                  form={form}
                />
              </div>

              {/* Right Column - Form Sections */}
              <div className="lg:col-span-2 space-y-6">
                <BasicInfoSection form={form} handleImageChange={handleImageChange} />
                <LocationSection form={form} />
                <PricingSection form={form} />
                <AmenitiesSection
                  selectedAmenities={selectedAmenities}
                  toggleAmenity={toggleAmenity}
                />
                <ContactSection form={form} />

                {/* Submit Buttons */}
                <div className="flex gap-4">
                  <Button
                    type="submit"
                    className="flex-1 bg-black hover:bg-gray-800 h-12 text-base"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Creating Hotel...
                      </>
                    ) : (
                      <>
                        <Hotel className="mr-2 h-4 w-4" />
                        Create Hotel
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="h-12"
                    onClick={() => navigate("/admin/dashboard")}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}