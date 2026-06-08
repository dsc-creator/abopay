// Paystack payment hook
// Uses the Paystack Inline JS loaded in index.html
export const PAYSTACK_PUBLIC_KEY = "pk_test_YOUR_PAYSTACK_PUBLIC_KEY";

export const usePaystack = () => {
  const initializePayment = ({ email, amount, metadata, onSuccess, onClose }) => {
    const handler = window.PaystackPop.setup({
      key: PAYSTACK_PUBLIC_KEY,
      email,
      amount: amount * 100, // Paystack uses kobo
      currency: "NGN",
      metadata: {
        custom_fields: metadata || [],
      },
      callback: (response) => {
        onSuccess && onSuccess(response);
      },
      onClose: () => {
        onClose && onClose();
      },
    });
    handler.openIframe();
  };

  return { initializePayment };
};
