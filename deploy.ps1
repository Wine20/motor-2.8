# Script de deploy para Vercel

# Verifica se o Vercel CLI está instalado
$vercelInstalled = Get-Command vercel -ErrorAction SilentlyContinue
if (-not $vercelInstalled) {
    Write-Host "Instalando Vercel CLI..."
    npm install -g vercel
}

# Executa o build
Write-Host "Executando build..."
npm run build

# Verifica se o build foi bem-sucedido
if (-not (Test-Path -Path "./dist")) {
    Write-Host "Erro no build. Verifique os logs acima." -ForegroundColor Red
    exit 1
}

# Pergunta se deseja fazer deploy para produção
$deployProd = Read-Host "Deseja fazer deploy para produção? (s/n)"

if ($deployProd -eq "s") {
    Write-Host "Fazendo deploy para produção..."
    vercel --prod
} else {
    Write-Host "Fazendo deploy para preview..."
    vercel
}

Write-Host "Deploy concluído!" -ForegroundColor Green