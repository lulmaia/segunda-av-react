# Atividade Navigation

Um aplicativo React Native que foi feito com a temática Fallout que demonstra navegação entre telas, gerenciamento de estado, interface de usuário e integração com Firebase Firestore.

## Funcionalidades

- **Login de Usuário**: Tela de entrada com validação simples
- **Lista de Cursos**: Exibição de programas de treinamento conectados ao Firebase
- **Detalhes do Curso**: Informações completas sobre cada programa
- **Perfil do Usuário**: Dados pessoais e conquistas do habitante
- **Navegação Fluida**: Transições suaves entre telas
- **Integração Firebase**: Dados dinâmicos com tratamento de erros de conexão

## 📁 Estrutura do Projeto

```
src/
├── config/
│   └── FirebaseConfig.js   # Configuração do Firebase
├── data/
│   ├── courses.js          # Exportação do serviço
│   └── coursesService.js   # Serviços do Firebase
├── navigation/
│   └── StackNavigator.js   # Configuração da navegação
└── screens/
    ├── LoginScreen.js      # Tela de login
    ├── HomeScreen.js       # Tela principal com lista
    ├── DetailsScreen.js    # Detalhes do curso
    └── ProfileScreen.js    # Perfil do usuário
```

## Como Funciona

### 1. **Tela de Login (LoginScreen.js)**
```javascript
const [name, setName] = useState('');
const [password, setPassword] = useState('');

const handleLogin = () => {
    if (name.trim()) {
        navigation.navigate('Home', { user: name });
    }
};
```

**O que faz:**
Esta tela captura nome e senha do usuário em dois campos de texto usando useState para armazenar os valores. Quando o usuário toca no botão "ACESSAR VAULT", a função handleLogin valida se o campo nome não está vazio e então usa navigation.navigate('Home', { user: name }) para navegar à próxima tela, passando o nome do usuário como parâmetro. A tela também possui botões alternativos que são apenas visuais e não executam nenhuma ação.

### 2. **Tela Principal (HomeScreen.js)**
```javascript
const [courses, setCourses] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

const loadCourses = async () => {
    try {
        const coursesData = await coursesService.getCourses();
        setCourses(coursesData);
    } catch (error) {
        setError('Não foi possível carregar os programas de treinamento.');
    }
};
```

**O que faz:**
Esta tela conecta-se ao Firebase Firestore para buscar os cursos dinamicamente. Usa três estados: courses para armazenar os dados, loading para mostrar indicador de carregamento e error para tratar falhas de conexão. Quando carrega, tenta inicializar dados no Firebase (se vazio) e depois busca todos os cursos. Se houver erro de conexão, mostra uma tela específica com mensagem de erro e botão "TENTAR NOVAMENTE". Se conectar mas não houver cursos, mostra mensagem apropriada. Quando há cursos, renderiza uma FlatList com cards interativos que navegam para detalhes.

### 3. **Detalhes do Curso (DetailsScreen.js)**
```javascript
const { course } = route.params;

<Text>{course.name}</Text>
<Text>{course.description}</Text>
```

**O que faz:**
Esta tela recebe os dados completos do curso via route.params da tela anterior e organiza as informações em cards bem estruturados. Mostra a descrição do programa em um card e as informações técnicas (duração, dificuldade, instrutor e requisitos) em outro card com layout de linhas organizadas. Possui um botão "INSCREVER-SE" que é apenas visual e um botão "VOLTAR" que usa navigation.goBack() para retornar à tela anterior, demonstrando como receber e exibir dados passados entre telas.

### 4. **Perfil do Usuário (ProfileScreen.js)**
```javascript
<Text>Nome: Habitante Exemplo</Text>
<Text>Nível: 15</Text>
<Text>Experiência: 2847 XP</Text>
```

**O que faz:**
Esta tela mostra dados estáticos do perfil organizados em cards limpos e bem estruturados. Exibe informações pessoais como nome, posto, nível e experiência em um card, e lista as conquistas do usuário em outro card usando bullet points. Possui um botão "EDITAR PERFIL" que é apenas visual e um botão "SAIR DO VAULT" que usa navigation.navigate('Login') para fazer logout e retornar à tela inicial, demonstrando como organizar informações de forma clara e intuitiva.

## 🎨 Design e Estilo

### Paleta de Cores Fallout:
- **Fundo**: `#0F172A` (Preto escuro)
- **Cards**: `#1E293B` (Cinza escuro)
- **Destaque**: `#FFD700` (Amarelo Vault-Tec)
- **Texto**: `#F1F5F9` (Branco suave)
- **Bordas**: `#374151` (Cinza médio)

### Componentes Visuais:
- **Cards**: Containers com bordas arredondadas
- **Botões**: Elementos interativos com cores temáticas
- **Tipografia**: Textos hierárquicos com pesos diferentes

## 🔄 Fluxo de Navegação

```
Login → Home → Details
  ↓       ↓
Logout ← Profile
```

1. **Login**: Usuário insere credenciais
2. **Home**: Lista de cursos disponíveis
3. **Details**: Informações específicas do curso
4. **Profile**: Dados pessoais e logout

## 🔥 Integração Firebase

### **Configuração (FirebaseConfig.js)**
```javascript
const firebaseConfig = {
    apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
    // ... outras configurações
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
```

### **Serviços (coursesService.js)**
```javascript
export const coursesService = {
    async getCourses() {
        const querySnapshot = await getDocs(collection(db, 'courses'));
        return querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    },

    async addCourse(course) {
        const docRef = await addDoc(collection(db, 'courses'), course);
        return docRef.id;
    }
};
```

**Cursos Iniciais (Auto-populados):**
- Sobrevivência Básica
- Tecnologia Vault-Tec
- Combate e Defesa
- Medicina de Campo

## 🧩 Conceitos React Native Utilizados

### **Estados (useState)**
```javascript
const [name, setName] = useState('');
```
- Armazena dados que podem mudar
- Atualiza interface quando valor muda

### **Navegação (React Navigation)**
```javascript
navigation.navigate('Home', { user: name });
```
- Muda de uma tela para outra
- Passa dados entre telas

### **Props e Parâmetros**
```javascript
const { user } = route.params || {};
```
- Recebe dados de outras telas
- Compartilha informações entre componentes

### **Listas (FlatList)**
```javascript
<FlatList
    data={courses}
    renderItem={renderCourse}
    keyExtractor={(item) => item.id.toString()}
/>
```
- Renderiza listas de dados
- Otimizada para performance

### **Firebase Firestore**
```javascript
import { collection, getDocs, addDoc } from 'firebase/firestore';
import { db } from '../config/FirebaseConfig';

const querySnapshot = await getDocs(collection(db, 'courses'));
```
- Banco de dados NoSQL em tempo real
- Operações assíncronas com async/await
- Tratamento de erros de conexão

### **Gerenciamento de Estado Assíncrono**
```javascript
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
    initializeAndLoadCourses();
}, []);
```
- Estados para loading e error
- useEffect para carregar dados na inicialização
- Tratamento de estados de carregamento

### **Estilos (StyleSheet)**
```javascript
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A',
    }
});
```
- Define aparência dos componentes
- Organiza estilos de forma eficiente

## 🚀 Como Executar

### Pré-requisitos:
- Node.js instalado
- Expo CLI instalado
- Emulador ou dispositivo físico
- Projeto Firebase configurado

### Passos:
1. **Clone o projeto**
```bash
git clone <https://github.com/lulmaia/navigation-atividades>
cd atividade-navigation
```

2. **Configure Firebase**
   - Crie um projeto no [Firebase Console](https://console.firebase.google.com/)
   - Ative o Firestore Database
   - Copie as configurações para o arquivo `.env`:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=sua_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=seu_projeto.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=seu_projeto_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=seu_projeto.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=seu_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=seu_app_id
```

3. **Instale dependências**
```bash
npm install
```

4. **Execute o projeto**
```bash
npm start
```

5. **Abra no dispositivo**
- Escaneie QR code com Expo Go
- Ou execute em emulador

## 📱 Como Usar o App

1. **Faça Login**
   - Digite qualquer nome
   - Digite qualquer senha
   - Toque em "ACESSAR VAULT"

2. **Explore os Cursos**
   - Aguarde carregamento dos dados do Firebase
   - Se houver erro de conexão, toque em "TENTAR NOVAMENTE"
   - Veja lista de programas carregados dinamicamente
   - Toque em um curso para ver detalhes

3. **Visualize Detalhes**
   - Leia informações completas
   - Toque em "VOLTAR" para retornar

4. **Acesse seu Perfil**
   - Toque em "PERFIL DO HABITANTE"
   - Veja suas informações
   - Faça logout se desejar

## 🔧 Tratamento de Erros

- **Sem Internet**: Mostra "Erro de Conexão" com botão retry
- **Firebase Indisponível**: Mensagem específica de erro
- **Dados Vazios**: Auto-popula com cursos iniciais
- **Falha Geral**: Opção de recarregar dados

## 🔗 Dependências Principais

```json
{
  "@react-navigation/native": "^7.1.18",
  "@react-navigation/native-stack": "^7.3.27",
  "firebase": "^12.6.0",
  "react": "19.1.0",
  "react-native": "0.81.4"
}
```

---
