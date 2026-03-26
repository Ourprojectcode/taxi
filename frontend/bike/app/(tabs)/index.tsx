import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

// Navigation types
type RootStackParamList = {
  SignIn: undefined;
  SignUp: undefined;
};

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "SignIn">;
};

const SignInScreen: React.FC<Props> = ({ navigation }) => {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleLogin = (): void => {
    console.log("Username:", username);
    console.log("Password:", password);
  };

  return (
    <View style={styles.container}>
      <View style={styles.box}>

        {/* ✅ Correct Image Usage */}
        <Image
          source={require("../../assets/images/icon.png")} // 👈 change path if needed
          style={styles.logo}
        />

        <Text style={styles.title}>Sign In</Text>

        <TextInput
          placeholder="Username"
          style={styles.input}
          value={username}
          onChangeText={setUsername}
        />

        <TextInput
          placeholder="Password"
          style={styles.input}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        <Text style={styles.text}>
          Don't have an account?{" "}
          <Text
            style={styles.link}
            onPress={() => navigation.navigate("SignUp")}
          >
            Sign Up
          </Text>
        </Text>

      </View>
    </View>
  );
};

export default SignInScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#5b86e5",
    justifyContent: "center",
    alignItems: "center",
  },

  box: {
    backgroundColor: "white",
    padding: 30,
    borderRadius: 10,
    width: "80%",
    elevation: 5,
    alignItems: "center"
  },

  logo: {
    width: 100,
    height: 100,
    marginBottom: 10
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },

  input: {
    width: "100%",
    padding: 10,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
  },

  button: {
    backgroundColor: "#5b86e5",
    padding: 12,
    marginTop: 10,
    borderRadius: 5,
    width: "100%"
  },

  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },

  text: {
    marginTop: 15,
    textAlign: "center",
  },

  link: {
    color: "#5b86e5",
    fontWeight: "bold",
  },
});