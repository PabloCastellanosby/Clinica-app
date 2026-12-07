$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent $PSScriptRoot
$mavenSettings = Join-Path $repoRoot '.maven-temp-settings.xml'
$maven = (Get-Command mvn.cmd -ErrorAction SilentlyContinue).Source
if (-not $maven) {
    $candidate = 'C:\Program Files\apache-maven-3.10.0-bin\apache-maven-3.10.0\bin\mvn.cmd'
    if (Test-Path -LiteralPath $candidate) { $maven = $candidate }
}
if (-not $maven) { throw 'No se encontró Maven. Instala Maven o agrégalo al PATH.' }
if (-not (Test-Path -LiteralPath $mavenSettings)) { throw "No se encontró $mavenSettings" }

$javaHome = Join-Path $env:ProgramFiles 'Java\jdk-25.0.4.1'
if (Test-Path -LiteralPath (Join-Path $javaHome 'bin\java.exe')) {
    $env:JAVA_HOME = $javaHome
    $env:PATH = "$javaHome\bin;$env:PATH"
}

$securePassword = Read-Host 'Contraseña de MariaDB' -AsSecureString
$passwordPointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($securePassword)
try {
    $env:CLINICA_DB_KIND = 'mariadb'
    $env:CLINICA_DB_URL = 'jdbc:mariadb://54.221.17.1:3306/1152571-1152565-1152547'
    $env:CLINICA_DB_USERNAME = 'test'
    $env:CLINICA_DB_PASSWORD = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($passwordPointer)
    $env:QUARKUS_HTTP_PORT = '8081'
    $env:QUARKUS_MAILER_MOCK = 'true'

    Push-Location $repoRoot
    try {
        & $maven -s $mavenSettings -pl clinica-api -am quarkus:dev
        if ($LASTEXITCODE -ne 0) { throw "Quarkus terminó con código $LASTEXITCODE" }
    }
    finally { Pop-Location }
}
finally {
    Remove-Item Env:\CLINICA_DB_PASSWORD -ErrorAction SilentlyContinue
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($passwordPointer)
}
