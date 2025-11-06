"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCartStore } from "@/store/cart-store";
import { auth, provider } from "@/firebaseConfig";
import { signInWithPopup } from "firebase/auth";
import { checkoutAction } from "./checkout-action";

const Checkout = () => {
  const { items, removeItem, addItem } = useCartStore();

  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const VALID_COUPON = "ONLYFORYOU";
  const DISCOUNT_PERCENT = 5;

  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [address, setAddress] = useState({
    fullName: "",
    mobile: "",
    pincode: "",
    flat: "",
    area: "",
    landmark: "",
    city: "",
    state: "",
  });

  const subtotal = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const discount = couponApplied ? subtotal * (DISCOUNT_PERCENT / 100) : 0;
  const total = subtotal - discount;

  // ✅ Apply coupon
  const handleApplyCoupon = () => {
    if (coupon.trim().toUpperCase() === VALID_COUPON) setCouponApplied(true);
    else alert("Invalid coupon code!");
  };

  // ✅ Handle input
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  // ✅ Validation
  const validateAddress = () => {
    const newErrors: Record<string, string> = {};

    if (!address.fullName.trim() || /\d/.test(address.fullName))
      newErrors.fullName = "Please enter a valid name (no numbers)";
    if (!/^\d{10}$/.test(address.mobile))
      newErrors.mobile = "Mobile number must be 10 digits";
    if (!/^\d{6}$/.test(address.pincode))
      newErrors.pincode = "Pincode must be 6 digits";
    if (!address.flat.trim())
      newErrors.flat = "Flat/Building information is required";
    if (!address.area.trim())
      newErrors.area = "Area/Street/Village is required";
    if (!address.city.trim()) newErrors.city = "Town/City is required";
    if (!address.state.trim()) newErrors.state = "State is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ Proceed to Payment (calls server action)
  const handleProceedToPayment = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!auth.currentUser) {
      alert("Please sign in before proceeding to payment!");
      try {
        await signInWithPopup(auth, provider);
      } catch (error) {
        console.error("Sign-in error:", error);
        alert("Sign-in failed, please try again.");
        return;
      }
    }

    if (!validateAddress()) {
      alert("Please fix the highlighted errors before proceeding!");
      return;
    }

    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("items", JSON.stringify(items));
      await checkoutAction(formData); // 🔥 This triggers Stripe Checkout redirect
    } catch (error) {
      console.error("Checkout failed:", error);
      alert("Something went wrong during checkout.");
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="flex h-[70vh] flex-col items-center justify-center text-center">
        <h1 className="text-2xl font-semibold text-gray-700">
          Your Cart is Empty 🛒
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-center text-3xl font-bold text-gray-800 tracking-tight">
        Checkout
      </h1>

      <Card className="mx-auto max-w-4xl shadow-md border-gray-200">
        <CardHeader className="border-b bg-gray-100">
          <CardTitle className="text-xl font-semibold text-gray-800">
            Order Summary
          </CardTitle>
        </CardHeader>

        <CardContent className="p-6 space-y-6">
          {/* Cart Items */}
          <ul className="divide-y divide-gray-200">
            {items.map((item, key) => (
              <li
                key={key}
                className="grid grid-cols-1 sm:grid-cols-[1fr_auto_auto] items-center gap-6 py-4"
              >
                <div className="flex items-center gap-4">
                  {item.imageUrl && (
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="h-20 w-20 rounded-lg object-cover shadow-sm border border-gray-200"
                    />
                  )}
                  <div className="flex flex-col">
                    <span className="font-semibold text-gray-800 text-lg">
                      {item.name}
                    </span>
                    <span className="text-sm text-gray-500">
                      ${(item.price / 100).toFixed(2)} each
                    </span>
                  </div>
                </div>

                <div className="flex justify-center items-center gap-3 sm:justify-center">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => removeItem(item.id)}
                  >
                    –
                  </Button>
                  <span className="text-lg font-semibold w-6 text-center">
                    {item.quantity}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => addItem({ ...item, quantity: 1 })}
                  >
                    +
                  </Button>
                </div>

                <div className="text-right font-semibold text-gray-700 text-lg">
                  ${(item.price * item.quantity / 100).toFixed(2)}
                </div>
              </li>
            ))}
          </ul>

          {/* Coupon */}
          {!couponApplied ? (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t pt-6">
              <div className="flex flex-col w-full sm:w-auto">
                <p className="text-gray-700 font-medium text-center sm:text-left mb-2">
                  🎁 Enter coupon <span className="font-semibold">ONLYFORYOU</span> to get {DISCOUNT_PERCENT}% off!
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder="Enter coupon"
                    className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-black w-full sm:w-60"
                  />
                  <Button onClick={handleApplyCoupon} className="bg-black text-white rounded-full px-6 hover:bg-gray-800">
                    Apply
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-3 bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-green-700 font-semibold text-center sm:text-left">
                ✅ Coupon Applied – You saved ${(discount / 100).toFixed(2)}!
              </p>
              <Button
                variant="outline"
                className="border-red-500 text-red-600 hover:bg-red-50 rounded-full px-6"
                onClick={() => setCouponApplied(false)}
              >
                Remove Coupon
              </Button>
            </div>
          )}

          {/* 🏠 Address */}
          <div className="border-t pt-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Delivery Address
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { name: "fullName", placeholder: "Full Name" },
                { name: "mobile", placeholder: "Mobile Number" },
                { name: "pincode", placeholder: "Pincode" },
                { name: "flat", placeholder: "Flat / House No. / Building" },
                { name: "area", placeholder: "Area / Street / Village" },
                { name: "landmark", placeholder: "Landmark (optional)" },
                { name: "city", placeholder: "Town / City" },
                { name: "state", placeholder: "State" },
              ].map((field) => (
                <div key={field.name}>
                  <input
                    name={field.name}
                    placeholder={field.placeholder}
                    onChange={handleChange}
                    value={address[field.name as keyof typeof address]}
                    className={`border rounded-lg px-4 py-2 w-full ${
                      errors[field.name]
                        ? "border-red-500 focus:ring-red-400"
                        : "focus:ring-black"
                    }`}
                  />
                  {errors[field.name] && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors[field.name]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Summary + Payment */}
          <div className="flex flex-col items-end border-t pt-4 text-right">
            <p className="text-gray-600">
              Subtotal:{" "}
              <span className="font-semibold text-gray-800">
                ${(subtotal / 100).toFixed(2)}
              </span>
            </p>
            {couponApplied && (
              <p className="text-gray-600">
                Discount ({DISCOUNT_PERCENT}%):{" "}
                <span className="font-semibold text-green-600">
                  - ${(discount / 100).toFixed(2)}
                </span>
              </p>
            )}
            <p className="text-gray-600">
              Shipping:{" "}
              <span className="font-semibold text-green-600">Free</span>
            </p>
            <p className="mt-2 text-xl font-bold text-gray-900">
              Total: ${(total / 100).toFixed(2)}
            </p>
          </div>

          {/* Proceed to Payment */}
          <form onSubmit={handleProceedToPayment}>
            <div className="pt-4 flex justify-center sm:justify-end">
              <Button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto rounded-lg px-10 text-base font-medium shadow-md hover:shadow-lg transition-all bg-black text-white"
              >
                {submitting ? "Processing..." : "Proceed to Payment"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Checkout;
