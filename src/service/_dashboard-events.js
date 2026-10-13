// const API_URL = 'http://127.0.0.1:8000'
// export const fetchDashboard = async (token) => {
//     const response = await fetch(
//         `${API_URL}/client/member/dashboard/get/${token}`, {
//         method: 'GET',
//         headers: {
//             'Content-Type': 'application/json',
//             'Accept': '*/*'
//         }
//     }
//     );
//     if (!response.ok) {
//         throw new Error(`Erro: HTTP ${response.status}`)

//     }
//     const data = await response.json();
//     return data
// }



import API_CONFIG from '../config/api.config';
import API_ENDPOINTS from '../config/api.endpoints';

export async function fetchDashboard(accessToken) {
  const response = await fetch(
    `${API_CONFIG.BASE_URL}${API_ENDPOINTS.DASHBOARD.RESIDENT}${accessToken}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': '*/*',
      },
    }
  );

  if (!response.ok) {
    const message = await response.text();

    throw new Error(
      message || `Erro HTTP: ${response.status}`
    );
  }

  return response.json();
}
