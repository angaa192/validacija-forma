## Teorija

**Kas ir datu validācija?**  
Datu validācija ir lietotāja ievades pārbaude, lai pārliecinātos, ka dati ir korekti (piem., nav tukši lauki, pareizs formāts).

**Kāpēc tā ir svarīga programmatūras kvalitātei?**  
Validācija samazina kļūdas, uzlabo drošību, palīdz izvairīties no nekorektiem datiem un padara sistēmu uzticamāku.

**3 piemēri nepareizai ievadei**
1) Tukšs lauks (nekas nav ievadīts)  
2) E-pasts bez `@` (piem., `markusgmail.com`)  
3) Pārāk īsa parole (piem., 2 simboli)

## Apraksts (praktiskā daļa)

**Kādas kļūdas es pārbaudu?**
- Tukši lauki (e-pasts/parole)
- Nekorekts e-pasts (nav `@` vai `.`)
- Parole īsāka par 6 simboliem

**Kāpēc tieši šīs?**
Tās ir biežākās kļūdas, ko lietotāji pieļauj, un tās visvairāk ietekmē datu kvalitāti.

**Kā tas uzlabo UX un kvalitāti?**
Lietotājs uzreiz redz saprotamu kļūdas ziņojumu, neveic liekas darbības un sistēmā nonāk tikai korekti dati.