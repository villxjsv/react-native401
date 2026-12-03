import { Redirect } from "expo-router";

const App = () => {
  return <Redirect href="/home" />;

  /* return (
    <View className="mt-6 mx-2.5">
      <Text className="text-5xl" style={{ fontFamily: "WorkSans-Black" }}>
        Villaseca
      </Text>

      <Text className="text-4xl font-work-black text-primary">Villaseca</Text>
      <Text className="text-3xl font-work-medium text-secondary ">
        Villaseca
      </Text>
      <Text className="text-2xl font-work-light text-secondary-100">
        Villaseca
      </Text>
      <Text className="text-xl text-tertiary">Villaseca</Text>

      <Link href="./products">Productos</Link>
    </View>
  ); */
};

export default App;
