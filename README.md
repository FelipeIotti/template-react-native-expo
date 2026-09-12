# template-react-native-expo

Template de aplicativo em **React Native + Expo**, com Expo Router e navegação por arquivo.

O fluxo de autenticação vem inteiro, que é o que costuma custar os primeiros dias de um projeto novo: entrada, cadastro de conta, recuperação de senha, confirmação por token e redefinição — cada etapa como rota própria em `app/(auth)/`, separada da área logada em `app/(main)/`, com tabs e a área de configurações já montadas.

**O que já vem pronto**

- Grupos de rota `(auth)` e `(main)` com tabs, e rotas dinâmicas para os fluxos com token
- Formulários com React Hook Form e validação Zod
- Cliente HTTP em Axios e sessão persistida em AsyncStorage
- Tipagem de assets (SVG e PNG) e fontes do Google já carregadas

**Stack** — React Native · Expo · Expo Router · TypeScript · React Hook Form · Zod · Axios
