# Anforderungen – Join Issue Collector

## Projektbeschreibung

Das bestehende Kanban-Board **Join** wird zu einem intelligenten **Issue Collector** erweitert. Wünsche und Aufgaben werden per E-Mail empfangen, mithilfe eines KI-gestützten Automatisierungs-Workflows analysiert und automatisch als sortierte Tickets in das Join-Board eingetragen.

## Rahmenbedingungen

- Projekttyp: Soloprojekt / Portfolio-Projekt
- Bearbeitungszeit laut Aufgabenbeschreibung: 1 Woche
- Ausgangspunkt: bestehendes Join Kanban-Board
- Automatisierungsplattform: n8n
- Integration über REST-APIs
- Eingabedaten: unstrukturierte Inhalte, insbesondere E-Mails

## Ziele

- [ ] Einen KI-gestützten Automatisierungs-Workflow in das bestehende Join-Projekt integrieren.
- [ ] Unstrukturierte Daten aus E-Mails mithilfe eines KI-Service analysieren und verarbeiten.
- [ ] Aus eingehenden Wünschen und Aufgaben automatisch strukturierte Tickets erzeugen.
- [ ] Erzeugte Tickets automatisch in das Join Kanban-Board eintragen und sinnvoll sortieren.
- [ ] Schutzmaßnahmen wie API-Ratenbegrenzung (Throttling) implementieren.
- [ ] Stabilität und Kostenkontrolle des Systems gewährleisten.

## Funktionaler Hauptablauf

1. Eine E-Mail mit einem Wunsch, Problem oder einer Aufgabe geht ein.
2. n8n empfängt die E-Mail und startet den Automatisierungs-Workflow.
3. Ein KI-Service analysiert den unstrukturierten E-Mail-Text.
4. Der Inhalt wird in strukturierte Ticketdaten umgewandelt.
5. Das Ticket wird über eine REST-API im Join-Board gespeichert.
6. Das Ticket erscheint automatisch in der passenden Board-Spalte.

## Vorgesehene Ticketdaten

- [ ] Titel
- [ ] Beschreibung
- [ ] Kategorie
- [ ] Priorität
- [ ] Fälligkeitsdatum, falls aus der E-Mail erkennbar
- [ ] Status beziehungsweise Board-Spalte
- [ ] Zugewiesene Person, falls erkennbar
- [ ] Teilaufgaben, falls vorhanden
- [ ] Herkunft oder Referenz zur ursprünglichen Anfrage
- [ ] Erstellertyp (`internal` oder `external`)
- [ ] Automatisch erzeugte E-Mail-Tickets starten im Status `triage`

## Voraussetzungen

- Erfolgreicher Abschluss des Join Kanban-Board-Projekts.
- Grundlegendes Verständnis von REST-APIs.
- Grundkenntnisse der Automatisierungsplattform n8n.

## Technische Anforderungen

- [ ] n8n-Workflow für den Empfang und die Verarbeitung von E-Mails erstellen.
- [ ] KI-Service zur Extraktion strukturierter Ticketdaten anbinden.
- [ ] Join beziehungsweise Firebase über eine geeignete REST-API anbinden.
- [ ] Eingaben validieren, bevor Tickets gespeichert werden.
- [ ] Fehlerfälle im Workflow behandeln und nachvollziehbar protokollieren.
- [ ] Rate Limiting beziehungsweise Throttling für externe APIs berücksichtigen.
- [ ] Doppelte Tickets möglichst erkennen oder verhindern.

## Sicherheit und Best Practices

- [ ] Zugangsdaten und API-Keys niemals im Quellcode speichern.
- [ ] Credentials und lokale Konfigurationsdateien konsequent über `.gitignore` schützen.
- [ ] Secrets bevorzugt in n8n Credentials oder sicheren Umgebungsvariablen speichern.
- [ ] Komplexe n8n Function-/Code-Nodes sauber mit JSDoc dokumentieren.
- [ ] Nur benötigte Daten an den KI-Service übertragen.
- [ ] Fehler und sensible Inhalte nicht ungeschützt protokollieren.

## Noch zu klärende Entscheidungen

- [ ] Welcher E-Mail-Anbieter beziehungsweise Trigger wird verwendet?
- [ ] Welcher KI-Service und welches Modell werden verwendet?
- [ ] Soll jedes KI-Ticket vor dem Speichern bestätigt werden oder vollständig automatisch entstehen?
- [ ] Nach welchen Regeln werden Kategorie, Priorität und Board-Spalte bestimmt?
- [ ] Wie werden Absender vorhandenen Join-Kontakten zugeordnet?
- [ ] Welche Rate Limits und Kostenobergrenzen gelten?
- [ ] Wie sollen fehlgeschlagene oder unvollständige Anfragen behandelt werden?

## Definition of Done

- [ ] Eine Test-E-Mail löst den n8n-Workflow erfolgreich aus.
- [ ] Die KI erzeugt ein gültiges, strukturiertes Ticket.
- [ ] Das Ticket wird ohne manuelle Dateneingabe im Join-Board angelegt.
- [ ] Kategorie, Priorität und Status werden korrekt übernommen.
- [ ] Fehlerfälle führen nicht zu beschädigten oder unvollständigen Board-Daten.
- [ ] API-Keys und Credentials sind nicht im GitHub-Repository enthalten.
- [ ] Der Workflow und komplexe Code-Nodes sind nachvollziehbar dokumentiert.
