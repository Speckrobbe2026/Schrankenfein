SCHRANKENFEIN 1.0 - Online/PWA

Alle Dateien und den Ordner images ins Wurzelverzeichnis des GitHub-Pages-Repositories hochladen. Dateinamen NICHT aendern. GitHub Pages muss HTTPS verwenden.

Firebase: Firestore Standard, E-Mail/Passwort-Anmeldung. Sicherheitsregeln: nur authentifizierte UID RR6ZNQSO4XUORmVzzfBxyrfSqQi2. Die Regeln muessen bereits veroeffentlicht sein.

Erster Start: auf beiden Geraeten mit demselben Firebase-Zugang anmelden; Geraetenamen separat eingeben. Bestandsdaten beginnen leer. Bei bestehender lokaler Version bleiben alte Daten im Browser, werden aber nicht in die Cloud importiert.

Wichtig: Die App braucht Internet fuer Anmeldung und Bestandsaenderungen. Der Service Worker speichert die Oberflaeche, nicht die Firestore-Daten. Cloud-Schreibfehler werden angezeigt. Bei gleichzeitigen Aenderungen am selben Datensatz kann die letzte Speicherung gewinnen. Fuer echte Alltagsnutzung bitte diesen Fall testen und spaeter transaktionssichere Bestandsbuchungen ergaenzen.

Gefrierfrank: Faecher 1-7, Fach 1 oben; Kategorie Suesses wird nicht gewuerfelt. Beim Wuerfeln wird ein Entnahmevorschlag aus den verfuegbaren Faechern angezeigt und vor Abzug bestaetigt.

Visuals in this file were generated with Microsoft Copilot.


UPDATE 1.1
- Gefrierfachmengen erscheinen einzeln und fett mit Einheit St.
- Veraltete Hinweise zur lokalen Speicherung wurden entfernt.
- Service-Worker-Cacheversion wurde erhoeht; Online-Anfragen nutzen bevorzugt das Netz.
- Der bestehende Firebase-Zugang und die Datenbank bleiben unveraendert.
- Die App braucht fuer synchronisierte Daten eine Internetverbindung.
- Zur Aktualisierung alle Dateien und images im bestehenden GitHub-Pages-Repository hochladen.

UPDATE 1.2: Gefrierbestand als vertikale Einheit: Gericht, Faecher und darunter rechts die Mengensteuerung. Keine Datenbank- oder Funktionsaenderung.

UPDATE 1.3: Fachchips und Mengensteuerung teilen sich auf breiten Ansichten dieselbe Zeile. Auf schmalen Handys duerfen sie umbrechen.

UPDATE 1.4: Auf breiten Bildschirmen bleiben Fachchips und Mengensteuerung nebeneinander. Auf Smartphones (bis 540px) steht die Mengensteuerung unter den Fachangaben und linksbuendig. Nur CSS-Layout, Versionsanzeige und Cachekennung aktualisiert. Firebase-Konfiguration und alle JS-Funktionen unveraendert.

UPDATE 1.4 Feinschliff: Fach-/Stueck-Chips auf Smartphones kompakter, damit sie links neben der Mengensteuerung Platz finden. Bei vielen Faechern umbrechen nur die Chips.

UPDATE 1.5: Gesundheit mit Medikamente/Supplemente/Bestellen; dynamische Supplement-Bestellanzeige bei Einkaufsfrank ohne doppelte persistierte Eintraege; 14-Tage-Erinnerung und 60 Papa-Sprueche. Bestehende Gesundheitsartikel ohne healthType bleiben unveraendert und werden nur im Medikamente-Reiter zur manuellen Zuordnung angezeigt, ohne automatische Bestellweiterleitung. Firebase-Konfiguration unveraendert. Fuer GitHub Pages Dateien im ZIP-Wurzelverzeichnis belassen. Test mit echter Firestore-Verbindung auf beiden Geraeten erforderlich.

UPDATE 1.5 Feinschliff: Gesundheitsbereich als eine alphabetische Liste mit Kategorien und Tanja/Rene-Checkboxen (Mehrfachauswahl), daneben nur Medis bestellen. Farbcodierung der Erinnerungsbox: 14-8 blau, 7-4 gruen, 3-0 gelb, ueberfaellig rot. Ein Artikel mit zwei Personen bleibt ein Datensatz und ein Bestand.

UPDATE 1.5 Feinschliff 2: Bei neuen Gesundheitsartikeln kein voreingestelltes Bestellintervall und kein vorausgewaehlter Bestelltermin. Beide Felder muessen beim ersten Erfassen manuell ausgefuellt werden. Bestehende Artikel behalten ihre Werte.

UPDATE 1.5 Feinschliff 3: Gesundheitsartikel ohne sichtbare Bestandsmenge und Plus/Minus, auch kein Mengenfeld im Formular. Bestehende qty-Werte bleiben intern unveraendert. Food und Nonfood unveraendert.
