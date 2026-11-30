let quizQuestions = [
  // ==========================================
  // DZIAŁ 1: UŁAMEK JAKO ILORAZ (Pytania 1–8)
  // ==========================================
  {
    question: "1. Pięć pizz podzielono równo między 8 osób. Jaką część pizzy dostała każda osoba?",
    answers: [
      "8/5 pizzy",
      "5/8 pizzy",
      "1 i 3/5 pizzy",
      "3/8 pizzy"
    ],
    correct: 1,
    explanation: "Kreska ułamkowa zastępuje znak dzielenia: 5 pizz : 8 osób = 5/8 pizzy na osobę (dzielna trafia do licznika, a dzielnik do mianownika)."
  },
  {
    question: "2. Zamień ułamek niewłaściwy 23/4 na liczbę mieszaną (wyłącz całości):",
    answers: [
      "4 i 3/4",
      "5 i 3/4",
      "5 i 1/4",
      "6 i 1/4"
    ],
    correct: 1,
    explanation: "Dzielimy licznik przez mianownik: 23 : 4 = 5 (bo 5 · 4 = 20) i zostaje 3 reszty. Zatem 23/4 = 5 i 3/4."
  },
  {
    question: "3. Zamień liczbę mieszaną 6 i 2/7 na ułamek niewłaściwy:",
    answers: [
      "15/7",
      "42/7",
      "44/7",
      "20/7"
    ],
    correct: 2,
    explanation: "Mnożymy całości przez mianownik i dodajemy licznik: 6 · 7 + 2 = 42 + 2 = 44. Mianownik zostaje bez zmian, więc otrzymujemy 44/7."
  },
  {
    question: "4. Który z poniższych ułamków jest równy liczbie naturalnej 7?",
    answers: [
      "7/7",
      "49/7",
      "1/7",
      "56/7"
    ],
    correct: 1,
    explanation: "Kreska ułamkowa oznacza dzielenie: 49/7 = 49 : 7 = 7. (Uwaga na pułapki: 7/7 = 1, a 56/7 = 8)."
  },
  {
    question: "5. Ile minut trwa 3/4 godziny? (Wskazówka: 1 godzina = 60 minut)",
    answers: [
      "30 minut",
      "40 minut",
      "45 minut",
      "50 minut"
    ],
    correct: 2,
    explanation: "Najpierw obliczamy 1/4 godziny: 60 min : 4 = 15 minut. Skoro mamy 3 takie części, to 3 · 15 = 45 minut."
  },
  {
    question: "6. W klasie 5B jest 25 uczniów, z czego 14 to chłopcy. Jaką część całej klasy stanowią dziewczynki?",
    answers: [
      "14/25",
      "11/14",
      "11/25",
      "25/11"
    ],
    correct: 2,
    explanation: "Najpierw obliczamy liczbę dziewczynek: 25 − 14 = 11. Zatem dziewczynki stanowią 11 z 25 osób, czyli 11/25 całej klasy."
  },

    {
    question: "7. Który iloraz zapisano poprawnie jako liczbę mieszaną: 35 : 6 = ?",
    answers: [
      "5 i 5/6",
      "6 i 1/6",
      "5 i 1/6",
      "4 i 11/6"
    ],
    correct: 0,
    explanation: "35 : 6 = 5 całości (bo 5 · 6 = 30) i zostaje 5 reszty, czyli 5 i 5/6."
  },
  {
    question: "8. Ile to jest 3/5 kilograma wyrażone w gramach? (1 kg = 1000 g)",
    answers: [
      "300 g",
      "500 g",
      "600 g",
      "750 g"
    ],
    correct: 2,
    explanation: "1/5 kilograma to 1000 g : 5 = 200 g. Zatem 3/5 kilograma to 3 · 200 g = 600 g."
  },

  // ==========================================
  // DZIAŁ 2: PORÓWNYWANIE UŁAMKÓW (Pytania 9–16)
  // ==========================================
  {
    question: "9. Który z ułamków jest WIĘKSZY: 5/11 czy 5/9?",
    answers: [
      "5/11, ponieważ 11 jest większe od 9",
      "5/9, ponieważ przy tych samych licznikach większy jest ten ułamek, który ma mniejszy mianownik",
      "Oba ułamki są równe",
      "Nie da się ich porównać"
    ],
    correct: 1,
    explanation: "Gdy dzielimy pizzę na 9 części, kawałki są większe niż przy podziale na 11 części. Przy tym samym liczniku większy jest ułamek o mniejszym mianowniku: 5/9 > 5/11."
  },
  {
    question: "10. Doprowadź ułamek 24/36 do postaci nieskracalnej (skróć go maksymalnie):",
    answers: [
      "12/18",
      "6/9",
      "2/3",
      "3/4"
    ],
    correct: 2,
    explanation: "Największy wspólny dzielnik liczb 24 i 36 to 12. Dzielimy licznik i mianownik przez 12: 24 : 12 = 2 oraz 36 : 12 = 3, więc ułamek nieskracalny to 2/3."
  },
  {
    question: "11. Który z poniższych ułamków jest równy ułamkowi 3/4?",
    answers: [
      "9/16",
      "15/20",
      "6/12",
      "12/15"
    ],
    correct: 1,
    explanation: "Rozszerzamy ułamek 3/4 przez 5 (mnożymy licznik i mianownik przez 5): (3 · 5) / (4 · 5) = 15/20."
  },
  {
    question: "12. Który ułamek jest MNIEJSZY od połowy (czyli mniejszy niż 1/2)?",
    answers: [
      "5/8",
      "7/14",
      "4/9",
      "6/11"
    ],
    correct: 2,
    explanation: "Połowa z 9 to 4,5 (czyli 4 i 1/2). Skoro w liczniku mamy 4, to 4/9 jest mniejsze od połowy. (Uwaga: 7/14 = 1/2, a 5/8 i 6/11 są większe od połowy)."
  },
  {
    question: "13. Porównaj ułamki 2/3 oraz 5/8. Który zapis jest prawdziwy?",
    answers: [
      "2/3 < 5/8",
      "2/3 = 5/8",
      "2/3 > 5/8",
      "Nie można ich sprowadzić do wspólnego mianownika"
    ],
    correct: 2,
    explanation: "Sprowadzamy do wspólnego mianownika 24: 2/3 = 16/24, natomiast 5/8 = 15/24. Ponieważ 16/24 > 15/24, więc 2/3 > 5/8."
  },
  {
    question: "14. Uporządkuj liczby od NAJMNIEJSZEJ do NAJWIĘKSZEJ: 3/4, 7/12, 5/6.",
    answers: [
      "3/4, 7/12, 5/6",
      "7/12, 3/4, 5/6",
      "5/6, 3/4, 7/12",
      "7/12, 5/6, 3/4"
    ],
    correct: 1,
    explanation: "Sprowadzamy wszystkie ułamki do wspólnego mianownika 12: 3/4 = 9/12, 7/12 = 7/12, a 5/6 = 10/12. Kolejność rosnąca to: 7/12, 9/12 (czyli 3/4), 10/12 (czyli 5/6)."
  },
  {
    question: "15. Która z poniższych liczb jest NAJWIĘKSZA?",
    answers: [
      "17/5",
      "3 i 1/5",
      "3 i 3/10",
      "32/10"
    ],
    correct: 0,
    explanation: "Zamieniamy wszystko na liczby mieszane o mianowniku 10: 17/5 = 3 i 2/5 = 3 i 4/10; 3 i 1/5 = 3 i 2/10; 32/10 = 3 i 2/10. Największa jest liczba 3 i 4/10, czyli 17/5."
  },
  {
    question: "16. Jaką liczbę należy wpisać w miejsce znaku zapytania, aby równość była prawdziwa: 4/7 = ?/35",
    answers: [
      "14",
      "20",
      "28",
      "16"
    ],
    correct: 1,
    explanation: "Mianownik wzrósł z 7 do 35, czyli został pomnożony przez 5 (bo 35 : 7 = 5). Mnożymy więc licznik przez 5: 4 · 5 = 20."
  },

  // ==========================================
  // DZIAŁ 3: DODAWANIE I ODEJMOWANIE — TE SAME MIANOWNIKI (Pytania 17–24)
  // ==========================================
  {
    question: "17. Oblicz i wyłącz całości: 5/9 + 7/9 = ?",
    answers: [
      "12/18",
      "1 i 3/9",
      "1 i 1/3",
      "2/3"
    ],
    correct: 2,
    explanation: "Dodajemy liczniki: 5/9 + 7/9 = 12/9. Wyłączamy całości: 12/9 = 1 i 3/9, a po skróceniu ułamka 3/9 przez 3 otrzymujemy najprostszą postać: 1 i 1/3!"
  },
  {
    question: "18. Oblicz: 2 i 4/7 + 3 i 5/7 = ?",
    answers: [
      "5 i 9/14",
      "5 i 9/7",
      "6 i 2/7",
      "6 i 1/7"
    ],
    correct: 2,
    explanation: "Dodajemy osobno całości i ułamki: (2 + 3) + (4/7 + 5/7) = 5 + 9/7. Z ułamka 9/7 wyłączamy jedną całość (9/7 = 1 i 2/7), więc 5 + 1 i 2/7 = 6 i 2/7."
  },
  {
    question: "19. Oblicz: 4 − 3/8 = ? (Uwaga na pożyczanie całości!)",
    answers: [
      "4 i 3/8",
      "3 i 5/8",
      "3 i 3/8",
      "1/8"
    ],
    correct: 1,
    explanation: "Pożyczamy jedną całość z 4 i zamieniamy ją na ułamek 8/8: 4 = 3 i 8/8. Teraz odejmujemy: 3 i 8/8 − 3/8 = 3 i 5/8."
  },
  {
    question: "20. Oblicz: 5 i 2/9 − 1 i 7/9 = ?",
    answers: [
      "4 i 5/9",
      "3 i 4/9",
      "3 i 5/9",
      "4 i 4/9"
    ],
    correct: 1,
    explanation: "Od 2/9 nie odejmiemy 7/9, więc pożyczamy 1 całość z 5: 5 i 2/9 = 4 i (9/9 + 2/9) = 4 i 11/9. Teraz odejmujemy: (4 − 1) + (11/9 − 7/9) = 3 i 4/9."
  },
  {
    question: "21. Oblicz i doprowadź do postaci nieskracalnej: 7 i 11/12 − 2 i 5/12 = ?",
    answers: [
      "5 i 6/12",
      "5 i 1/2",
      "5 i 6/24",
      "9 i 16/12"
    ],
    correct: 1,
    explanation: "Odejmujemy całości i liczniki: (7 − 2) + (11/12 − 5/12) = 5 i 6/12. Ułamek 6/12 skracamy przez 6, więc wynik końcowy to 5 i 1/2!"
  },
  {
    question: "22. Jaką liczbę trzeba dodać do 2 i 5/11, aby otrzymać 5?",
    answers: [
      "3 i 5/11",
      "2 i 6/11",
      "3 i 6/11",
      "2 i 5/11"
    ],
    correct: 1,
    explanation: "Szukamy różnicy: 5 − 2 i 5/11. Zamieniamy 5 na 4 i 11/11, a następnie odejmujemy: (4 − 2) + (11/11 − 5/11) = 2 i 6/11."
  },
  {
    question: "23. Kasia przeczytała pierwszego dnia 3/10 książki, a drugiego dnia o 2/10 książki WIĘCEJ niż pierwszego. Jaką część książki przeczytała w sumie przez oba dni?",
    answers: [
      "5/10",
      "4/5",
      "8/20",
      "3/5"
    ],
    correct: 1,
    explanation: "Drugiego dnia Kasia przeczytała: 3/10 + 2/10 = 5/10 książki. Razem przez dwa dni: 3/10 + 5/10 = 8/10, a po skróceniu przez 2 otrzymujemy 4/5 książki!"
  },
  {
    question: "24. Oblicz sprytnie: 1 i 3/8 + 2 i 7/8 + 5/8 = ?",
    answers: [
      "3 i 15/8",
      "4 i 7/8",
      "5 i 1/8",
      "4 i 5/8"
    ],
    correct: 1,
    explanation: "Dodajemy najpierw 1 i 3/8 + 5/8 = 1 i 8/8 = 2 całości! Następnie do 2 całości dodajemy 2 i 7/8, otrzymując od razu 4 i 7/8."
  },
  // ==========================================
  // DZIAŁ 4: DODAWANIE I ODEJMOWANIE — RÓŻNE MIANOWNIKI (Pytania 25–32)
  // ==========================================
  {
    question: "25. Oblicz: 1/2 + 1/4 = ?",
    answers: [
      "2/6",
      "1/6",
      "3/4",
      "2/4"
    ],
    correct: 2,
    explanation: "Nigdy nie dodajemy mianowników! Sprowadzamy 1/2 do wspólnego mianownika 4: 1/2 = 2/4. Teraz dodajemy: 2/4 + 1/4 = 3/4."
  },
  {
    question: "26. Oblicz i wyłącz całości: 2/3 + 3/5 = ?",
    answers: [
      "5/8",
      "1 i 4/15",
      "1 i 1/15",
      "19/30"
    ],
    correct: 1,
    explanation: "Wspólny mianownik dla 3 i 5 to 15. Rozszerzamy oba ułamki: 2/3 = 10/15 oraz 3/5 = 9/15. Dodajemy: 10/15 + 9/15 = 19/15 = 1 i 4/15."
  },
  {
    question: "27. Oblicz: 5/6 − 1/4 = ?",
    answers: [
      "4/2",
      "7/12",
      "2/3",
      "1/2"
    ],
    correct: 1,
    explanation: "Najmniejszy wspólny mianownik dla 6 i 4 to 12. Zamieniamy: 5/6 = 10/12 oraz 1/4 = 3/12. Odejmujemy: 10/12 − 3/12 = 7/12."
  },
  {
    question: "28. Oblicz i pamiętaj o skróceniu wyniku: 3/10 + 7/15 = ?",
    answers: [
      "10/25",
      "23/30",
      "4/5",
      "11/15"
    ],
    correct: 1,
    explanation: "Najmniejszy wspólny mianownik dla 10 i 15 to 30. Rozszerzamy: 3/10 = 9/30 oraz 7/15 = 14/30. Dodajemy: 9/30 + 14/30 = 23/30 (ułamek jest już nieskracalny)."
  },
  {
    question: "29. Oblicz: 2 i 3/4 + 1 i 5/6 = ?",
    answers: [
      "3 i 8/10",
      "4 i 7/12",
      "3 i 19/12",
      "4 i 1/6"
    ],
    correct: 1,
    explanation: "Wspólny mianownik dla 4 i 6 to 12. Zamieniamy: 2 i 3/4 = 2 i 9/12 oraz 1 i 5/6 = 1 i 10/12. Dodajemy: (2 + 1) + (9/12 + 10/12) = 3 i 19/12 = 4 i 7/12."
  },
  {
    question: "30. Oblicz (pożyczanie całości przy różnych mianownikach!): 4 i 1/6 − 1 i 2/3 = ?",
    answers: [
      "3 i 1/2",
      "2 i 1/2",
      "2 i 5/6",
      "3 i 1/3"
    ],
    correct: 1,
    explanation: "Najpierw sprowadzamy do mianownika 6: 4 i 1/6 − 1 i 4/6. Ponieważ od 1/6 nie odejmiemy 4/6, pożyczamy 1 całość z 4: 3 i 7/6 − 1 i 4/6 = 2 i 3/6 = 2 i 1/2!"
  },
  {
    question: "31. Bartek na treningu rowerowym pokonał przed południem 1/3 zaplanowanej trasy, a po południu jeszcze 2/5 tej trasy. Jaka część trasy została mu jeszcze do przejechania?",
    answers: [
      "11/15",
      "4/15",
      "3/8",
      "2/15"
    ],
    correct: 1,
    explanation: "Najpierw obliczamy, ile Bartek już przejechał: 1/3 + 2/5 = 5/15 + 6/15 = 11/15 trasy. Cała trasa to 1 = 15/15, więc zostało: 15/15 − 11/15 = 4/15 trasy!"
  },
  {
    question: "32. Oblicz i doprowadź do najprostszej postaci: 3 − (1 i 1/4 + 5/6) = ?",
    answers: [
      "1 i 1/12",
      "11/12",
      "1 i 11/12",
      "5/6"
    ],
    correct: 1,
    explanation: "Najpierw liczymy w nawiasie (wspólny mianownik 12): 1 i 3/12 + 10/12 = 1 i 13/12 = 2 i 1/12. Teraz odejmujemy od 3: 3 − 2 i 1/12 = 2 i 12/12 − 2 i 1/12 = 11/12!"
  }
];
