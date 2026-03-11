import { View, Text, TouchableOpacity, Image } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView } from "react-native-gesture-handler";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import { dummyUser } from "@/assets/assets";
import Header from "@/components/Header";
import { COLORS, PROFILE_MENU } from "@/constants";

const Profile = () => {
  const { user } = { user: dummyUser };

  const router = useRouter();

  const handleLogout = async () => {
    router.replace("/sign-in");
  };

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <Header title="Profile" />

      <ScrollView
        className="flex-1 px-4"
        contentContainerStyle={
          !user
            ? { flex: 1, justifyContent: "center", alignItems: "center" }
            : { paddingTop: 16 }
        }
      >
        {user ? (
          <>
            <View className="items-center mb-8">
              <View className="mb-3">
                <Image
                  source={{ uri: user.imageUrl }}
                  className="border-2 border-white rounded-full shadow-sm size-20"
                />
              </View>

              <Text className="text-xl font-bold text-primary">
                {user.firstName + " " + user.lastName}
              </Text>

              <Text className="text-sm text-secondary">
                {user.emailAddresses[0].emailAddress}
              </Text>

              {/* Admin Panel Button if user is admin */}
              {user.publicMetadata.role === "admin" && (
                <TouchableOpacity
                  className="px-6 py-2 mt-4 rounded-full bg-primary"
                  onPress={() => router.push("/admin")}
                >
                  <Text className="font-bold text-white">Admin Panel</Text>
                </TouchableOpacity>
              )}
            </View>

            {/* Menu */}
            <View className="p-2 mb-4 bg-white border rounded-xl border-gray-100/75">
              {PROFILE_MENU.map((item, index) => (
                <TouchableOpacity
                  key={item.id}
                  className={`flex-row items-center p-4 ${index !== PROFILE_MENU.length - 1 ? "border-b border-gray-100" : ""}`}
                  onPress={() => router.push(item.route as any)}
                >
                  <View className="items-center justify-center mr-4 rounded-full size-10 bg-surface">
                    <Ionicons
                      name={item.icon as any}
                      size={20}
                      color={COLORS.primary}
                    />
                  </View>

                  <Text className="flex-1 font-medium text-primary">
                    {item.title}
                  </Text>

                  <Ionicons
                    name="chevron-forward"
                    size={20}
                    color={COLORS.secondary}
                  />
                </TouchableOpacity>
              ))}
            </View>

            {/* Logout Button */}
            <TouchableOpacity
              className="flex-row items-center justify-center p-4"
              onPress={handleLogout}
            >
              <Text className="ml-2 font-bold text-red-500">Logout</Text>
            </TouchableOpacity>
          </>
        ) : (
          // Guest User Screen
          <View className="items-center w-full">
            <View className="items-center justify-center mb-6 bg-gray-200 rounded-full size-24">
              <Ionicons name="person" size={40} color={COLORS.secondary} />
            </View>

            <Text className="mb-2 text-xl font-bold text-primary">
              Guest User
            </Text>

            <Text className="w-3/4 px-4 mb-8 text-base text-center text-secondary">
              Log in to view your profile, orders, and addresses.
            </Text>

            <TouchableOpacity
              className="items-center w-3/5 py-3 rounded-full shadow-lg bg-primary"
              onPress={() => router.push("/sign-in")}
            >
              <Text className="text-lg font-bold text-white">
                Login / Sign Up
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;
