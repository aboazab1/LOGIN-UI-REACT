export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export class UserModel {
  private users: User[] = [];

  async register(userData: RegisterData): Promise<{ success: boolean; message: string }> {
    try {
      // Validate input
      if (!userData.name || !userData.email || !userData.password || !userData.confirmPassword) {
        return { success: false, message: "يرجى ملء جميع الحقول" };
      }

      if (userData.password !== userData.confirmPassword) {
        return { success: false, message: "كلمة المرور غير متطابقة" };
      }

      // Check if user already exists
      const existingUser = this.users.find(user => user.email === userData.email);
      if (existingUser) {
        return { success: false, message: "البريد الإلكتروني مستخدم بالفعل" };
      }

      // Create new user
      const newUser: User = {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        password: userData.password,
        createdAt: new Date()
      };

      this.users.push(newUser);
      return { success: true, message: "تم إنشاء الحساب بنجاح!" };
    } catch (error) {
      return { success: false, message: "حدث خطأ أثناء التسجيل" };
    }
  }

  async login(credentials: LoginCredentials): Promise<{ success: boolean; message: string; user?: User }> {
    try {
      if (!credentials.email || !credentials.password) {
        return { success: false, message: "يرجى ملء جميع الحقول" };
      }

      const user = this.users.find(u => u.email === credentials.email && u.password === credentials.password);
      
      if (!user) {
        return { success: false, message: "البريد الإلكتروني أو كلمة المرور غير صحيحة" };
      }

      return { success: true, message: "تم تسجيل الدخول بنجاح!", user };
    } catch (error) {
      return { success: false, message: "حدث خطأ أثناء تسجيل الدخول" };
    }
  }
}
