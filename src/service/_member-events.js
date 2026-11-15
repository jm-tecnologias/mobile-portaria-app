import API_CONFIG from '../config/api.config';
import API_ENDPOINTS from '../config/api.endpoints';

// export async function fetchDashboard(data) {
//   const response = await fetch(
//     `${API_CONFIG.BASE_URL}${API_ENDPOINTS.DASHBOARD.RESIDENT}`,
//     {
//       method: 'GET',
//       headers: {
//         'Accept': 'application/json',
//         'Authorization': `Bearer ${data.access_token}`,
//       },
//     }
//   );

//   if (!response.ok) {
//     const message = await response.text();

//     throw new Error(
//       message || `Erro HTTP: ${response.status}`
//     );
//   }

//   return response.json();
// }


export async function getMemberDate(data) {
  const response = await fetch(
     `${API_CONFIG.BASE_URL}${API_ENDPOINTS.CLIENTS.MEMBER.GET(data.user.member_id)}`,
    {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${data.access_token}`,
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