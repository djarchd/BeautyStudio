$test = [System.IO.File]::ReadAllText("src/test-line5.ts")
$testBytes = [System.Text.Encoding]::UTF8.GetBytes($test)
$text = [System.Text.Encoding]::UTF8.GetString($testBytes)
$lines = $text.Split("`n")
for ($i=0; $i -lt $lines.Count; $i++) {
    if ($lines[$i].Contains("description")) {
        Write-Host ("Line {0}:" -f $i)
        Write-Host $lines[$i]
        $lineBytes = [System.Text.Encoding]::UTF8.GetBytes($lines[$i])
        Write-Host ($lineBytes -join " ")
    }
}