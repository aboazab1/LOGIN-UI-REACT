import { Ionicons } from "@expo/vector-icons";
import { Button, Card, Input, Text } from "@rneui/themed";
import { useRouter } from 'expo-router';
import { useState } from "react";
import { Alert, Image, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { AuthController } from '../controllers/AuthController';
import { NavigationController } from '../controllers/NavigationController';

export default function LoginView() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  
  const [authController] = useState(() => new AuthController());
  const [navigationController] = useState(() => new NavigationController(router));

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("خطأ", "يرجى ملء جميع الحقول");
      return;
    }
    
    setLoading(true);
    const success = await authController.handleLogin({ email, password });
    setLoading(false);
  };

  const navigateToRegister = () => {
    navigationController.navigateToRegister();
  };

  const navigateToHome = () => {
    navigationController.navigateToHome();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <View style={styles.header}>
        <Image 
          source={require("../assets/images/IMSICONE2.png")} 
          style={styles.logo}
          resizeMode="contain"
        />
        <Text h2 style={styles.title}>تسجيل الدخول</Text>
        <Text style={styles.subtitle}>مرحباً بك في Login App</Text>
      </View>

      <Card containerStyle={styles.card}>
        <Input
          placeholder="البريد الإلكتروني"
          leftIcon={{ type: 'material', name: 'email', color: '#007AFF' }}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          containerStyle={styles.inputContainer}
        />
        
        <Input
          placeholder="كلمة المرور"
          leftIcon={{ type: 'material', name: 'lock', color: '#007AFF' }}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          containerStyle={styles.inputContainer}
        />
        
        <Button
          title="تسجيل الدخول"
          loading={loading}
          onPress={handleLogin}
          buttonStyle={styles.loginButton}
          titleStyle={styles.buttonTitle}
        />
        
        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>أو</Text>
          <View style={styles.dividerLine} />
        </View>
        
        <TouchableOpacity
          style={styles.googleButton}
          activeOpacity={0.8}
          onPress={() => Alert.alert("جوجل", "تسجيل الدخول بجوجل")}
        >
          <Ionicons name="logo-google" size={20} color="#DB4437" />
          <Text style={styles.socialButtonText}>تسجيل الدخول بجوجل</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.facebookButton}
          activeOpacity={0.8}
          onPress={() => Alert.alert("فيسبوك", "تسجيل الدخول بفيسبوك")}
        >
          <Ionicons name="logo-facebook" size={20} color="#4267B2" />
          <Text style={styles.socialButtonText}>تسجيل الدخول بفيسبوك</Text>
        </TouchableOpacity>
        
        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>أو</Text>
          <View style={styles.dividerLine} />
        </View>
        
        <TouchableOpacity
          style={styles.registerButton}
          activeOpacity={0.8}
          onPress={navigateToRegister}
        >
          <Text style={styles.registerButtonText}>إنشاء حساب جديد</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.8}
          onPress={navigateToHome}
        >
          <Text style={styles.backButtonText}>العودة إلى الرئيسية</Text>
        </TouchableOpacity>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 20,
  },
  title: {
    color: "#007AFF",
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    color: "#6C757D",
    fontSize: 16,
  },
  card: {
    borderRadius: 16,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    padding: 20,
  },
  inputContainer: {
    marginBottom: 20,
  },
  loginButton: {
    backgroundColor: "#007AFF",
    borderRadius: 12,
    paddingVertical: 15,
    marginBottom: 20,
  },
  buttonTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#E9ECEF",
  },
  dividerText: {
    marginHorizontal: 15,
    color: "#6C757D",
    fontSize: 14,
  },
  registerButton: {
    borderColor: "#007AFF",
    borderWidth: 2,
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: "center",
  },
  registerButtonText: {
    color: "#007AFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  googleButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#DB4437",
    borderWidth: 2,
    borderRadius: 12,
    paddingVertical: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  facebookButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#4267B2",
    borderWidth: 2,
    borderRadius: 12,
    paddingVertical: 15,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  socialButtonText: {
    marginLeft: 10,
    fontSize: 16,
    fontWeight: "bold",
    color: "#333333",
  },
  backButton: {
    backgroundColor: "#6C757D",
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 15,
  },
  backButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
