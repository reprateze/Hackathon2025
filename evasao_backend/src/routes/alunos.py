import os
import requests
import urllib3
import google.generativeai as genai # Import Gemini library
import json # Para formatar dados para o prompt
from flask import Blueprint, jsonify, request, current_app
from datetime import datetime, timedelta

# Desabilitar avisos de SSL inseguro
urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)

alunos_bp = Blueprint("alunos", __name__)

API_BASE_URL = "https://api.unifenas.br/v1"
API_EMAIL = "hackathon@unifenas.br"
API_PASSWORD = "hackathon#2025"

# --- Configuração do Gemini --- #
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
gemini_model = None # Inicializa como None
if not GEMINI_API_KEY:
    print("AVISO: Chave da API do Gemini não encontrada na variável de ambiente GEMINI_API_KEY. O chat com IA estará desabilitado.")
else:
    try:
        genai.configure(api_key=GEMINI_API_KEY)
        # Inicializar o modelo (ex: gemini-1.5-flash). Ajuste conforme necessário.
        gemini_model = genai.GenerativeModel("gemini-1.5-flash") # Usando um modelo mais recente
        print("Cliente Gemini configurado com sucesso.")
    except Exception as e:
        print(f"ERRO ao configurar o cliente Gemini: {e}")
        # gemini_model permanece None, desabilitando o chat

# --- State for storing the token (simple in-memory cache) --- #
api_token = None
api_token_expiry = None

# Criar uma sessão global do requests com SSL desabilitado
session = requests.Session()
session.verify = False  # Desabilitar verificação SSL para toda a sessão

def get_api_token():
    """Gets a valid API token, requesting a new one if needed."""
    global api_token, api_token_expiry

    if api_token and api_token_expiry and api_token_expiry > datetime.now() + timedelta(minutes=5):
        return api_token

    try:
        current_app.logger.info(f"Tentando obter token da API com email: {API_EMAIL}")
        response = session.post(
            f"{API_BASE_URL}/get-token",
            headers={"Accept": "application/json", "Content-Type": "application/json"},
            json={"email": API_EMAIL, "password": API_PASSWORD},
            timeout=10,  # Add timeout
            verify=False,
        )
        current_app.logger.info(f"Status code da resposta /get-token: {response.status_code}")
        
        # Log da resposta para depuração
        try:
            resp_text = response.text
            current_app.logger.info(f"Resposta da API /get-token: {resp_text[:200]}...")
        except Exception as log_err:
            current_app.logger.warning(f"Não foi possível logar o conteúdo da resposta /get-token: {log_err}")
            
        response.raise_for_status()
        data = response.json()
        api_token = data.get("access_token")
        if not api_token:
            current_app.logger.error(f"Token não encontrado na resposta /get-token: {data}")
            return None
            
        api_token_expiry = datetime.now() + timedelta(hours=1)
        current_app.logger.info("Successfully obtained new API token.")
        return api_token
    except requests.exceptions.RequestException as e:
        current_app.logger.error(f"Error getting API token: {e}")
        if hasattr(e, "response") and e.response is not None:
            try:
                current_app.logger.error(f"Response status /get-token: {e.response.status_code}, content: {e.response.text[:200]}")
            except:
                pass
        api_token = None
        api_token_expiry = None
        return None

# --- Function to get Moodle users with detailed logging --- #
def get_moodle_users():
    """Fetches the list of Moodle users from the API with detailed logging."""
    token = get_api_token()
    if not token:
        current_app.logger.error("Falha ao obter token antes de buscar usuários.")
        return None

    try:
        current_app.logger.info(f"Tentando buscar usuários de {API_BASE_URL}/moodle/usuarios")
        response = session.get(
            f"{API_BASE_URL}/moodle/usuarios",
            headers={"Accept": "application/json", "Authorization": f"Bearer {token}"},
            timeout=15,
            verify=False  # Add timeout
        )
        current_app.logger.info(f"Status code da resposta /moodle/usuarios: {response.status_code}")
        
        # Log da resposta para depuração
        try:
            resp_text = response.text
            # Log more content to see if there"s an error message
            current_app.logger.info(f"Resposta da API /moodle/usuarios (primeiros 500 chars): {resp_text[:500]}...") 
        except Exception as log_err:
            current_app.logger.warning(f"Não foi possível logar o conteúdo da resposta /moodle/usuarios: {log_err}")
            
        response.raise_for_status() # Raise HTTPError for bad responses (4xx or 5xx)
        
        users = response.json()
        
        # Validate if the response is a list
        if not isinstance(users, list):
            current_app.logger.error(f"API /moodle/usuarios não retornou uma lista. Tipo: {type(users)}, Resposta: {users}")
            return None # Indicate failure
            
        current_app.logger.info(f"Successfully fetched {len(users)} Moodle users.")
        return users
        
    except requests.exceptions.HTTPError as http_err:
        current_app.logger.error(f"HTTP error occurred fetching Moodle users: {http_err}") 
        current_app.logger.error(f"Response status /moodle/usuarios: {http_err.response.status_code}, content: {http_err.response.text[:500]}")
        if http_err.response.status_code == 401:
             global api_token, api_token_expiry
             api_token = None
             api_token_expiry = None
             current_app.logger.info("Token possivelmente expirado, limpando para forçar atualização.")
        return None # Indicate failure
    except requests.exceptions.RequestException as req_err:
        current_app.logger.error(f"Request error occurred fetching Moodle users: {req_err}")
        return None # Indicate failure
    except Exception as e:
        # Catch other potential errors like JSONDecodeError
        current_app.logger.error(f"An unexpected error occurred fetching Moodle users: {e}")
        # Log response text if available, as it might not be valid JSON
        if "response" in locals() and hasattr(response, "text"):
             current_app.logger.error(f"Response text causing error: {response.text[:500]}")
        return None # Indicate failure

# --- Função para simular dados de usuários caso a API real falhe --- #
def get_simulated_moodle_users():
    """Retorna dados simulados de usuários para demonstração quando a API real falha."""
    current_app.logger.warning("Usando dados simulados de usuários devido a falha na API real.")
    
    # Criar dados simulados baseados no formato esperado da API
    return [
        {
            "user_id": "USER_001",
            "name": "Ana Silva",
            "user_lastaccess": (datetime.now() - timedelta(days=20)).strftime("%Y-%m-%d %H:%M:%S.000")
        },
        {
            "user_id": "USER_002",
            "name": "Bruno Santos",
            "user_lastaccess": (datetime.now() - timedelta(days=5)).strftime("%Y-%m-%d %H:%M:%S.000")
        },
        {
            "user_id": "USER_003",
            "name": "Carla Oliveira",
            "user_lastaccess": (datetime.now() - timedelta(days=10)).strftime("%Y-%m-%d %H:%M:%S.000")
        },
        {
            "user_id": "USER_004",
            "name": "Daniel Pereira",
            "user_lastaccess": (datetime.now() - timedelta(days=2)).strftime("%Y-%m-%d %H:%M:%S.000")
        },
        {
            "user_id": "USER_005",
            "name": "Eduarda Costa",
            "user_lastaccess": (datetime.now() - timedelta(days=15)).strftime("%Y-%m-%d %H:%M:%S.000")
        },
        {
            "user_id": "USER_006",
            "name": "Felipe Martins",
            "user_lastaccess": (datetime.now() - timedelta(days=8)).strftime("%Y-%m-%d %H:%M:%S.000")
        },
        {
            "user_id": "USER_007",
            "name": "Gabriela Souza",
            "user_lastaccess": (datetime.now() - timedelta(days=30)).strftime("%Y-%m-%d %H:%M:%S.000")
        },
        {
            "user_id": "USER_008",
            "name": "Henrique Lima",
            "user_lastaccess": (datetime.now() - timedelta(days=1)).strftime("%Y-%m-%d %H:%M:%S.000")
        }
    ]

# --- Risk Calculation (Corrected Structure) --- #
def calcular_risco_adaptado(aluno_api_data):
    """Calculates risk based primarily on last access time from API."""
    last_access_str = aluno_api_data.get("user_lastaccess")
    user_id = aluno_api_data.get('user_id', 'ID Desconhecido') # Get user_id for logging

    if not last_access_str:
        current_app.logger.warning(f"Último acesso não encontrado para o usuário {user_id}. Definindo risco como Alto.")
        return "Alto", None

    try:
        # Attempt to parse the date string (assuming format 'YYYY-MM-DD HH:MM:SS.fff')
        last_access_dt = datetime.strptime(last_access_str.split(".")[0], "%Y-%m-%d %H:%M:%S")
        days_since_access = (datetime.now() - last_access_dt).days

        if days_since_access > 14:
            risk = "Alto"
        elif days_since_access > 7:
            risk = "Médio"
        else:
            risk = "Baixo"
        return risk, days_since_access

    except (ValueError, TypeError) as e:
        # Log error if parsing fails
        current_app.logger.warning(f"Não foi possível analisar o último acesso 	'{last_access_str}	' para o usuário {user_id}: {e}")
        return "Indeterminado", None # Return Indeterminate if parsing fails

    except Exception as e:
        # Catch any other unexpected errors during calculation
        current_app.logger.error(f"Erro inesperado ao calcular o risco para o usuário {user_id}: {e}")
        return "Indeterminado", None # Return Indeterminate for other errors

# --- Helper to get all students with calculated risk from API --- #
def get_all_students_with_risk_from_api():
    users_api = get_moodle_users()
    
    if users_api is None:
        current_app.logger.warning("Usando dados simulados devido à falha na API real")
        users_api = get_simulated_moodle_users()

    alunos_com_risco = []

    for user in users_api:
        # Calcula risco e dias desde o último acesso
        risk, days_since_access = calcular_risco_adaptado(user)

        # Cria uma cópia dos dados do usuário, preservando tudo que veio da API
        aluno_data = user.copy()

        # Adiciona/enriquece com dados calculados
        aluno_data["lastLoginDaysAgo"] = days_since_access
        aluno_data["risk"] = risk

        # Adiciona ao resultado final
        alunos_com_risco.append(aluno_data)

    return alunos_com_risco

# --- Adapted AI Analysis Summary --- #
def gerar_analise_ia_api(alunos_com_risco):
    """Generates AI analysis summary based on calculated risks from API data."""
    if not alunos_com_risco:
        return {
            "highRiskCount": 0, "mediumRiskCount": 0, "lowRiskCount": 0,
            "summary": "Não foi possível gerar a análise (sem dados de alunos)."
        }

    high_risk_count = sum(1 for aluno in alunos_com_risco if aluno["risk"] == "Alto")
    medium_risk_count = sum(1 for aluno in alunos_com_risco if aluno["risk"] == "Médio")
    low_risk_count = sum(1 for aluno in alunos_com_risco if aluno["risk"] == "Baixo")
    indeterminate_count = sum(1 for aluno in alunos_com_risco if aluno["risk"] == "Indeterminado")

    total_alunos = len(alunos_com_risco)
    summary = f"Análise de {total_alunos} aluno(s): {high_risk_count} em risco alto, {medium_risk_count} em risco médio, {low_risk_count} em risco baixo."
    if indeterminate_count > 0:
        summary += f" {indeterminate_count} com risco indeterminado (verificar dados)."

    if high_risk_count > 0:
        alunos_alto_risco_nomes = [aluno["name"] for aluno in alunos_com_risco if aluno["risk"] == "Alto"]
        nomes_str = ", ".join(alunos_alto_risco_nomes[:3])
        if len(alunos_alto_risco_nomes) > 3:
            nomes_str += "..."
        summary += f" Alunos em risco alto incluem: {nomes_str}. Recomenda-se acompanhamento."
    elif medium_risk_count > 0:
         summary += " Recomenda-se monitorar alunos de risco médio."
    else:
         summary += " Nenhum aluno identificado com risco alto ou médio baseado no último acesso."

    return {
        "highRiskCount": high_risk_count,
        "mediumRiskCount": medium_risk_count,
        "lowRiskCount": low_risk_count,
        "summary": summary,
    }

# --- API Endpoints --- #

@alunos_bp.route("/alunos", methods=["GET"])
def get_alunos():
    alunos_com_risco = get_all_students_with_risk_from_api()
    # Não verificamos se é None porque agora sempre retornamos pelo menos dados simulados
    return jsonify(alunos_com_risco)

@alunos_bp.route("/analise-ia", methods=["GET"])
def get_analise_ia():
    alunos_com_risco = get_all_students_with_risk_from_api()
    analise = gerar_analise_ia_api(alunos_com_risco)
    return jsonify(analise)

@alunos_bp.route("/consulta-ia", methods=["GET"])
def consulta_ia():
    # Este endpoint pode ser descontinuado ou adaptado se o chat for a forma principal de consulta
    query_type = request.args.get("tipo")
    alunos_com_risco = get_all_students_with_risk_from_api()
    
    resultado = []
    titulo = "Consulta IA"
    valid_types = ["risco_alto", "risco_medio_alto", "sem_acesso_recente"]

    if query_type == "risco_alto":
        titulo = "Alunos com Risco Alto (Último Acesso > 14 dias ou Nulo)"
        resultado = [aluno for aluno in alunos_com_risco if aluno["risk"] == "Alto"]
    elif query_type == "risco_medio_alto":
        titulo = "Alunos com Risco Médio ou Alto (Último Acesso > 7 dias ou Nulo)"
        resultado = [aluno for aluno in alunos_com_risco if aluno["risk"] in ["Médio", "Alto"]]
    elif query_type == "sem_acesso_recente":
        titulo = "Alunos sem Acesso há mais de 7 dias"
        resultado = [aluno for aluno in alunos_com_risco if aluno.get("lastLoginDaysAgo", -1) > 7 or aluno["risk"] == "Alto"]
    else:
        valid_types_str = ", ".join(valid_types)
        return jsonify({"erro": f"Tipo de consulta inválido. Tipos válidos: {valid_types_str}"}), 400

    return jsonify({"titulo": titulo, "alunos": resultado})

# --- Novo Endpoint de Chat com Gemini --- #
@alunos_bp.route("/chat-gemini", methods=["POST"])
def chat_gemini():
    if not GEMINI_API_KEY or not gemini_model:
        return jsonify({"error": "API do Gemini não configurada ou chave não encontrada."}), 503 # Service Unavailable

    data = request.get_json()
    user_message = data.get("message")

    if not user_message:
        return jsonify({"error": "Mensagem do usuário não fornecida."}), 400

    try:
        # 1. Buscar dados atualizados dos alunos (com fallback para simulação)
        alunos_com_risco = get_all_students_with_risk_from_api()
        if not alunos_com_risco:
             return jsonify({"error": "Não foi possível obter dados dos alunos para a consulta."}), 500

        # 2. Preparar um contexto com os dados para o Gemini
        #    (Simplificado aqui - enviar um resumo e a lista completa pode ser muito grande)
        #    Vamos enviar a análise geral e a lista de alunos em risco alto/médio como contexto.
        analise_geral = gerar_analise_ia_api(alunos_com_risco)
        alunos_risco_alto_medio = [
            aluno for aluno in alunos_com_risco 
            if aluno["risk"] in ["Alto", "Médio"]
        ]
        
        # Limitar a quantidade de dados enviados para evitar exceder limites
        MAX_ALUNOS_CONTEXTO = 593
        if len(alunos_risco_alto_medio) > MAX_ALUNOS_CONTEXTO:
            alunos_contexto = alunos_risco_alto_medio[:MAX_ALUNOS_CONTEXTO]
            contexto_aviso = f" (mostrando os primeiros {MAX_ALUNOS_CONTEXTO} alunos em risco)"
        else:
            alunos_contexto = alunos_risco_alto_medio
            contexto_aviso = ""
            
        # Converter para JSON string para incluir no prompt
        try:
            contexto_alunos_json = json.dumps(alunos_contexto, indent=2, ensure_ascii=False)
        except Exception as json_err:
            current_app.logger.error(f"Erro ao serializar contexto de alunos para JSON: {json_err}")
            contexto_alunos_json = "[Erro ao formatar dados dos alunos]"
            
        # 3. Formatar o prompt para o Gemini
        prompt = f"""
        Você é um assistente de análise de dados de evasão de alunos EAD.
        Sua tarefa é responder perguntas sobre os dados dos alunos fornecidos.
        
        Contexto Geral:
        {analise_geral["summary"]}
        
        Dados dos Alunos em Risco (Alto ou Médio){contexto_aviso}:
        ```json
        {contexto_alunos_json}
        ```
        
        Pergunta do Usuário:
        {user_message}
        
        Responda à pergunta do usuário com base nos dados fornecidos. Seja claro e conciso.
        Se a pergunta não puder ser respondida com os dados fornecidos, informe isso.
        """
        
        current_app.logger.info(f"Enviando prompt para Gemini (primeiros 300 chars): {prompt[:300]}...")

        # 4. Chamar gemini_model.generate_content(prompt)
        # Usar generate_content para modelos mais recentes
        response_gemini = gemini_model.generate_content(prompt)
        
        # 5. Retornar a resposta do Gemini.
        # Acessar o texto da resposta
        gemini_response_text = response_gemini.text
        current_app.logger.info(f"Resposta recebida do Gemini: {gemini_response_text[:200]}...")
        
        return jsonify({"response": gemini_response_text})

    except Exception as e:
        current_app.logger.error(f"Erro ao processar chat com Gemini: {e}")
        # Tentar obter mais detalhes do erro do Gemini, se disponível
        error_details = str(e)
        if hasattr(e, "response") and hasattr(e.response, "text"):
             error_details += f" | Response: {e.response.text[:200]}"
        return jsonify({"error": f"Erro interno ao processar a solicitação do chat: {error_details}"}), 500


