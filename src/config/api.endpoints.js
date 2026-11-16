
const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/master/user/login',
  },

  // DASHBOARD: {
  //   RESIDENT: '/client/member/dashboard/get/',
  // },



  MASTER: {
    BUILDING: {
      GET: (id) => `/master/building/get/${id}`
    },
  },

  BUILDING: {
    APARTMENT: {
      GET: (id) => `/api/apartment/get-apartment/${id}?database_name=building`
    },
  },

  CLIENTS: {
    // REGISTER: '/client/register',
    MEMBER: {
      GET: (id) => `/api/member/get-member/${id}?database_name=building`,
      VISITOR: {
        CREATE: '/api/visitor/create?database_name=building'
      }
    }
  },
};

export default API_ENDPOINTS;
