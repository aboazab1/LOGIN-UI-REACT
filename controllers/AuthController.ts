import { Alert } from 'react-native';
import { LoginCredentials, RegisterData, UserModel } from '../models/User';

export class AuthController {
  private userModel: UserModel;

  constructor() {
    this.userModel = new UserModel();
  }

  async handleLogin(credentials: LoginCredentials): Promise<boolean> {
    const result = await this.userModel.login(credentials);
    
    if (result.success) {
      Alert.alert("نجح", result.message);
      return true;
    } else {
      Alert.alert("خطأ", result.message);
      return false;
    }
  }

  async handleRegister(userData: RegisterData): Promise<boolean> {
    const result = await this.userModel.register(userData);
    
    if (result.success) {
      Alert.alert("نجح", result.message);
      return true;
    } else {
      Alert.alert("خطأ", result.message);
      return false;
    }
  }
}
