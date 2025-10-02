import { NavigationModel, ScreenNames } from '../models/Navigation';

export class NavigationController {
  private router: any;
  private navigationModel: NavigationModel;

  constructor(router: any) {
    this.router = router;
    this.navigationModel = new NavigationModel();
  }

  navigateToLogin(): void {
    try {
      this.navigationModel.setCurrentScreen(ScreenNames.LOGIN);
      console.log('Navigating to login with path: /login');
      this.router.push('/login');
    } catch (error) {
      console.error('Navigation error:', error);
    }
  }

  navigateToRegister(): void {
    this.navigationModel.setCurrentScreen(ScreenNames.REGISTER);
    console.log('Navigating to register with path: /register');
    this.router.push('/register');
  }

  navigateToHome(): void {
    this.navigationModel.setCurrentScreen(ScreenNames.HOME);
    console.log('Navigating to home with path: /');
    this.router.push('/');
  }

  getCurrentScreen(): ScreenNames {
    return this.navigationModel.getCurrentScreen();
  }
}
