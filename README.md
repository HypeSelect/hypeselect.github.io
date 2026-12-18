# Hype Select v3 — Pacote Completo (Painel + Vitrine + Firebase)

Pacote pronto para rodar sua operação no PC, tablet e iPhone em tempo real, com custo inicial zero no plano gratuito do Firebase (Spark).

## Arquivos do pacote

- `index.html` — Vitrine pública / Link na Bio do Instagram (sem expor custos, margens ou dados de clientes).
- `admin.html` — Painel interno protegido por login (Pedidos, Clientes/Leads, HS Club & Afiliados, Produtos & Precificador, Financeiro, Documentos imprimíveis/PDF e Configurações).
- `firebase-config.js` — Único arquivo onde você cola as chaves do Firebase (lido pelos dois arquivos acima).
- `firestore.rules` — Regras de segurança prontas para o Firestore (separa vitrine pública dos dados privados da loja).
- `icon.svg`, `manifest.json`, `manifest-vitrine.json`, `sw.js` — Suporte para instalar como app (PWA) na tela inicial do iPhone, tablet e PC.

## Regras comerciais já aplicadas

- **Sem venda a prazo:** todo pedido passa de `Interesse` para `Pagamento confirmado` somente com pagamento integral (100%).
- **Formas de pagamento:** Pix (desconto configurável), Espécie (desconto configurável) e Cartão em até 10x sem juros (preço cheio, com tabela editável de taxas por parcela).
- **HS Club separado de Afiliados:** pontos liberados 7 dias após entrega confirmada, validade individual de 12 meses, nível (12m) separado do saldo resgatável, sem duplicar indicação com comissão de afiliado.
- **Segurança de dados:** os custos, fretes e margens ficam só na coleção privada `produtos`; a vitrine lê apenas a versão limpa em `vitrine`.

## Passo a passo para colocar no ar (15 min)

### 1. Criar o projeto gratuito no Firebase
1. Acesse [console.firebase.google.com](https://console.firebase.google.com) e crie um projeto (ex.: `hype-select`).
2. Mantenha no plano **Spark (Gratuito)** — não precisa cadastrar cartão.
3. No menu **Build > Authentication**: clique em *Começar*, ative **E-mail/senha** e crie **seu único usuário** na aba *Users* (adicione seu e-mail e senha forte). **Copie o User UID** gerado.
4. No menu **Build > Firestore Database**: clique em *Criar banco de dados*, escolha a região mais próxima (ex.: `southamerica-east1` — São Paulo) e inicie em **modo de produção**.
5. Na aba **Regras (Rules)** do Firestore: apague o conteúdo, cole o texto inteiro de `firestore.rules`, substitua `COLE_SEU_UID_ADMIN_AQUI` pelo **User UID** que você copiou no passo 3 e clique em **Publicar**.

### 2. Colar as chaves no `firebase-config.js`
1. No Firebase Console, clique na engrenagem > **Configurações do projeto** > seção *Seus aplicativos* > ícone Web (`</>`).
2. Registre um app (ex.: `hype-select-web`).
3. Copie o objeto `firebaseConfig` gerado e substitua os valores `COLE_AQUI_...` no arquivo `firebase-config.js`.

### 3. Publicar na internet (GitHub Pages gratuito)
1. Crie um repositório no GitHub (ex.: `hypeselect`).
2. Envie todos os arquivos desta pasta (mantendo na raiz).
3. Vá em **Settings > Pages** > em *Branch*, escolha `main` / `/ (root)` e salve.
4. Em poucos minutos seus endereços ficam ativos:
   - Link da bio (Instagram): `https://SEU-USUARIO.github.io/hypeselect/`
   - Seu painel privado: `https://SEU-USUARIO.github.io/hypeselect/admin.html`

> Dica: adicione o domínio `SEU-USUARIO.github.io` em **Firebase > Authentication > Settings > Authorized domains**.

### 4. Instalar como app (iPhone, tablet e PC)
- **iPhone (Safari):** abra o link `admin.html`, toque em *Compartilhar* > *Adicionar à Tela de Início*.
- **PC / Android (Chrome ou Edge):** abra `admin.html` e clique no ícone de instalação na barra de endereços (*Instalar HS Painel*).

### 5. Primeiro uso e fotos dos produtos
- Para testar antes de configurar o Firebase, basta abrir `index.html` e `admin.html` (eles rodam em **Modo Demonstração Local**). Para módulos no PC, prefira usar o *Live Server* do VS Code ou publicar no GitHub Pages.
- Quando ativar o Firebase pela primeira vez, vá em **Configurações > Importar dados locais para a nuvem** se quiser subir seus produtos já cadastrados.
- **Fotos no plano gratuito:** ao enviar uma imagem pelo painel, ela é comprimida automaticamente para caber com folga no Firestore (sem precisar do Firebase Storage, que exige plano pago em novos projetos). Você também pode colar qualquer URL `https://` direta.
