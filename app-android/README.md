# Caixa Tostes — app Android

App do caixa (PDV) para o tablet: é a pasta `caixa/` deste repositório dentro de um app próprio (WebView).

- Os arquivos do caixa, as fotos e as fontes vão dentro do app: abre e funciona sem internet.
- Com internet, o app busca no site `data/menu.js`, `data/config.js` e o cardápio dos gelados e guarda uma cópia; sem internet, usa a última cópia (ou a que veio no app).
- Pedidos ficam no tablet. Ajustes › Baixar backup salva em Downloads › Caixa Tostes.

## Versão nova
O workflow `.github/workflows/apk.yml` gera o APK a cada mudança em `caixa/`, `data/` ou `app-android/` (ou em Actions › Run workflow) e publica em **Releases › Caixa Tostes**:
https://github.com/Cammeo-eng/Caf-Tostes/releases/download/caixa-app/caixa-tostes.apk
Instale por cima da versão anterior; os pedidos continuam no tablet.

## A chave do app (fica fora do repositório)
O APK é assinado com uma chave guardada nos segredos do GitHub (Settings › Secrets and variables › Actions):
- `CAIXA_KEYSTORE_B64`: o arquivo da chave em base64
- `CAIXA_KEY_PASS`: a senha

Guarde uma cópia do arquivo da chave. O Android só instala uma atualização por cima se ela vier assinada com a mesma chave; sem ela, seria preciso desinstalar o app (e perder os pedidos guardados) para instalar de novo.

