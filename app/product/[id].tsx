import {
  View,
  Text,
  ActivityIndicator,
  ScrollView,
  Dimensions,
  Image,
  TouchableOpacity,
} from "react-native";
import React, { useEffect, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Toast from "react-native-toast-message";
import { SafeAreaView } from "react-native-safe-area-context";

import { Product } from "@/constants/types";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { dummyProducts } from "@/assets/assets";
import { COLORS } from "@/constants";

const ProductDetails = () => {
  const { width } = Dimensions.get("window");

  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  const { addToCart, itemCount } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const fetchProduct = async () => {
    const found = dummyProducts.find((product) => product._id === id);
    setProduct(found ?? null);

    setLoading(false);
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <SafeAreaView className="items-center justify-center flex-1">
        <ActivityIndicator size="large" color={COLORS.primary} />
      </SafeAreaView>
    );
  }

  if (!product) {
    return (
      <SafeAreaView className="items-center justify-center flex-1">
        <Text>Product not found</Text>
      </SafeAreaView>
    );
  }

  const isLiked = isInWishlist(product?._id);

  const handleAddToCart = () => {
    if (!selectedSize) {
      Toast.show({
        type: "info",
        text1: "No Size is Selected",
        text2: "Please select a size",
      });

      return;
    }

    addToCart(product, selectedSize || "");
  };

  return (
    <View className="flex-1 bg-white">
      <ScrollView
        contentContainerStyle={{
          paddingBottom: 100,
        }}
      >
        {/* Image Carousel */}
        <View className="relative h-[450px] bg-gray-100 mb-6">
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            scrollEventThrottle={16}
            onScroll={(e) => {
              const slide = Math.ceil(
                e.nativeEvent.contentOffset.x /
                  e.nativeEvent.layoutMeasurement.width,
              );

              setActiveImageIndex(slide);
            }}
          >
            {product.images.map((img, key) => (
              <Image
                key={key}
                source={{ uri: img }}
                style={{ width: width, height: 450 }}
                resizeMode="cover"
              />
            ))}
          </ScrollView>

          {/* Header Actions */}
          <View className="absolute z-10 flex-row items-center justify-between top-12 left-4 right-4">
            <TouchableOpacity
              className="items-center justify-center rounded-full bg-white/80 size-10"
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={24} color={COLORS.primary} />
            </TouchableOpacity>
            <TouchableOpacity
              className="items-center justify-center rounded-full bg-white/80 size-10"
              onPress={() => toggleWishlist(product)}
            >
              <Ionicons
                name={isLiked ? "heart" : "heart-outline"}
                size={24}
                color={isLiked ? COLORS.accent : COLORS.primary}
              />
            </TouchableOpacity>
          </View>

          {/* Pagination Dots */}
          <View className="absolute left-0 right-0 flex flex-row justify-center gap-2 bottom-4">
            {product.images.map((_, index) => (
              <View
                key={index}
                className={`h-2 rounded-full ${index === activeImageIndex ? "w-6 bg-primary" : "w-2 bg-gray-300"}`}
              />
            ))}
          </View>
        </View>

        {/* Product Info */}
        <View className="px-5">
          {/* Title & Rating */}
          <View className="flex-row items-start justify-between mb-2">
            <Text className="flex-1 mr-4 text-2xl font-bold text-primary">
              {product.name}
            </Text>
            <View className="flex-row items-start justify-between mb-2">
              <Ionicons name="star" size={14} color="#FFD700" />
              <Text className="ml-1 text-sm font-bold">4.6</Text>
              <Text className="ml-1 text-xs text-secondary">(86)</Text>
            </View>
          </View>

          {/* Price */}
          <Text className="mb-6 text-2xl font-bold text-primary">
            $ {product.price.toFixed(2)}
          </Text>

          {/* Sizes */}
          {product.sizes && product.sizes.length > 0 && (
            <>
              <Text className="mb-3 text-base font-bold text-primary">
                Size
              </Text>
              <View className="flex-row flex-wrap gap-3 mb-6">
                {product.sizes.map((size) => (
                  <TouchableOpacity
                    key={size}
                    className={`size-12 rounded-full items-center justify-center border ${selectedSize === size ? "bg-primary border-primary" : " bg-white border-gray-100"}`}
                    onPress={() => setSelectedSize(size)}
                  >
                    <Text
                      className={`text-sm font-medium ${selectedSize === size ? "text-white" : "text-primary"}`}
                    >
                      {size}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </>
          )}

          {/* Description */}
          <Text className="mb-2 text-base font-bold text-primary">
            Description
          </Text>
          <Text className="mb-6 leading-6 text-secondary">
            {product.description}
          </Text>
        </View>
      </ScrollView>

      {/* Footer */}
      <View className="absolute bottom-0 left-0 right-0 flex-row p-4 bg-white border-t border-gray-100">
        <TouchableOpacity
          className="flex-row items-center justify-center w-4/5 py-4 rounded-full shadow-lg bg-primary"
          onPress={handleAddToCart}
        >
          <Ionicons name="bag-outline" size={20} color="white" />
          <Text className="ml-2 text-base font-bold text-white">
            Add to Cart
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="relative flex-row justify-center w-1/5 py-3"
          onPress={() => router.push("/(tabs)/cart")}
        >
          <Ionicons name="cart-outline" size={24} />
          <View className="absolute z-10 items-center justify-center bg-black rounded-full top-2 right-4 size-4">
            <Text className="text-white text-[9px]">{itemCount}</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ProductDetails;
