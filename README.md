# BayerVolleys Leverkusen - Saison 2025/26

Statische Webseite mit Spielkarten zur Saison 2025/26 von BayerVolleys Leverkusen in der Sparda 2. Liga Pro.

Die Seite enthält:

- alle 28 Saisonspiele
- Ergebnisse, Satzstände und Ballpunkte
- Tabellenplatz nach dem jeweiligen Spiel
- Spielnummern und matchIds
- Spieldauer, Zuschauer und Spielhalle
- planmäßige Uhrzeit je Spiel
- Teamlogos und Links zu Teamseiten
- MVPs mit Spielerinnenlinks
- Kurzberichte aus VBL-Spielartikeln bzw. neutralen Spieldaten
- Links zu Spieldetails, Statistik-PDF, Spielartikeln und YouTube-Video
- Punkteverlauf als Kreis-Kette
- Tabellenverlauf und Abschlusstabellen
- Kreuztabelle
- Saisonbilanz
- Leverkusener MVP-Auswertung
- YouTube-Aufrufe fuer 27 verfügbare Videos, sortiert nach Aufrufzahl

## Dateien

Die Seite besteht nur aus statischen Dateien:

- `index.html` - HTML-Struktur
- `styles.css` - Layout und Responsive Design
- `app.js` - Rendering, Filter, Sortierung und Berechnungen
- `games.js` - Spieldaten, Links, Logos, MVPs und YouTube-Aufrufe
- `cross-table.js` - Kreuztabelle der Liga

Es gibt keinen Build-Schritt und keine Server-Abhängigkeit.

## Lokal anschauen

Im Projektordner:

```bash
python3 -m http.server 8000
```

Danach im Browser öffnen:

```text
http://localhost:8000/
```

## Veröffentlichung auf knud-zabrocki.de

Empfohlen ist eine statische Unterseite auf dem Webspace.

1. Per FTP/SFTP oder Webhosting-Dateimanager einen Ordner anlegen, zum Beispiel:

```text
/bayervolleys-leverkusen-2025-26/
```

2. Diese fünf Dateien in den Ordner hochladen:

```text
index.html
styles.css
app.js
games.js
cross-table.js
```

3. Danach sollte die Seite erreichbar sein unter:

```text
https://knud-zabrocki.de/bayervolleys-leverkusen-2025-26/
```

## In WordPress einbinden

Wenn die Seite als eigene statische Unterseite auf dem Webspace liegt, kann sie in WordPress per Custom-HTML-Block eingebettet werden:

```html
<iframe
  src="https://knud-zabrocki.de/bayervolleys-leverkusen-2025-26/"
  style="width:100%; height:900px; border:0;"
  loading="lazy">
</iframe>
```

Bei sehr langer Seite kann die Hoehe erhoeht werden. Alternativ ist ein normaler Link auf die Unterseite oft sauberer.

## GitHub Pages

Das Repository kann auch direkt mit GitHub Pages veroeffentlicht werden:

Repository:

```text
https://github.com/Zappi77/bayervolleys-leverkusen-2025-26
```

1. GitHub-Repository oeffnen.
2. `Settings` -> `Pages`.
3. `Deploy from a branch` auswaehlen.
4. Branch `main`, Ordner `/root` waehlen.
5. Speichern.

Danach stellt GitHub eine Pages-URL bereit, typischerweise:

```text
https://zappi77.github.io/bayervolleys-leverkusen-2025-26/
```

Diese URL kann ebenfalls in WordPress verlinkt oder per iframe eingebettet werden.

## Daten aktualisieren

Die meisten Inhalte stehen in `games.js`.

Typische Anpassungen:

- YouTube-Aufrufe: `youtubeViews`
- Stichtag der YouTube-Aufrufe: `youtubeViewsDate`
- neue/andere Links: `videoUrl`, `videoUnavailable`, `articleUrl`
- Spieltexte: `gameSummaries`
- MVPs: `mvps`
- Logos: `teamLogoUrls`

Nach Aenderungen:

```bash
git add .
git commit -m "Update season data"
git push
```

## Hinweise

Die Teamlogos, Spieldetails, Statistik-PDFs, Spielartikel und YouTube-Videos werden extern verlinkt. Bildergalerien sind derzeit nicht hinterlegt.

## Änderungshistorie

### 24.06.2026

- Projekt aus der Köln-Vorlage für BayerVolleys Leverkusen angelegt
- 28 Leverkusen-Spiele aus der VBL-Teamseite übernommen
- Einzelsatzergebnisse, Ballpunkte, Spielnummern und matchIds ergänzt
- planmäßige Uhrzeiten, Spielhallen, Zuschauer und Spieldauer aus VBL-Daten ergänzt
- Tabellenplatz nach jedem Spiel aus dem offiziellen Tabellenverlauf übernommen
- MVPs mit Spielerinnenprofilen aus den VBL-Spieldetails ergänzt
- Artikel-Links und Kurzberichte aus den VBL-Spieldetailseiten ergänzt
- zwei bekannte YouTube-Links aus der Köln-Seite übernommen
- Google-Suchlinks nach DYN-Videos für Spiele ohne bekannten Direktlink ergänzt
- Bildergalerie-Links vorerst nicht hinterlegt
- Punkteverlauf, Tabellenverlauf, Abschlusstabellen, Kreuztabelle und Saisonbilanz angepasst

### 25.06.2026

- direkte YouTube-Links fuer 27 Spiele ergänzt
- Leverkusen gegen ESA Grimma Volleys als nicht verfügbares Video markiert
- YouTube-Aufrufzahlen fuer 27 verfügbare Videos erfasst
- defekte Live-Statistik-PDFs fuer drei Spiele durch funktionierende offizielle SAMS-PDFs ersetzt

### 01.07.2026

- offizielle Spielberichte und separate VBL-Live-Spielstatistiken für alle 28 Spiele zugeordnet
- abweichenden offiziellen SAMSscore-Spielbericht für Spiel #3136 berücksichtigt
- 53 erreichbare PDF-Links geprüft; fehlende VBL-Live-Statistiken für #3053, #3187 und #3180 als nicht verfügbar gekennzeichnet
- alle 89 auf 27 Spieldetailseiten hinterlegten Artikel mit Vereinsursprung erfasst; für Spiel #3201 sind keine Artikel hinterlegt
- Artikel je Spiel in einer eigenen Zeile mit farbigem Vereinskürzel ergänzt
- Footer mit Copyright sowie Links zu Impressum und Datenschutz ergänzt
- aus der Köln-Vorlage verbliebene interne Funktions- und CSS-Namen neutral beziehungsweise Leverkusen-spezifisch benannt
- Saisonbilanz für schmale Ansichten überarbeitet: zweispaltig und gestapelt bis 900 px, einspaltig bis 620 px
- Kurzberichte aller 28 Spiele aus Ergebnisdaten und vorhandenen Nachberichten auf jeweils drei vollständige Sätze erweitert
