$content = [System.IO.File]::ReadAllText("src/pages/home.ts", [System.Text.Encoding]::UTF8)
$content = $content.Replace("role: 'Ін'єкційний косметолог'", 'role: "Ін\'екційний косметолог"')
$content = $content.Replace("Без зобов'язань купувати курси.", 'Без зобов\'язань купувати курси.')
[System.IO.File]::WriteAllText("src/pages/home.ts", $content, [System.Text.Encoding]::UTF8)
Write-Host "Done"