window.PortfolioAuth = {
  async getSession() {
    return sessionStorage.getItem('portfolioAdminSession') === 'authenticated'
      ? { user: { username: 'S Kribhakaran' } }
      : null;
  },

  async signIn(username, password) {
    if (username === 'S Kribhakaran' && password === 'kribha@1230') {
      sessionStorage.setItem('portfolioAdminSession', 'authenticated');
      return { data: { session: { user: { username } } }, error: null };
    }

    return {
      data: null,
      error: { message: 'Invalid username or password.' },
    };
  },

  async signOut() {
    sessionStorage.removeItem('portfolioAdminSession');
  },
};
