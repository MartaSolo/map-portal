# Map portal -- założenia projektu

## 1. Cel projektu

Stworzenie aplikacji webowej do przeglądania i eksploracji danych przestrzennych, integrującej dane pochodzące z różnych źródeł oraz udostępniane za pomocą różnych standardów i formatów.

Projekt portfolio ma prezentować umiejętności frontendowe, praktyczne wykorzystanie OpenLayers oraz znajomość GIS, standardów OGC i integracji usług przestrzennych.

Szczegóły technicznej organizacji aplikacji opisuje [dokumentacja architektury](./architecture.md).

## 2. Założenia

- Pierwszy silnik mapowy: OpenLayers. Architektura umożliwia dodanie niezależnych sekcji wykorzystujących inne silniki, np. MapLibre GL JS.
- Język: TypeScript.
- Framework frontendowy: React 19 i React Router w Framework Mode, działający jako SPA.
- Interfejs: Tailwind CSS i shadcn/ui.
- Pierwszy moduł: Polska -- mapy podkładowe i predefiniowane warstwy tematyczne z różnych źródeł.
- Drugi moduł: Świat -- planowany w przyszłości; zakres i silnik mapowy zostaną określone po ukończeniu modułu Polska.
- Wykorzystanie publicznie dostępnych usług zewnętrznych. Na początku bez własnej bazy danych; ewentualny backend lub proxy zależnie od potrzeb integracji.
- Obsługa XYZ, WMS, WMTS, WFS i OGC API Features. Kafle wektorowe również przewidziane do rozważenia.
- Konfiguracja predefiniowanych podkładów i warstw w typowanych plikach TypeScript, oddzielona od komponentów UI i dynamicznego stanu aplikacji. Konfiguracje i fabryki obiektów mapowych pozostają specyficzne dla danego silnika.
- Uwzględnienie RWD, dostępności interfejsu, wydajności i obsługi błędów.

## 3. Moduł Polska -- funkcjonalności

### Etap 1 -- mapy podkładowe (aktualny zakres)

- Wyświetlanie interaktywnej mapy Polski: przesuwanie, przybliżanie i oddalanie.
- Początkowy widok obejmujący Polskę oraz możliwość powrotu do niego.
- Wybór jednej aktywnej mapy podkładowej z predefiniowanego katalogu; opcjonalnie brak podkładu.
- Przełączanie podkładów bez utraty aktualnego położenia i przybliżenia mapy, o ile pozwalają na to ich konfiguracje.
- Wyświetlanie informacji o źródle danych (attribution).
- Obsługa błędów ładowania usług.

#### Aktualny stan etapu 1

Zaimplementowano:

- interaktywną mapę OpenLayers z początkowym widokiem obejmującym Polskę;
- podkład rastrowy OpenStreetMap oraz opcję braku podkładu;
- typowaną konfigurację podkładów i fabrykę warstw OpenLayers;
- przełączanie podkładów bez zmiany aktualnego widoku;
- attribution dostarczane przez źródło OpenStreetMap;
- współdzielony, zwijany i responsywny układ sidebara.

Do wykonania w ramach etapu 1 pozostają:

- kontrolka powrotu do początkowego widoku Polski;
- kolejne podkłady po weryfikacji ich usług i warunków użycia;
- obsługa oraz komunikaty błędów ładowania zewnętrznych usług.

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
- Testy automatyczne i publikacja aplikacji. CI dla lintowania, formatowania, kontroli typów i builda jest już skonfigurowane.

## 4. Wybrane źródła map podkładowych -- Polska

| Podkład                   | Źródło / dostawca | Standard lub format             | Status         | Adres / dokumentacja                                                                                 |
| ------------------------- | ----------------- | ------------------------------- | -------------- | ---------------------------------------------------------------------------------------------------- |
| OpenStreetMap             | OpenStreetMap     | Rastrowe kafle XYZ              | Wdrożony       | [Tile Usage Policy](https://operations.osmfoundation.org/policies/tiles/)                            |
| Ortofotomapa standardowa  | GUGiK             | WMTS                            | Do weryfikacji | [Endpoint](https://mapy.geoportal.gov.pl/wss/service/PZGIK/ORTO/WMTS/StandardResolution)             |
| Hipsometria i cieniowanie | GUGiK             | WMTS                            | Do weryfikacji | [Endpoint](https://mapy.geoportal.gov.pl/wss/service/PZGIK/NMT/GRID1/WMTS/HypsometryAndShadedRelief) |
| Mapa topograficzna        | GUGiK             | WMS; konkretna usługa do wyboru | Kandydat       | [Katalog WMS i WMTS](https://www.geoportal.gov.pl/pl/usluga/uslugi-przegladania-wms-i-wmts/)         |
| Positron (Light)          | CARTO             | Kafle rastrowe lub wektorowe    | Kandydat       | [CARTO Basemaps](https://carto.com/basemaps/)                                                        |
| Dark Matter (Dark)        | CARTO             | Kafle rastrowe lub wektorowe    | Kandydat       | [CARTO Basemaps](https://carto.com/basemaps/)                                                        |

Aktualna implementacja korzysta z publicznego serwera rastrowych kafli OpenStreetMap. OpenMapTiles jest odrębnym rozwiązaniem do hostowania kafli wektorowych i nie jest obecnie używane w projekcie.

## 5. Weryfikacja usług przed integracją

Dla każdego podkładu należy sprawdzić:

- endpoint, identyfikator warstwy, styl i format;
- obsługiwane CRS, a dla WMTS także TileMatrixSet;
- zakres skal / poziomów zoom i zasięg przestrzenny;
- GetCapabilities dla WMS i WMTS;
- CORS, dostępność, wydajność i ewentualne wymagania dotyczące klucza API;
- licencję, warunki korzystania z serwera i wymagane attribution.

Podane źródła są wybranymi kandydatami; ich działanie i warunki wykorzystania nie zostały jeszcze zweryfikowane. Nie należy zakładać, że wszystkie obsługują EPSG:3857 lub są dostępne bez ograniczeń.

## 6. Stan i kolejność prac

Zakończono:

1. Wybór Reacta i przygotowanie aplikacji SPA z pierwszą mapą OpenLayers.
2. Przygotowanie architektury obsługującej wiele niezależnych silników mapowych.
3. Zbudowanie typowanej konfiguracji oraz mechanizmu przełączania podkładów OpenLayers.
4. Skonfigurowanie ESLint, Prettier, Husky, lint-staged i CI.

Kolejne kroki:

1. Zweryfikować i kolejno integrować następne mapy podkładowe dla Polski.
2. Dokończyć wymagania etapu 1, w tym reset widoku i obsługę błędów usług.
3. Po ukończeniu podkładów zaplanować konkretne warstwy tematyczne i ich integrację.
4. Rozbudować narzędzia mapowe, testy automatyczne i deployment.
5. Dopiero po ukończeniu modułu Polska zaplanować moduł Świat i wybrać dla niego silnik.

Na obecnym etapie implementacja powinna koncentrować się na mapach podkładowych. Pozostałe funkcjonalności stanowią kierunek rozwoju, a nie wymagania do wykonania od razu. Nie należy podejmować otwartych decyzji technologicznych ani rozszerzać zakresu bez uzgodnienia.
