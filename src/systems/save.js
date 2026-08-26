/* src/systems/save.js - Save System */
const Save = {
    load() {
        try { return JSON.parse(localStorage.getItem('emberveil_save')); }
        catch(e) { return null; }
    },
    save(data) {
        localStorage.setItem('emberveil_save', JSON.stringify(data));
    }
};
