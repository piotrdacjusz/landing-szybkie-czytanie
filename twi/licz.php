<?php
// Licznik testu A/B: dopisuje „czas,zdarzenie,wersja,przekaz”. Bez IP i bez danych osobowych. e: w = wejście, k = klik do koszyka, z = zakup.
$e = $_GET['e'] ?? ''; $v = $_GET['lp'] ?? ''; $s = $_GET['s'] ?? '';
if (in_array($e, ['w', 'k', 'z'], true) && in_array($v, ['a', 'b', '-'], true) && is_string($s)) {
  $d = __DIR__ . '/_licznik'; // open_basedir nie wpuszcza PHP poza katalog strony; folder zamknięty przez .htaccess
  $f = "$d/licznik.csv"; if (!is_file($f) || filesize($f) < 20000000)
    file_put_contents($f, date('c') . ",$e,$v," . substr(preg_replace('/[^a-z0-9._-]/', '', strtolower($s)), 0, 40) . "\n", FILE_APPEND | LOCK_EX);
}
http_response_code(204); header('Cache-Control: no-store');
