import { View, Text, TouchableOpacity, Image } from "react-native";
import React from "react";
import { Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import { ProductCardProps } from "@/constants/types";
import { COLORS } from "@/constants";
import { useWishlist } from "@/context/WishlistContext";

const ProductCard = ({ product }: ProductCardProps) => {
  const { _id, images, isFeatured, name, price } = product;
  const { isInWishlist, loading, toggleWishlist, wishlist } = useWishlist();

  const isLiked = isInWishlist(_id);

  return (
    <Link href={`/product/${_id}`} asChild>
      <TouchableOpacity className="w-[48%] mb-4 bg-white rounded-lg overflow-hidden">
        <View className="relative w-full h-56 bg-gray-100">
          <Image
            source={{ uri: images?.[0] ?? "" }}
            className="size-full"
            resizeMode="cover"
          />

          {/* Favorite Icon */}
          <TouchableOpacity
            className="absolute z-10 p-2 bg-white rounded-full shadow-sm top-2 right-2"
            onPress={(e) => {
              e.stopPropagation();
              toggleWishlist(product);
            }}
          >
            <Ionicons
              name={isLiked ? "heart" : "heart-outline"}
              size={20}
              color={isLiked ? COLORS.accent : COLORS.primary}
            />
          </TouchableOpacity>

          {/* Is Featured */}
          {isFeatured && (
            <View className="absolute px-2 py-1 bg-black rounded top-2 left-2">
              <Text className="text-xs font-bold text-white uppercase">
                Featured
              </Text>
            </View>
          )}
        </View>

        {/* Product Info */}
        <View className="p-3">
          <View className="flex-row items-center mb-1">
            <Ionicons name="star" size={14} color="#FFD700" />
            <Text className="ml-1 text-xs text-secondary">4.6</Text>
          </View>

          <Text
            className="mb-1 text-sm font-medium text-primary"
            numberOfLines={1}
          >
            {name}
          </Text>

          <View className="flex-row items-center">
            <Text className="text-base font-bold text-primary">
              $ {price.toFixed(2)}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </Link>
  );
};

export default ProductCard;
