import { Link } from "expo-router";
import { Pressable, Text } from "react-native";

import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import { styled } from "nativewind";

const SafeAreaView = styled(RNSafeAreaView)

export default function Index() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-background px-4">
      <Text className="mb-6 text-2xl font-bold text-gray-900">
        Welcome to Recurr!
      </Text>

      <Link href="/(auth)/sign-in" asChild>
        <Pressable className="mb-3 w-full max-w-xs rounded-xl bg-primary py-3.5">
          <Text className="text-center text-base font-semibold text-white">
            Sign In
          </Text>
        </Pressable>
      </Link>

      <Link href="/(auth)/sign-up" asChild>
        <Pressable className="w-full max-w-xs rounded-xl border border-gray-200 bg-white py-3.5">
          <Text className="text-center text-base font-semibold text-gray-800">
            Sign Up
          </Text>
        </Pressable>
      </Link>

      <Link href={{
        pathname: "/subscriptions/[id]",
        params: { id: "123" },
      }}>
        Spotify subscription
      </Link>

      <Link href="/subscriptions/claude">
        Claude subscription
      </Link>
    </SafeAreaView>
  );
}
