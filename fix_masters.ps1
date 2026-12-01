$content = [System.IO.File]::ReadAllText("src/pages/masters.ts", [System.Text.Encoding]::UTF8)
$old = "description: 'Спеціаліст з апаратних методик корекції фігури. Більше 5000 процедур за кар'єру. Експерт з комбінованих протоколів: ЛПГ + криоліполіз + RF. Веде тренінги для колег з безпечних методик контурування.'"
$new = 'description: "Спеціаліст з апаратних методик корекції фігури. Більше 5000 процедур за кар\'єру. Експерт з комбінованих протоколів: ЛПГ + криоліполіз + RF. Веде тренінги для колег з безпечних методик контурування."'
$content = $content.Replace($old, $new)
[System.IO.File]::WriteAllText("src/pages/masters.ts", $content, [System.Text.Encoding]::UTF8)
Write-Host "Done"