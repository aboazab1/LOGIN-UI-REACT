import { Button, Card, Input, Text } from "@rneui/themed";
import { useRouter } from 'expo-router';
import { useState } from "react";
import { Alert, Image, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { AuthController } from '../controllers/AuthController';
import { NavigationController } from '../controllers/NavigationController';

export default function RegisterView() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  
  const [authController] = useState(() => new AuthController());
  const [navigationController] = useState(() => new NavigationController(router));

  const handleRegister = async () => {
    if (!name || !email || !password || !confirmPassword) {
      Alert.alert("خطأ", "يرجى ملء جميع الحقول");
      return;
    }
    
    if (password !== confirmPassword) {
      Alert.alert("خطأ", "كلمة المرور غير متطابقة");
      return;
    }
    
    setLoading(true);
    const success = await authController.handleRegister({ name, email, password, confirmPassword });
    setLoading(false);
  };

  const navigateToLogin = () => {
    navigationController.navigateToLogin();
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
        <Text h2 style={styles.title}>إنشاء حساب جديد</Text>
        <Text style={styles.subtitle}>انضم إلينا في Login App</Text>
      </View>

      <Card containerStyle={styles.card}>
        <Input
          placeholder="الاسم الكامل"
          leftIcon={{ type: 'material', name: 'person', color: '#007AFF' }}
          value={name}
          onChangeText={setName}
          containerStyle={styles.inputContainer}
        />
        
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
        
        <Input
          placeholder="تأكيد كلمة المرور"
          leftIcon={{ type: 'material', name: 'lock', color: '#007AFF' }}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
          containerStyle={styles.inputContainer}
        />
        
        <Button
          title="إنشاء الحساب"
          loading={loading}
          onPress={handleRegister}
          buttonStyle={styles.registerButton}
          titleStyle={styles.buttonTitle}
        />
        
        <TouchableOpacity
          style={styles.loginButton}
          activeOpacity={0.8}
          onPress={navigateToLogin}
        >
          <Text style={styles.loginButtonText}>لديك حساب بالفعل؟ تسجيل الدخول</Text>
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
  registerButton: {
    backgroundColor: "#28A745",
    borderRadius: 12,
    paddingVertical: 15,
    marginBottom: 20,
  },
  buttonTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  loginButton: {
    borderColor: "#007AFF",
    borderWidth: 2,
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: "center",
    marginBottom: 15,
  },
  loginButtonText: {
    color: "#007AFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  backButton: {
    backgroundColor: "#6C757D",
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: "center",
  },
  backButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
