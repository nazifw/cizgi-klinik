# Kullanim: calistir.ps1 -Kod "bilesenleriUret()" ; motor + verilen dosyalar + kod tek seferde Photoshop'ta calisir
param([string[]]$Dosya = @('olculer.jsx', 'motor.jsx', 'bilesenler.jsx', 'web.jsx', 'icsayfa.jsx', 'online.jsx', 'mobil.jsx', 'rehber.jsx', 'sunum.jsx', 'denetim.jsx', 'uretim.jsx'), [string]$Kod = '')
$kok = $PSScriptRoot -replace '\\', '/'
New-Item -ItemType Directory -Force "$PSScriptRoot\bilesen" | Out-Null
$js = "var KOK='$kok';`n"
foreach ($d in $Dosya) { $js += [IO.File]::ReadAllText("$PSScriptRoot\$d", [Text.Encoding]::UTF8) + "`n" }
$js += "(function(){var t0=new Date();try{$Kod;return 'TAMAM '+((new Date()-t0)/1000)+' sn'}catch(e){temizle();return 'HATA satir '+e.line+': '+e}})();"
$f = Join-Path $env:TEMP "cizgi-calistir.jsx"
[IO.File]::WriteAllText($f, $js, (New-Object Text.UTF8Encoding $true))
(New-Object -ComObject Photoshop.Application).DoJavaScriptFile($f)
