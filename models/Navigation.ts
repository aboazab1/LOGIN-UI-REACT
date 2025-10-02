export enum ScreenNames {
  HOME = 'settings',
  LOGIN = 'index',
  REGISTER = 'profile'
}

export class NavigationModel {
  private currentScreen: ScreenNames = ScreenNames.HOME;

  getCurrentScreen(): ScreenNames {
    return this.currentScreen;
  }

  setCurrentScreen(screen: ScreenNames): void {
    this.currentScreen = screen;
  }

  getNavigationPath(screen: ScreenNames): string {
    return `/(tabs)/${screen}`;
  }
}
