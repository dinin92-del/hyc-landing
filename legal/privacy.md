# Polityka prywatności

Hyc! · Wersja 1.20 · obowiązuje od **29 grudnia 2026 r.**

→ Regulamin · → Warunki bezpiecznego korzystania

## 0. Czego dotyczy ta polityka

Polityka obejmuje **aplikację mobilną Hyc!** i **stronę gethyc.com** (łącznie „Usługa”). Poza akapitem niżej i pkt 4.2 opisuje **Aplikację**.

**Strona gethyc.com nie używa ciasteczek** i nie ma formularzy. W pamięci karty przeglądarki zapisuje tylko znacznik, że animacja powitalna już się odtworzyła; znika on po zamknięciu karty. Liczymy na niej odsłony i kliknięcia bez profilowania osób (pkt 4.2). Hosting (GitHub Pages) rejestruje standardowe **logi żądań (adres IP, typ przeglądarki, czas)** dla utrzymania i zabezpieczenia strony.

## 1. Administrator danych

Administratorem danych osobowych jest **Józef Kołaczyk, ul. Piątkowska 43/49, 60-645 Poznań**, działający jako osoba fizyczna („Operator”). Kontakt w sprawach danych: **hyc.kontakt@gmail.com**.

## 2. Jakie dane przetwarzamy

### 2.1. Dane konta

- adres e-mail i nazwa wyświetlana (przy logowaniu Google/Apple ustawiamy ją z imienia lub nazwy u dostawcy, jeśli ją przekazuje; możesz ją zmienić w Profilu),
- identyfikator użytkownika z Firebase Authentication, a przy logowaniu Google/Apple także identyfikator dostawcy,
- zaakceptowana wersja Regulaminu (numer i data),
- zapisane i polubione punkty, polubione komentarze i obserwowane punkty (pkt 2.6),
- skrzynka powiadomień i, przy włączonych powiadomieniach, token instalacji do push (pkt 2.5),
- propozycje zmian punktów (pkt 2.7),
- liczniki chroniące przed nadużyciami.

Haseł Google/Apple nie przechowujemy. Hasło konta e-mail Firebase Authentication przechowuje wyłącznie w postaci skrótu.

### 2.2. Treści użytkownika (UGC)

- opisy, komentarze, nazwy i punkty (ze współrzędnymi) z datą i nazwą autora. Nazwa autora jest widoczna publicznie. Po zmianie w Profilu podmieniamy ją także przy wcześniejszych treściach, a przy części starszych może zostać poprzednia (usuniemy ją na prośbę),
- zdjęcia, także w komentarzach, z datą i nazwą autora. Przed wysłaniem Aplikacja usuwa z nich metadane EXIF, w tym współrzędne.

Przy tych treściach, przy propozycjach zmian i w znaczniku ostatniej aktywności przy punkcie zapisujemy losowy identyfikator Twojego konta. Poza propozycjami (czytasz je tylko Ty i moderator) dane te są publiczne, więc identyfikator można odczytać technicznie i powiązać treści z jednego konta.

Dane o punktach (położenie, nazwa, rodzaj, numer telefonu), także dodane lub poprawione przez Ciebie, wchodzą do publicznej bazy na licencji ODbL 1.0, bez nazwy autora i identyfikatora konta. Opisy, komentarze i zdjęcia do niej nie należą (Regulamin pkt 4 i 6). Treści możemy też wykorzystywać w formie zanonimizowanej i zbiorczej, a innym udostępniać wyłącznie zestawienia, z których nie da się zidentyfikować użytkownika.

### 2.3. Lokalizacja

Pozycji GPS Aplikacja używa **na urządzeniu**, przy nadanej zgodzie systemowej także przy starcie i po powrocie do niej. Z lokalizacji w tle nie korzysta. Żeby wyznaczyć trasę i wybrać najbliższy punkt po szlaku, wysyłamy Twoją pozycję i współrzędne celu (przy porównaniu kilku punktów także ich współrzędne) do naszego serwera tras (`silnik.hycmap.com`, Niemcy, przez sieć Cloudflare), a w starszych wersjach Aplikacji do **Seznam.cz a.s. (mapy.cz)**, tylko na czas obliczenia. **Nie przechowujemy Twojej pozycji ani historii tras na naszych serwerach.** Zapisujemy tylko współrzędne punktu, który świadomie dodasz.

Do statystyk (pkt 4) **nie trafiają Twoje współrzędne**. W parku narodowym lub jego 5-kilometrowym buforze trafia tam **nazwa parku**, wyliczona na urządzeniu.

Kafle mapy pobieramy z naszego serwera (`tiles.hycmap.com`, Cloudflare R2), po pierwszym ustaleniu pozycji także w tle wokół niej. Serwer dostaje adres IP i numery kafli, więc **z ruchu wynika przybliżony rejon, w którym korzystasz z mapy**. Nie łączymy go z kontem.

### 2.4. Dane techniczne i diagnostyczne

Statystyki i raporty o awariach zbierają Firebase Analytics, Firebase Crashlytics i **PostHog** (chmura w Unii Europejskiej). Przypisują je do **losowych identyfikatorów instalacji** zapisanych na urządzeniu, więc są to dane pseudonimowe. Obejmują model urządzenia, wersję systemu i Aplikacji, język oraz kraj, region i miasto ustalane z adresu IP, a raport o awarii także opis błędu. Na iOS PostHog może wysłać położenie na ekranie wielokrotnego dotknięcia tego samego miejsca i nazwę ekranu. Te dane nie zawierają imienia, e-maila ani współrzędnych i nie służą do reklam.

W wersji Aplikacji z ekranem zgody zbieramy je **wyłącznie za Twoją zgodą**, o którą pytamy na tym ekranie. Zgoda dotyczy danych, które te narzędzia zbierają w Aplikacji. Bez odpowiedzi i po odmowie nic nie zbierają. Zgodę dasz i wycofasz przełącznikiem **Statystyki i raporty o awariach** w Menu → Ustawienia (w starszych wersjach Aplikacji w Menu → O aplikacji); Crashlytics przestaje zbierać od następnego uruchomienia. W starszych wersjach bez ekranu zgody statystyki są włączone od pierwszego uruchomienia (prawnie uzasadniony interes), a wyłącza je przełącznik **Anonimowe statystyki** w Menu → O aplikacji.

**Firebase Remote Config i Installations** pobierają ustawienia Aplikacji i wysyłają przy tym identyfikator instalacji oraz podstawowe dane o urządzeniu. **App Check** potwierdza, że żądania do Firebase pochodzą z prawdziwej instalacji (token z Google Play Integrity albo Apple App Attest / DeviceCheck), bez Twojej tożsamości i lokalizacji. Te trzy działają bez zgody na statystyki.

Usługi sieciowe odbierają **adres IP** i metadane połączenia. Gdy system nie potwierdza połączenia z siecią, Aplikacja sprawdza je zapytaniem do `api.mapy.com` (Seznam.cz), bez współrzędnych i danych konta.

### 2.5. Powiadomienia

**Lista w Aplikacji.** Serwer tworzy wpisy o reakcjach na Twoje punkty, komentarze i obserwowane punkty oraz o decyzjach moderatora. Wpis widzisz tylko Ty. Zawiera rodzaj zdarzenia, punkt, czas, nazwy najwyżej dwóch osób i początek komentarza (do 140 znaków); wpis o decyzji nie zawiera nazw innych osób ani ocenianej treści (przy usuniętym punkcie ma jego publiczną nazwę). Dzwoneczek włącza się sam przy punkcie, który dodałeś, do którego dodałeś pierwszy opis albo w którym przyjęliśmy Twoją zmianę, i możesz go wyłączyć.

**Powiadomienia na telefonie.** Token instalacji pobieramy od Google (Firebase Cloud Messaging) i zapisujemy przy koncie tylko, gdy powiadomienia są dozwolone w telefonie i włączone w Aplikacji (na Androidzie 12 i starszym są domyślnie włączone, bez pytania systemu). Treść (nazwa punktu, nazwy do dwóch osób, początek komentarza do 100 znaków albo zdanie o decyzji) może być widoczna na ekranie blokady. Dostarcza ją Google, a na iPhone'y także Apple. Powiadomienia wyłączysz w Menu → Ustawienia (w starszych wersjach Aplikacji w Ustawieniach powiadomień) albo w telefonie.

### 2.6. Polubienia, obserwowanie i zapisywanie punktów

Zapisujemy je przy Twoim koncie z datą, a przy zapisanym punkcie także z jego nazwą, rodzajem i położeniem. Tę listę widzisz tylko Ty, publiczne są same liczby. Autor punktu i autor jego pierwszego opisu widzą przez 90 dni Twoją nazwę, gdy polubisz punkt albo zaczniesz go obserwować, a autor komentarza, gdy go polubisz. Zapisanie punktu zgłaszamy bez nazwy. Po cofnięciu wycofujemy wpis z cudzej skrzynki.

### 2.7. Propozycje zmian punktów i kolejność zdjęć

Propozycję zapisujemy z identyfikatorem i nazwą Twojego konta, treścią zmian, stanem punktu i datą. Sprawdza ją moderator (człowiek); do jego decyzji możesz ją wycofać. O wyniku piszemy na e-mail konta. Kolejność zdjęć ustawioną w karcie punktu zapisujemy publicznie, bez powiązania z kontem.

### 2.8. Właściciele i prowadzący obiekty na mapie

Ten punkt jest dla osób, które prowadzą obiekt pokazany na mapie, także jako jednoosobową działalność i bez konta w Aplikacji (informacja z art. 14 RODO). Administratorem jest Operator (pkt 1).

- **Jakie dane:** nazwa, rodzaj, położenie, numer telefonu i opis obiektu. Są danymi osobowymi, gdy dotyczą konkretnej osoby, np. prywatny numer albo nazwisko w nazwie.
- **Skąd:** ze źródeł publicznie dostępnych, m.in. stron obiektów, gmin, instytucji i organizacji, rejestrów publicznych, katalogów, portali i otwartych zbiorów (OpenStreetMap, Wikidata, Overture Maps, Foursquare i innych), od użytkowników Aplikacji i z naszych sprawdzeń. Na żądanie podamy, co wiemy o źródle.
- **Po co i na jakiej podstawie:** żeby użytkownik znalazł obiekt i mógł się z nim skontaktować; prawnie uzasadniony interes nasz i użytkowników (art. 6 ust. 1 lit. f RODO).
- **Kto widzi:** każdy, kto korzysta z Aplikacji; baza punktów, odbiorcy i przekazywanie poza EOG: pkt 2.2, 5 i 6.
- **Jak długo:** dopóki obiekt jest na mapie, chyba że wcześniej uwzględnimy Twój sprzeciw albo żądanie usunięcia.
- **Twoje prawa:** dostęp, poprawienie, usunięcie, ograniczenie i sprzeciw. Napisz na adres z pkt 11 i podaj nazwę obiektu; odpowiemy w ciągu miesiąca. Na kopie pobrane wcześniej nie mamy wpływu. Możesz złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych. Nie podejmujemy wobec Ciebie decyzji zautomatyzowanych.

## 3. Moderacja treści

Opisy, nazwy punktów i komentarze sprawdza nasz **automatyczny filtr słów i wzorców**; nie przekazujemy ich zewnętrznym modelom ani usługom moderacyjnym. Filtr może ukryć treść albo skierować ją do moderatora (człowieka), a przy seryjnym spamie zablokować konto. Reguły opisuje Regulamin pkt 5. Zdjęć nie analizujemy automatycznie. Od ukrycia treści i blokady możesz się odwołać na adres z pkt 11; rozpatrzy to człowiek, a powód podamy na Twoją prośbę.

Każdą decyzję filtra i moderatora zapisujemy w rejestrze moderacyjnym z kopią ocenianego opisu lub komentarza. Kopia zostaje także po usunięciu treści, a po usunięciu konta usuwamy z niej powiązanie z Tobą.

## 4. Cele i podstawy prawne (RODO)

- konto i funkcje społecznościowe, w tym lista powiadomień, polubienia, zapisane punkty i propozycje zmian: wykonanie umowy (art. 6 ust. 1 lit. b),
- powiadomienia na telefonie: zgoda w oknie systemowym (art. 6 ust. 1 lit. a), a na Androidzie 12 i starszym wykonanie umowy (art. 6 ust. 1 lit. b),
- trasa i najbliższy punkt: wykonanie usługi na Twoje żądanie (art. 6 ust. 1 lit. b),
- statystyki i raporty o awariach, żeby poprawiać stabilność i funkcje Aplikacji: zgoda (art. 6 ust. 1 lit. a), a w starszych wersjach bez ekranu zgody prawnie uzasadniony interes (art. 6 ust. 1 lit. f),
- zbiorcze statystyki o korzystaniu z Usługi, liczone po naszej stronie niezależnie od zgody na statystyki w Aplikacji: prawnie uzasadniony interes (art. 6 ust. 1 lit. f), czyli sprawdzanie, czy Usługa działa i jak rośnie jej użycie,
- moderacja, obsługa zgłoszeń, działanie i bezpieczeństwo Usługi, statystyki strony i udostępnianie bazy punktów na licencji ODbL: prawnie uzasadniony interes (art. 6 ust. 1 lit. f),
- dane o obiektach na mapie (pkt 2.8): prawnie uzasadniony interes (art. 6 ust. 1 lit. f),
- obowiązki prawne: art. 6 ust. 1 lit. c.

Wobec przetwarzania na podstawie prawnie uzasadnionego interesu możesz wnieść sprzeciw, pisząc na adres z pkt 11.

**Nie sprzedajemy danych, nie przekazujemy ich sieciom reklamowym, nie wyświetlamy reklam, nie używamy identyfikatorów reklamowych i nie budujemy profili.** Poza filtrem treści i blokadą za seryjny spam (pkt 3) nie podejmujemy wobec Ciebie decyzji wyłącznie zautomatyzowanych.

**Podanie danych jest dobrowolne.** Bez e-maila i nazwy nie założysz konta, a bez zgody na lokalizację Aplikacja nie wskaże najbliższego punktu. Bez zgody na powiadomienia i statystyki działa tak samo.

### 4.1. Zakres statystyk (Analytics)

Aplikacja wysyła zdarzenia (zasady w pkt 2.4) o:

- wyszukaniu punktu, dotarciu do niego i przebiegu nawigacji (tryb, kategoria, czas, odległości, powód zakończenia, przybliżenie mapy, samouczek),
- przycisku Hyc! i wyznaczaniu trasy (wynik, dystans, czas, przewyższenie, czasy etapów),
- karcie punktu i funkcjach społecznościowych (wejście, zapis, polubienie, dzwoneczek, komentarz, tapnięcie numeru telefonu bez samego numeru, logowanie, propozycja zmiany bez treści),
- powiadomieniach (zgoda, przełącznik, tapnięcia),
- dodawaniu punktów, opisów i zdjęć (bez treści),
- lokalizacji (zgoda, dokładność w metrach, bez współrzędnych) i wejściu do parku narodowego,
- mapie (wybrane filtry, czas oglądania, błąd wczytania punktów),
- otwarciu Aplikacji i czasie w niej, podpowiedzi o aktualizacji i przycisku wsparcia.

Zdarzenia niosą m.in. identyfikator i źródło punktu oraz nazwę parku narodowego lub jego bufora, ale **nie Twój identyfikator konta, e-mail, nazwę ani współrzędne**. Firebase Analytics zbiera też zdarzenia automatyczne (np. pierwsze otwarcie, sesje, ekrany).

### 4.2. Statystyki strony gethyc.com (GoatCounter)

Na gethyc.com liczymy odsłony podstron oraz kliknięcia w przyciski pobrania Aplikacji i linki do grupy na Facebooku (GoatCounter, operator z Irlandii; dane na serwerach Hetzner w Finlandii i Niemczech, Hetzner działa jako podmiot przetwarzający). Bez ciasteczek, pamięci przeglądarki i odczytu właściwości urządzenia. Zapisujemy tylko adres podstrony i nazwę przycisku; adresu IP nie zapisujemy i nie łączymy odsłon w wizyty, widzimy wyłącznie zbiorcze liczby. Podstawa: art. 6 ust. 1 lit. f RODO (statystyka własnej strony). Sprzeciw zgłosisz mailem z pkt 11.

## 5. Odbiorcy danych

- **Google Firebase** (Authentication, Cloud Firestore, Cloud Functions, Cloud Messaging, Analytics, Crashlytics, Remote Config, Installations, App Check): konto, baza, funkcje, powiadomienia i statystyki,
- **PostHog** (PostHog, Inc., chmura w Unii Europejskiej): statystyki,
- **Seznam.cz a.s. (mapy.cz):** sprawdzanie łączności, a w starszych wersjach Aplikacji obliczanie tras; przetwarza dane na warunkach swoich usług,
- **netcup GmbH:** serwer tras w Niemczech,
- **Cloudflare, Inc.:** kafle i zdjęcia (`tiles.hycmap.com`, `photos.hycmap.com`) oraz ruch do serwera tras,
- **GitHub, Inc. (GitHub Pages):** strona gethyc.com,
- **GoatCounter:** statystyki strony (pkt 4.2),
- **Resend (Resend, Inc.):** wiadomości e-mail (adres i treść),
- **Google** (Play Integrity) i **Apple** (App Attest / DeviceCheck): weryfikacja instalacji,
- **Apple** (Apple Push Notification service): powiadomienia na iPhone'y,
- **Google** i **Apple:** logowanie, według ich polityk prywatności.

Firebase, PostHog, Cloudflare, Resend i netcup przetwarzają dane jako podmioty przetwarzające na podstawie umów powierzenia. Transmisja jest szyfrowana (TLS).

## 6. Przekazywanie poza EOG

Niektóre dane mogą trafiać do Stanów Zjednoczonych (Google Firebase oraz infrastruktura PostHog, Inc., Cloudflare, Inc., Resend, Inc. i GitHub, Inc.). Podstawą jest decyzja wykonawcza Komisji UE 2023/1795 (Data Privacy Framework, dla podmiotów certyfikowanych) oraz standardowe klauzule umowne (SCC). Kopię zabezpieczeń uzyskasz pod adresem z pkt 11.

## 7. Twoje prawa

Masz prawo dostępu do danych, sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia, sprzeciwu i wycofania zgody (bez wpływu na wcześniejsze przetwarzanie) oraz skargi do Prezesa Urzędu Ochrony Danych Osobowych (PUODO). Na żądanie odpowiadamy w ciągu miesiąca.

Konto usuniesz w Aplikacji (Profil, Usuń konto); dane kasujemy w ciągu 30 dni. Zgodę na statystyki wycofasz przełącznikiem z pkt 2.4 albo mailem. Statystyk nie łączymy z kontem. Żebyśmy znaleźli dane Twojej instalacji w Firebase Analytics, podaj identyfikator z Menu → O aplikacji, a wyłączymy dla niej zbieranie. Danych w PostHog nie da się dziś odnaleźć po tym identyfikatorze.

## 8. Okres przechowywania

- dane konta: do usunięcia konta (kasowanie w ciągu 30 dni, kopie zapasowe do 7 dni dłużej),
- treści: do ich usunięcia przez Ciebie lub moderację; opisy mogą zostać przy punkcie w formie zanonimizowanej (Regulamin pkt 4),
- zdjęcia: zostają przy punkcie także po usunięciu konta, bez powiązania z Tobą; usuwasz je sam albo moderator na zgłoszenie. Zdjęcia z komentarzy znikają razem z komentarzem, a ich pliki usuwamy przy okresowym porządkowaniu,
- rejestr moderacyjny: przez okres świadczenia usługi,
- skrzynka powiadomień: 90 dni od ostatniego zdarzenia we wpisie, krócej, gdy zniknie treść, której dotyczy,
- token powiadomień: do wyłączenia powiadomień, usunięcia konta albo zgłoszenia przez Google, że jest nieaktywny,
- polubienia, zapisane i obserwowane punkty i wyciszenia: do ich cofnięcia, usunięcia punktu albo konta,
- propozycje zmian punktów: do usunięcia konta albo punktu,
- znaczniki dostarczonych powiadomień (bez identyfikatora konta) i licznik limitu propozycji (pod skrótem identyfikatora konta): bez terminu,
- Firebase Analytics: nie dłużej niż 14 miesięcy; PostHog: do 12 miesięcy; Crashlytics: 90 dni,
- statystyki strony (GoatCounter): wyłącznie zbiorcze liczby, bez danych o pojedynczych wizytach; w GoatCounter wszystkie dane statystyczne są usuwane po 365 dniach od odsłony.

## 9. Dzieci

Konto mogą założyć wyłącznie osoby, które ukończyły 16 lat. Aplikacja nie jest skierowana do dzieci. Mapa i nawigacja nie wymagają konta ani podawania danych osobowych.

## 10. Zmiany polityki

O istotnych zmianach poinformujemy w Aplikacji. Aktualna wersja jest zawsze pod tym adresem.

## 11. Kontakt

W sprawach prywatności: **hyc.kontakt@gmail.com**.
