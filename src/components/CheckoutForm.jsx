import { useEffect, useCallback, useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  EmbeddedCheckoutProvider,
  EmbeddedCheckout,
} from "@stripe/react-stripe-js";
import { useCreateCheckoutSessionMutation } from "@/lib/api";
import { Loader2 } from "lucide-react";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

function CheckoutForm({ bookingId }) {
  const [clientSecret, setClientSecret] = useState(null);
  const [createSession, { isLoading, isError, error }] = useCreateCheckoutSessionMutation();

  // Fetch the client secret from backend via RTK Query
  const fetchClientSecret = useCallback(async () => {
    try {
      const response = await createSession({ bookingId }).unwrap();
      if (response?.clientSecret) {
        setClientSecret(response.clientSecret);
      }
    } catch (err) {
      console.error("Error creating checkout session:", err);
    }
  }, [createSession, bookingId]);

  useEffect(() => {
    fetchClientSecret();
  }, [fetchClientSecret]);

  // Stripe checkout options
  const options = clientSecret
    ? {
        clientSecret,
      }
    : null;

  if (isLoading || !clientSecret) {
    return (
      <div className="flex items-center justify-center py-10">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center text-red-500 py-6 px-4">
        <p className="text-sm sm:text-base">
          Error starting checkout: {error?.data?.message || "Please try again later"}
        </p>
      </div>
    );
  }

  return (
    <div 
      id="checkout" 
      className="w-full max-w-full overflow-x-hidden"
    >
      <div className="-mx-1 sm:mx-0">
        <EmbeddedCheckoutProvider stripe={stripePromise} options={options}>
          <EmbeddedCheckout />
        </EmbeddedCheckoutProvider>
      </div>
    </div>
  );
}

export default CheckoutForm;