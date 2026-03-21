param(
  [string]$backendPath = "demo",
  [string]$frontendPath = "frontend"
)

Write-Host "🚀 Starting Backend..."

# Javaプロセス停止（事故防止）
taskkill /F /IM java.exe 2>$null

# Backend起動（ビルド込み）
Start-Process powershell -ArgumentList "cd $backendPath; .\mvnw clean install; .\mvnw spring-boot:run"

# 少し待つ
Start-Sleep -Seconds 5

Write-Host "🚀 Starting Frontend..."

# Frontend起動
Start-Process powershell -ArgumentList "cd $frontendPath; npm run dev"

Write-Host "✅ All services started!"