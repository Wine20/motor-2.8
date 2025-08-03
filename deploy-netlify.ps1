# Script de deploy para Netlify

# Verifica se o Netlify CLI está instalado
$netlifyInstalled = Get-Command netlify -ErrorAction SilentlyContinue
if (-not $netlifyInstalled) {
    Write-Host "Instalando Netlify CLI..."
    npm install -g netlify-cli
}

# Executa o build
Write-Host "Executando build..."
npm run build

# Verifica se o build foi bem-sucedido
if (-not (Test-Path -Path "./dist")) {
    Write-Host "Erro no build. Verifique os logs acima." -ForegroundColor Red
    exit 1
}

# Verifica se o site já está inicializado no Netlify
$siteInitialized = Test-Path -Path "./.netlify/state.json"

if (-not $siteInitialized) {
    Write-Host "Inicializando site no Netlify..."
    netlify login
    netlify init
} else {
    Write-Host "Site já inicializado no Netlify."
}

# Pergunta se deseja fazer deploy para produção
$deployProd = Read-Host "Deseja fazer deploy para produção? (s/n)"

if ($deployProd -eq "s") {
    Write-Host "Fazendo deploy para produção..."
    netlify deploy --prod
} else {
    Write-Host "Fazendo deploy para preview..."
    netlify deploy
}

Write-Host "Deploy concluído!" -ForegroundColor Green