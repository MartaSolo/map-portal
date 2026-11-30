# Map portal -- założenia projektu

## 1. Cel projektu

Stworzenie aplikacji webowej do przeglądania i eksploracji danych przestrzennych, integrującej dane pochodzące z różnych źródeł oraz udostępniane za pomocą różnych standardów i formatów.

Projekt portfolio ma prezentować umiejętności frontendowe, praktyczne wykorzystanie OpenLayers oraz znajomość GIS, standardów OGC i integracji usług przestrzennych.

## 2. Założenia

- Biblioteka mapowa: OpenLayers.
- Język: TypeScript.
- Framework frontendowy: Vue lub React -- decyzja pozostaje otwarta.
- Pierwszy moduł: Polska -- mapy podkładowe i predefiniowane warstwy tematyczne z różnych źródeł.
- Drugi moduł: Świat -- planowany w przyszłości; zakres zostanie określony po ukończeniu modułu Polska.
- Wykorzystanie publicznie dostępnych usług zewnętrznych. Na początku bez własnej bazy danych; ewentualny backend lub proxy zależnie od potrzeb integracji.
- Obsługa XYZ, WMS, WMTS, WFS i OGC API Features. Kafle wektorowe również przewidziane do rozważenia.
- Konfiguracja predefiniowanych warstw w typowanych plikach TypeScript, oddzielona od komponentów UI i dynamicznego stanu aplikacji. Szczegółowy model konfiguracji zostanie ustalony podczas implementacji.
- Uwzględnienie RWD, dostępności interfejsu, wydajności i obsługi błędów.

## 3. Moduł Polska -- funkcjonalności

### Etap 1 -- mapy podkładowe (aktualny zakres)

- Wyświetlanie interaktywnej mapy Polski: przesuwanie, przybliżanie i oddalanie.
- Początkowy widok obejmujący Polskę oraz możliwość powrotu do niego.
- Wybór jednej aktywnej mapy podkładowej z predefiniowanego katalogu; opcjonalnie brak podkładu.
- Przełączanie podkładów bez utraty aktualnego położenia i przybliżenia mapy, o ile pozwalają na to ich konfiguracje.
- Wyświetlanie informacji o źródle danych (attribution).
- Obsługa błędów ładowania usług.

### Etap 2 -- warstwy tematyczne (planowane)

- Katalog predefiniowanych warstw pogrupowanych tematycznie, np. administracja, ewidencja, środowisko, geologia i hydrologia.
- Integracja danych różnych instytucji, w tym GUGiK; konkretne zbiory zostaną wybrane później.
- Włączanie i wyłączanie wielu warstw jednocześnie, zmiana przezroczystości i kolejności.
- Legenda i informacje o źródle danych.
- Identyfikacja obiektów: WMS GetFeatureInfo oraz zaznaczanie obiektów wektorowych.
- Pobieranie i prezentacja danych WFS oraz OGC API Features, z uwzględnieniem zasięgu mapy i ograniczeń usług.
- Tabela atrybutów i filtrowanie danych wektorowych.

Katalog usług OGC API Features GUGiK (źródło przewidziane do wykorzystania): https://www.geoportal.gov.pl/pl/usluga/uslugi-ogc-api-features/

### Etap 3 -- dodatkowe narzędzia (planowane)

- Skala mapy i współrzędne kursora.
- Obsługa współrzędnych EPSG:4326, EPSG:3857 i EPSG:2180; możliwość zmiany projekcji widoku do rozważenia.
- Pomiary odległości i powierzchni.
- Zapisywanie stanu mapy w URL (położenie, zoom, aktywne warstwy).
- Opcjonalnie import i eksport GeoJSON.
- Testy, CI/CD i publikacja aplikacji.

## 4. Wybrane źródła map podkładowych -- Polska

---

Podkład Źródło / dostawca Standard lub format Adres / dokumentacja

---

OpenStreetMap OpenStreetMap / OpenMapTiles Kafle rastrowe XYZ lub kafle wektorowe -- do wyboru [Integracja OpenMapTiles z OpenLayers](https://openmaptiles.org/docs/website/openlayers/)

Ortofotomapa standardowa GUGiK WMTS [Endpoint](https://mapy.geoportal.gov.pl/wss/service/PZGIK/ORTO/WMTS/StandardResolution)

Hipsometria i cieniowanie GUGiK WMTS [Endpoint](https://mapy.geoportal.gov.pl/wss/service/PZGIK/NMT/GRID1/WMTS/HypsometryAndShadedRelief)

Mapa topograficzna GUGiK WMS -- konkretne usługi do wyboru (BDOT10k i inne) [Katalog WMS i WMTS](https://www.geoportal.gov.pl/pl/usluga/uslugi-przegladania-wms-i-wmts/)

Positron (Light) CARTO Styl wektorowy lub kafle rastrowe -- do wyboru [CARTO Basemaps](https://carto.com/basemaps/)

Dark Matter (Dark) CARTO Styl wektorowy lub kafle rastrowe -- do wyboru [CARTO Basemaps](https://carto.com/basemaps/)
-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

OpenMapTiles jest rozwiązaniem do udostępniania kafli wektorowych, a nie tym samym co publiczny serwer rastrowych kafli OpenStreetMap. Konkretny dostawca kafli i endpoint zostaną wybrane później.

## 5. Weryfikacja usług przed integracją

Dla każdego podkładu należy sprawdzić:

- endpoint, identyfikator warstwy, styl i format;
- obsługiwane CRS, a dla WMTS także TileMatrixSet;
- zakres skal / poziomów zoom i zasięg przestrzenny;
- GetCapabilities dla WMS i WMTS;
- CORS, dostępność, wydajność i ewentualne wymagania dotyczące klucza API;
- licencję, warunki korzystania z serwera i wymagane attribution.

Podane źródła są wybranymi kandydatami; ich działanie i warunki wykorzystania nie zostały jeszcze zweryfikowane. Nie należy zakładać, że wszystkie obsługują EPSG:3857 lub są dostępne bez ograniczeń.

## 6. Kolejność prac

1.  Wybrać framework i przygotować podstawową aplikację z OpenLayers.
2.  Zweryfikować i kolejno integrować mapy podkładowe dla Polski.
3.  Zbudować mechanizm konfiguracji i przełączania podkładów.
4.  Po ukończeniu podkładów zaplanować konkretne warstwy tematyczne i ich integrację.
5.  Rozbudować narzędzia mapowe, testy i deployment.
6.  Dopiero po ukończeniu modułu Polska zaplanować moduł Świat.

Na obecnym etapie implementacja powinna koncentrować się na mapach podkładowych. Pozostałe funkcjonalności stanowią kierunek rozwoju, a nie wymagania do wykonania od razu. Nie należy podejmować otwartych decyzji technologicznych ani rozszerzać zakresu bez uzgodnienia.
