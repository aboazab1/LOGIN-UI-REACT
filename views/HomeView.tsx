import { Button, Card, Text } from "@rneui/themed";
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, StyleSheet, View } from "react-native";
import { NavigationController } from '../controllers/NavigationController';

export default function HomeView() {
  const router = useRouter();
  const [navigationController] = useState(() => new NavigationController(router));
  
  const handleGetStarted = () => {
    try {
      console.log('HomeView: Get Started button clicked');
      navigationController.navigateToLogin();
    } catch (error) {
      console.error('HomeView navigation error:', error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image 
          source={require("../assets/images/IMSICONE2.png")} 
          style={styles.logo}
          resizeMode="contain"
        />
        <Text h1 style={styles.title}>مرحباً بك!</Text>
        <Text style={styles.subtitle}>Login App - تطبيق تسجيل الدخول والتسجيل</Text>
      </View>

      <Card containerStyle={styles.card}>
        <Text style={styles.description}>
          هذا التطبيق يوفر لك تجربة سهلة وآمنة لتسجيل الدخول وإنشاء حسابات جديدة.
        </Text>
        
        <View style={styles.features}>
          <Text style={styles.featureItem}>✓ تسجيل دخول آمن</Text>
          <Text style={styles.featureItem}>✓ إنشاء حساب جديد</Text>
          <Text style={styles.featureItem}>✓ واجهة مستخدم جميلة</Text>
          <Text style={styles.featureItem}>✓ سهولة الاستخدام</Text>
        </View>
        
        <Button
          title="ابدأ الآن - تسجيل الدخول"
          onPress={handleGetStarted}
          buttonStyle={styles.getStartedButton}
          titleStyle={styles.buttonTitle}
        />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
    padding: 20,
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },
  title: {
    color: "#007AFF",
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  subtitle: {
    color: "#6C757D",
    fontSize: 18,
    textAlign: "center",
  },
  card: {
    borderRadius: 16,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    padding: 30,
  },
  description: {
    fontSize: 16,
    color: "#6C757D",
    textAlign: "center",
    marginBottom: 30,
    lineHeight: 24,
  },
  features: {
    marginBottom: 30,
  },
  featureItem: {
    fontSize: 16,
    color: "#28A745",
    marginBottom: 10,
    fontWeight: "500",
  },
  getStartedButton: {
    backgroundColor: "#007AFF",
    borderRadius: 12,
    paddingVertical: 15,
  },
  buttonTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
