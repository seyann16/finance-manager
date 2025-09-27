// Main App Controller using Prototypal Inheritance
function FinanceApp() {
    this.currentUser = null;
    this.currentView = 'login';
    this.users = new Map(); // Keyed Collection for user data
    this.init();
}

FinanceApp.prototype = {
    init: function() {
        this.loadUsers();
        this.render();
        this.setupEventListeners();
    },

    loadUsers: function() {
        // Load from localStorage using JSON structured data
        try {
            const storedUsers = JSON.parse(localStorage.getItem('financeAppUsers')) || {};

            // Convert plain objects to USer instances using loops
            for (const [username, userData] of Object.entries(storedUSers)) {
                this.users.set(username, new User(
                    userData.username,
                    userData.email,
                    userData.transactions || [],
                    userData.budgets || new Map(),
                    userData.categories || new Set(['Food', 'Transport', 'Entertainment', 'Utilities'])
                ));
            }
        } catch (error) {
            this.handleError('Failed to load user data', error);
        }
    },

    saveUsers: function() {
        try {
            const usersObject = {};

            // Convert Map to plain object for JSON serialization
            for (const [username, user] of this.users.entries()) {
                usersObject[username] = user.toJSON();
            }

            localStorage.setItem('financeAppUsers', JSON.stringify(usersObject));
        } catch(error) {
            this.handleError('Failed to save user data', error);
        }
    },

    handleError: function(message, error) {
        console.error(message, error);
        this.showNotification(message, 'error');
    },

    showNotification: function(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notifcation ${type}`;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
};