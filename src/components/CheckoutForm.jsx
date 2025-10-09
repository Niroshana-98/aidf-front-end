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
      <div className="text-center text-red-500 py-6">
        Error starting checkout: {error?.data?.message || "Please try again later"}
      </div>
    );
  }

  return (
    <div id="checkout" className="rounded-lg border p-4">
      <EmbeddedCheckoutProvider stripe={stripePromise} options={options}>
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div>
  );
}

export default CheckoutForm;
