#!/bin/bash
# Od 1.01.2027 (wcześniejsze wpisy to testy i roboty Mety sprawdzające reklamy).
# Wynik testu A/B landingu TWI: wejścia, kliki do koszyka, zakupy na wersję. Użycie: bash twi/zrodla/wynik.sh
ssh lh 'cat ~/public_html/fiveplus/twoja-wlasna-inteligencja/_licznik/licznik.csv 2>/dev/null' | awk -F, '$1>="2027-01-01" {n[$3,$2]++; v[$3]=1} END {if (length(v)==0) print "brak wpisów"; for (x in v) printf "%s: wejścia %d, koszyk %d (%.1f%%), zakupy %d (%.2f%%)\n", (x=="-"?"bez wersji":toupper(x)), n[x,"w"], n[x,"k"], n[x,"w"]?100*n[x,"k"]/n[x,"w"]:0, n[x,"z"], n[x,"w"]?100*n[x,"z"]/n[x,"w"]:0}' | sort
