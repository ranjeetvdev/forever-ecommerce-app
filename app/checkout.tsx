import { View, Text, ActivityIndicator, TouchableOpacity } from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView } from "react-native-gesture-handler";
import { Ionicons } from "@expo/vector-icons";
import Toast from "react-native-toast-message";
import { useRouter } from "expo-router";

import { useCart } from "@/context/CartContext";
import { Address } from "@/constants/types";
import { dummyAddress } from "@/assets/assets";
import Header from "@/components/Header";
import { COLORS } from "@/constants";

const Checkout = () => {
  const { cartTotal } = useCart();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);

  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "stripe">("cash");

  const shipping = 2.0;
  const tax = 0;
  const total = cartTotal + shipping + tax;

  const fetchAddress = async () => {
    const addressList = dummyAddress;

    if (addressList.length > 0) {
      // Find default or first
      const defaultAddress =
        addressList.find((address: any) => address.isDefault) || addressList[0];
      setSelectedAddress(defaultAddress as Address);
    }
    setPageLoading(false);
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      Toast.show({
        type: "info",
        text1: "Error",
        text2: "Please add a shipping address",
      });
      return;
    }

    if (paymentMethod === "stripe") {
      return Toast.show({
        type: "error",
        text1: "Info",
        text2: "Stripe not implemented yet",
      });
    }

    // Cash on Delivery
    router.replace("/orders");
  };

  useEffect(() => {
    fetchAddress();
  }, []);

  if (pageLoading)
    return (
      <SafeAreaView className="items-center justify-center flex-1 bg-surface">
        <ActivityIndicator size="large" color={COLORS.primary} />
      </SafeAreaView>
    );

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <Header title="Checkout" showBack />

      <ScrollView className="flex-1 px-4 mt-4">
        {/* Address Section */}
        <Text className="mb-4 text-lg font-bold text-primary">
          Shipping Address
        </Text>

        {selectedAddress ? (
          <View className="p-4 mb-6 bg-white shadow-sm rounded-xl">
            <View className="flex-row items-center justify-between mb-2">
              <Text className="text-base font-bold">
                {selectedAddress.type}
              </Text>
              <TouchableOpacity onPress={() => router.push("/addresses")}>
                <Text className="text-sm text-accent">Change</Text>
              </TouchableOpacity>
            </View>
            <Text>
              {selectedAddress.street}, {selectedAddress.city}
              {"\n"}
              {selectedAddress.state} {selectedAddress.zipCode}
              {"\n"}
              {selectedAddress.city}
            </Text>
          </View>
        ) : (
          <TouchableOpacity
            onPress={() => router.push("/addresses")}
            className="items-center justify-center p-6 mb-6 bg-white border-2 border-gray-100 border-dashed rounded-xl"
          >
            <Text className="font-bold text-primary">Add Address</Text>
          </TouchableOpacity>
        )}

        {/* Payment Method */}
        <Text className="mb-4 text-lg font-bold text-primary">
          Payment Method
        </Text>

        {/* Cash on Delivery Option*/}
        <TouchableOpacity
          className={`bg-white p-4 rounded-xl mb-4 shadow-sm flex-row items-center border-2 ${paymentMethod === "cash" ? "border-primary" : "border-transparent"}`}
          onPress={() => setPaymentMethod("cash")}
        >
          <Ionicons
            name="cash-outline"
            size={24}
            color={COLORS.primary}
            className="mr-3"
          />

          <View className="flex-1 ml-3">
            <Text className="text-base font-bold text-primary">
              Cash on Delivery
            </Text>
            <Text className="mt-1 text-xs text-secondary">
              Pay when you receive the order
            </Text>
          </View>

          {paymentMethod === "cash" && (
            <Ionicons
              name="checkmark-circle"
              size={24}
              color={COLORS.primary}
            />
          )}
        </TouchableOpacity>

        {/* Stripe Option */}
        <TouchableOpacity
          className={`bg-white p-4 rounded-xl mb-4 shadow-sm flex-row items-center border-2 ${paymentMethod === "stripe" ? "border-primary" : "border-transparent"}`}
          onPress={() => setPaymentMethod("stripe")}
        >
          <Ionicons
            name="card-outline"
            size={24}
            color={COLORS.primary}
            className="mr-3"
          />

          <View className="flex-1 ml-3">
            <Text className="text-base font-bold text-primary">
              Pay with card
            </Text>
            <Text className="mt-1 text-xs text-secondary">
              Credit or Debit Card
            </Text>
          </View>

          {paymentMethod === "stripe" && (
            <Ionicons
              name="checkmark-circle"
              size={24}
              color={COLORS.primary}
            />
          )}
        </TouchableOpacity>
      </ScrollView>

      {/* Order Summary */}
      <View className="p-4 bg-white border-t border-gray-100 shadow-lg">
        <Text className="mb-4 text-lg font-bold text-primary">
          Order Summary
        </Text>

        {/* Sub Total */}
        <View className="flex-row justify-between mb-2">
          <Text className="text-secondary">Sub-total</Text>
          <Text className="font-bold">$ {cartTotal.toFixed(2)}</Text>
        </View>

        {/* Shipping */}
        <View className="flex-row justify-between mb-2">
          <Text className="text-secondary">Shipping</Text>
          <Text className="font-bold">${shipping.toFixed(2)}</Text>
        </View>

        {/* Tax */}
        <View className="flex-row justify-between mb-4">
          <Text className="text-secondary">Tax</Text>
          <Text className="font-bold">${tax.toFixed(2)}</Text>
        </View>

        {/* Total */}
        <View className="flex-row justify-between mb-6">
          <Text className="text-xl font-bold text-primary">Total</Text>
          <Text className="text-xl font-bold text-primary">
            ${total.toFixed(2)}
          </Text>
        </View>

        {/* Place Order Button */}
        <TouchableOpacity
          className={`p-4 rounded-xl items-center ${loading ? "bg-gray-400" : "bg-primary"}`}
          onPress={handlePlaceOrder}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-lg font-bold text-white">
              Place your order
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Checkout;
