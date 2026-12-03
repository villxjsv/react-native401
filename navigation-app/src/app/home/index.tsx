import { Link } from "expo-router";
import { Text, View } from "react-native";

const HomeScreen = () => {
  return (
    <View className="px-10">
      <Text>HomeScreen</Text>
      <Link className="mb-5" href="/products">
        Products
      </Link>
      <Link className="mb-5" href="/profile">
        Profile
      </Link>
      <Link className="mb-5" href="/settings">
        Settings
      </Link>
    </View>
  );
};

export default HomeScreen;
