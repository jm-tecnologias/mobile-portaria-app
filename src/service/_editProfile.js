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
      email: params.email,
      profile_pic_url: params.profile_pic_url

    }),
  })
  const data = await response.json()
  if (!response.ok) {
    throw new Error(data.detail || "Erro de persistencia de dados")
  }
  return data
}

export async function uploadPhoto(tokenData, params) {
  console.log('PARAMS: ', params)
  const response = await fetch(
    `${API_CONFIG.BASE_URL}/api/member/images/upload?database_name=building`, {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${tokenData.access_token}`,
    },
    body: params,
  })
  const responseText = await response.text();
  console.log('RESPOSTA: ', responseText)

  let data;

  try {
    data = JSON.parse(responseText);
  } catch {
    throw new Error(
      `Resposta inválida da API. HTTP ${response.status}.`
    );
  }

  if (!response.ok) {
    throw new Error(
      typeof data.detail === 'string'
        ? data.detail
        : JSON.stringify(data.detail || data)
    );
  }

  if (!data.url) {
    throw new Error(
      'O servidor não devolveu o URL da fotografia.'
    );
  }
  console.log('FOTO:', data)
  console.log('FOTO uri:', data.url)
  return data
}