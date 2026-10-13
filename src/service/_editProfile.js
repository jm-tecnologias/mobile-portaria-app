import API_CONFIG from '../config/api.config';

export async function editProfile(token, params) {
    const response = await fetch(
          `${API_CONFIG.BASE_URL}/client/member/update/profile/${token}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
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