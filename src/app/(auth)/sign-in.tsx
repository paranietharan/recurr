import { Link } from "expo-router";
import { Pressable, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SignIn = () => {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-background px-4">
      <Text className="text-2xl font-bold text-gray-900 mb-6">Sign In</Text>

      <Link href="/(auth)/sign-up" asChild>
        <Pressable className="mt-4 w-full max-w-xs rounded-xl bg-primary py-3.5">
          <Text className="text-center text-base font-semibold text-white">
            Sign Up
          </Text>
        </Pressable>
      </Link>

      <Link href="/">Go Back to Home</Link>
    </SafeAreaView>
  );
};

export default SignIn;
