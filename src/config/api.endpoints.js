
const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/client/auth/user/login',
  },

  DASHBOARD: {
    RESIDENT: '/client/member/dashboard/get/',
  },

  INVITES: {
    CREATE: '/visitor/register',
    LIST: '/visitor/find-all',
    DETAIL: (id) => `/visitor/${id}`,
    UPDATE: (id) => `/visitor/update/${id}`,
    DELETE: (id) => `/visitor/delete/${id}`,
  },

  CLIENTS: {
    REGISTER: '/client/register',
    LIST: '/client/find-all',
    DETAIL: (id) => `/client/${id}`,
    UPDATE: (id) => `/client/update/${id}`,
  },
};

export default API_ENDPOINTS;
