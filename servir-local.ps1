param(
    [int]$StartPort = 8080,
    [int]$MaxPort = 8090
)

$ErrorActionPreference = 'Stop'
$rootDir = [System.IO.Path]::GetFullPath($PSScriptRoot)

$mimeTypes = @{
    '.html' = 'text/html; charset=utf-8'
    '.htm'  = 'text/html; charset=utf-8'
    '.css'  = 'text/css; charset=utf-8'
    '.js'   = 'application/javascript; charset=utf-8'
    '.mjs'  = 'application/javascript; charset=utf-8'
    '.json' = 'application/json; charset=utf-8'
    '.svg'  = 'image/svg+xml'
    '.png'  = 'image/png'
    '.jpg'  = 'image/jpeg'
    '.jpeg' = 'image/jpeg'
    '.gif'  = 'image/gif'
    '.webp' = 'image/webp'
    '.ico'  = 'image/x-icon'
    '.txt'  = 'text/plain; charset=utf-8'
}

$listener = $null
$boundPort = $null

for ($port = $StartPort; $port -le $MaxPort; $port++) {
    $candidate = New-Object System.Net.HttpListener
    $candidate.Prefixes.Add("http://localhost:$port/")
    try {
        $candidate.Start()
        $listener = $candidate
        $boundPort = $port
        break
    } catch {
        $candidate.Close()
    }
}

if (-not $listener) {
    Write-Error "Nao foi possivel iniciar o servidor nas portas $StartPort..$MaxPort."
    exit 1
}

Write-Host "Portal de Jogos disponivel em: http://localhost:$boundPort/"
Write-Host "Pasta raiz: $rootDir"
Write-Host "Pressione Ctrl+C para encerrar."

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response

        try {
            $rawPath = [System.Uri]::UnescapeDataString($request.Url.AbsolutePath)
            $relPath = $rawPath.TrimStart('/').Replace('/', '\')
            if ([string]::IsNullOrWhiteSpace($relPath)) {
                $relPath = 'index.html'
            }

            $fullPath = [System.IO.Path]::GetFullPath((Join-Path $rootDir $relPath))
            if (-not $fullPath.StartsWith($rootDir, [System.StringComparison]::OrdinalIgnoreCase)) {
                $response.StatusCode = 403
                $bytes = [System.Text.Encoding]::UTF8.GetBytes('Acesso negado')
                $response.OutputStream.Write($bytes, 0, $bytes.Length)
                $response.Close()
                continue
            }

            if (Test-Path -LiteralPath $fullPath -PathType Container) {
                $fullPath = Join-Path $fullPath 'index.html'
            }

            if (-not (Test-Path -LiteralPath $fullPath -PathType Leaf)) {
                $response.StatusCode = 404
                $bytes = [System.Text.Encoding]::UTF8.GetBytes('Arquivo nao encontrado')
                $response.OutputStream.Write($bytes, 0, $bytes.Length)
                $response.Close()
                continue
            }

            $ext = [System.IO.Path]::GetExtension($fullPath).ToLowerInvariant()
            $response.ContentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { 'application/octet-stream' }
            $response.AddHeader('Cache-Control', 'no-cache')

            $fileBytes = [System.IO.File]::ReadAllBytes($fullPath)
            $response.ContentLength64 = $fileBytes.Length
            $response.OutputStream.Write($fileBytes, 0, $fileBytes.Length)
            $response.Close()
        } catch {
            try {
                $response.StatusCode = 500
                $response.Close()
            } catch {}
        }
    }
} finally {
    $listener.Stop()
    $listener.Close()
}
