// Substitui 192.168.1.100 pelo IP real do computador onde o FastAPI está a correr.
// O IP deve ser acessível a partir do telemóvel e ambos devem estar na mesma rede, caso estejas a testar localmente.

const API_HOST = 'http://192.168.1.100:8000';

export const API_URL = API_HOST;
export const MEDIA_URL = `${API_HOST}/media`;

export default API_HOST;
