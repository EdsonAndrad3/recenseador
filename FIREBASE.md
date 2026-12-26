# Ligar o login no Firebase

O código já está pronto e apontando para o projeto `recenseador-16359`. Faltam os passos abaixo, em [console.firebase.google.com](https://console.firebase.google.com/project/recenseador-16359). Os nomes dos menus podem mudar um pouco.

## 1. Ativar o login

1. Abra **Authentication** e clique em **Vamos começar**.
2. Em **Método de login**, ative **Google**. Escolha o e-mail de suporte, que aparece para quem entra, e salve.
3. Ative também **E-mail/senha**. Deixe **Link do e-mail** desligado.

## 2. Criar o banco

1. Abra **Firestore Database** e clique em **Criar banco de dados**.
2. Escolha a edição **Standard** e mantenha o nome `(default)`.
3. Em local, escolha **southamerica-east1 (São Paulo)**. Depois não dá para trocar.
4. Escolha **modo de produção**. Não use o modo de teste, que deixa os dados abertos.

## 3. Publicar as regras de acesso

1. No Firestore, abra a aba **Regras**.
2. Apague o que estiver lá, cole todo o conteúdo do arquivo `firestore.rules` e clique em **Publicar**.

Sem esse passo o progresso não é salvo na internet. São essas regras que impedem uma pessoa de ver o progresso de outra.

## 4. Autorizar o endereço do site

Em **Authentication > Configurações > Domínios autorizados**, adicione o endereço onde o site for publicado (por exemplo, `seusite.vercel.app`). Para testar no seu computador, adicione também `localhost`.

## 5. Identificar quem responde pelo site

Em `js/config.js`, preencha `RESPONSAVEL` com um nome e um contato. Eles aparecem na página de privacidade, para quem quiser falar sobre os próprios dados.
