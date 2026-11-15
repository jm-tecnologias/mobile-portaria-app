import API_CONFIG from '../config/api.config';

export async function editProfile(tokenData, params) {
    const response = await fetch(
          `${API_CONFIG.BASE_URL}/api/member/update/${tokenData?.user?.member_id}?database_name=building`, {
          method: 'PATCH',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${tokenData.access_token}`,
          },
          body: JSON.stringify({
            phone: params.phone,
            email:params.email,
            profile_pic_url:params.profile_pic_url

          }),
        })
        const data = await response.json()
        if (!response.ok) {
          throw new Error(data.detail || "Erro de persistencia de dados")
        }
    return data
}