import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SignUp = () => {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-background px-4">
      <Text className="text-2xl font-bold text-gray-900 mb-6">Sign Up</Text>

      <Link href="/(auth)/sign-in" asChild>
        <Pressable className="mt-4 w-full max-w-xs rounded-xl bg-primary py-3.5">
          <Text className="text-center text-base font-semibold text-white">
            Sign In
          </Text>
        </Pressable>
      </Link>
    </SafeAreaView>
  );
};

export default SignUp;
