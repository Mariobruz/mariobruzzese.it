# Reindirizzamento affiliati (TradeTracker)

Servizio su Render, dominio `corsi.mariobruzzese.it`, campagna TradeTracker 41890.

- `index.php`: file ufficiale TradeTracker (redirect.zip, versione PHP). Modificato solo `$domainName = 'mariobruzzese.it'`.
- Il file salva il cookie `TT2_41890` (e `TTS_41890`) sul dominio `.mariobruzzese.it` e rimanda a `tc.tradetracker.net`, che registra il clic e porta il visitatore alla pagina della campagna.
- Il sito resta su GitHub Pages; qui gira solo questa pagina.
- DNS (Aruba): record CNAME `corsi` → indirizzo `.onrender.com` del servizio.

Non modificare `index.php` senza accordo con TradeTracker.
