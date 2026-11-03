import API_CONFIG from '../config/api.config';

export async function createInvite(tokenData, params) {
    const response = await fetch(
          `${API_CONFIG.BASE_URL}/client/member/visitor/register`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${tokenData.access_token}`,
          },
          body: JSON.stringify({
            member_id: params.member_id,
            name: params.name,
            phone: params.phone,
            visitor_date: params.visitor_date,
            visitor_time: params.visitor_time,
            description: params.description
          }),
        })
        const data = await response.json()
        if (!response.ok) {
          throw new Error(data.detail || "Erro de persistencia de dados")
        }
    return data
}