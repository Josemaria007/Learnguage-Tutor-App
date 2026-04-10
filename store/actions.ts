export const useNavStore = defineStore('nav', {
    state: () => ({
        menuOpen: false,
        dropdownOpen: false
    }),
    actions: {
        toggleMenu() { this.menuOpen = !this.menuOpen; },
        toggleDropdown() { this.dropdownOpen = !this.dropdownOpen; },
        toggleBoth() { this.menuOpen = !this.menuOpen; this.dropdownOpen = !this.dropdownOpen; }
    }
});

// Any component can:
// const nav = useNavStore();
// nav.toggleMenu();