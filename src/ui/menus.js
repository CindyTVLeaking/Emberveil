/* Emberveil — Menu System (stub for compatibility) */
const MenuSystem = {
  showMainMenu() {
    game.state = 'boot';
    game.setupMenus();
  },
  
  showSettings() {
    Console.log('Opening settings...');
  }
};
