import React, { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { ConfigProvider } from 'antd';
import { store } from './store';
import { AppRoutes } from './routes/AppRoutes';
import './index.css';

// Custom Ant Design theme
const theme = {
  token: {
    colorPrimary: '#1890ff',
    colorSuccess: '#52c41a',
    colorWarning: '#faad14',
    colorError: '#f5222d',
    colorInfo: '#1890ff',
    borderRadius: 6,
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  components: {
    Layout: {
      headerBg: '#ffffff',
      siderBg: '#ffffff',
      bodyBg: '#f5f5f5',
    },
    Menu: {
      itemBg: 'transparent',
      itemSelectedBg: '#e6f7ff',
      itemHoverBg: '#f0f0f0',
    },
  },
};

function App() {
  useEffect(() => {
    // Initialize authentication state from localStorage
    const token = localStorage.getItem('token');
    if (token) {
      // Here you would typically validate the token and set user state
      // For demo purposes, we'll simulate a logged-in admin user
      const mockUser = {
        id: '1',
        username: 'admin',
        email: 'admin@hrm.com',
        role: 'admin' as const,
        fullName: 'Administrator',
      };
      
      store.dispatch({
        type: 'auth/loginSuccess',
        payload: mockUser,
      });
    }
  }, []);

  return (
    <Provider store={store}>
      <ConfigProvider theme={theme}>
        <BrowserRouter>
          <div className="App">
            <AppRoutes />
          </div>
        </BrowserRouter>
      </ConfigProvider>
    </Provider>
  );
}

export default App;