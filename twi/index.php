<?php
// TWI 2027: test A/B na jednym adresie. Losuje wersję po równo, pamięta ją 90 dni; ?lp=a|b = podgląd (nie liczy się i nie zapisuje).
header('Cache-Control: private, no-store, max-age=0'); header('X-LiteSpeed-Cache-Control: no-cache'); header('Vary: Cookie'); header('Content-Type: text/html; charset=utf-8');
$wersje = ['a', 'b'];
$g = $_GET['lp'] ?? ''; $podglad = is_string($g) && in_array($g, $wersje, true);
if ($podglad) { $v = $g; }
else {
  $c = $_COOKIE['twi_lp'] ?? ''; $v = in_array($c, $wersje, true) ? $c : $wersje[random_int(0, count($wersje) - 1)];
  setcookie('twi_lp', $v, ['expires' => time() + 90 * 86400, 'path' => '/', 'secure' => true, 'samesite' => 'Lax']);
}
echo str_replace('<html lang="pl">', '<html lang="pl" data-lp="' . $v . '"' . ($podglad ? ' data-podglad="1"' : '') . '>', file_get_contents(__DIR__ . "/wersja-$v.html"));
