
const API_CONFIG = {
  BASE_URL: 'http://192.168.1.100:80',

  TIMEOUT: 15000,

  HEADERS: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
};

export const getProfileImageUrl = (url) => {
      if (!url) return null;
  
      // Mantém URLs absolutos, se já estiverem configurados.
      if (url.startsWith('http://') || url.startsWith('https://')) {
        // Corrige URLs locais quando o backend devolve localhost.
        if (
          url.startsWith('http://127.0.0.1:8000') ||
          url.startsWith('http://localhost:8000')
        ) {
          return url.replace(
            /^http:\/\/(127\.0\.0\.1|localhost):8000/,
            API_CONFIG.BASE_URL
          );
        }
  
        return url;
      }
  
      return `${API_CONFIG.BASE_URL}/${url.replace(/^\/+/, '')}`;
    };


export default API_CONFIG;
