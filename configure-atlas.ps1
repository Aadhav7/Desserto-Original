$ErrorActionPreference = 'Stop'

Write-Host ''
Write-Host 'DESERTO - MongoDB Atlas configuration' -ForegroundColor Cyan
Write-Host 'Use a NEW password after resetting the Atlas database user password.' -ForegroundColor Yellow
Write-Host 'The password is entered as a secure prompt and is not displayed.' -ForegroundColor Gray
Write-Host ''

$username = 'visbike098_db_user'
$hostName = 'cluster0.8yablrw.mongodb.net'
$securePassword = Read-Host 'Enter the NEW MongoDB Atlas database-user password' -AsSecureString
$password = [System.Net.NetworkCredential]::new('', $securePassword).Password
if ([string]::IsNullOrWhiteSpace($password)) {
    throw 'Password cannot be empty.'
}

$encodedPassword = [Uri]::EscapeDataString($password)
$bytes = New-Object byte[] 48
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
$rng.GetBytes($bytes)
$rng.Dispose()
$jwtSecret = [BitConverter]::ToString($bytes).Replace('-', '').ToLowerInvariant()

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$backendDir = Join-Path $projectRoot 'backend'
$envPath = Join-Path $backendDir '.env'
if (!(Test-Path $backendDir)) { throw 'The backend folder was not found. Run this script from the extracted DESERTO project folder.' }

$content = @"
MONGODB_URI=mongodb+srv://${username}:${encodedPassword}@${hostName}/desserto?retryWrites=true&w=majority
MONGODB_DB=desserto
JWT_SECRET=${jwtSecret}
CLIENT_ORIGIN=http://localhost:5173
PORT=5000
"@
[System.IO.File]::WriteAllText($envPath, $content, [System.Text.UTF8Encoding]::new($false))

Write-Host ''
Write-Host 'backend/.env has been configured.' -ForegroundColor Green
Write-Host 'MongoDB username: visbike098_db_user'
Write-Host 'Cluster: cluster0.8yablrw.mongodb.net'
Write-Host 'Database: desserto'
Write-Host ''
Write-Host 'REQUIRED ATLAS NETWORK STEP:' -ForegroundColor Yellow
Write-Host '1. Open https://cloud.mongodb.com/'
Write-Host '2. Select your project > Security > Network Access.'
Write-Host '3. Add your current public IP address and wait until the entry is Active.'
Write-Host '4. Confirm the cluster is running and the database user has readWrite access to desserto.'
Write-Host ''
Write-Host 'Then open two terminals:' -ForegroundColor Cyan
Write-Host 'Terminal 1: cd backend; npm install; npm run dev'
Write-Host 'Terminal 2: npm install; npm run dev'
Write-Host 'Health check: http://localhost:5000/api/health'
Write-Host ''
