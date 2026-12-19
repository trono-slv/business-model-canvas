/* © Dott. Salvatore Trono — Tutti i diritti riservati. Riproduzione vietata (L. 633/1941).
   Teoria a schede: Business Model Canvas e Lean Startup. */
window.TEORIA = {
  titolo: "Business Model Canvas e Lean Startup",
  sottotitolo: "Come descrivere, mettere alla prova e migliorare un modello di business: il Canvas, la proposta di valore, gli esperimenti e le metriche che contano.",
  area: "impresa",
  etichettaArea: "Impresa",
  qualifica: "Formatore · Creazione d'impresa",
  test: "index.html",
  aree: [
    {
      titolo: "Dall'idea al modello di business",
      icona: "💡",
      descrizione: "Perché non basta un'idea e perché un piano scritto non elimina l'incertezza.",
      schede: [
        { titolo: "Idea, modello di business e incertezza", sintesi: "Un'idea non è ancora un'impresa",
          html: "<p>L'<b>idea</b> è uno spunto iniziale. Il <b>modello di business</b> descrive come l'impresa <b>crea, distribuisce e cattura valore</b>: per chi lavora, che cosa offre, come raggiunge i clienti, come guadagna e quanto spende.</p><p>In un contesto innovativo c'è molta <b>incertezza</b>: non si sa ancora con precisione chi sono i clienti, quali problemi hanno, quanto sono disposti a pagare. Per questo le prime fasi servono soprattutto a <b>imparare</b>.</p>",
          ricorda: ["Il modello descrive come si crea, distribuisce e cattura valore", "All'inizio prevale l'incertezza", "Prima si impara, poi si scala"] },
        { titolo: "Business plan e falsa sicurezza", sintesi: "Numeri precisi su ipotesi non verificate",
          html: "<p>Il <b>business plan</b> tradizionale resta utile, ad esempio per chiedere finanziamenti. Il rischio è che trasformi <b>ipotesi non validate</b> in previsioni che sembrano certe: fatturati a cinque anni calcolati su clienti che nessuno ha ancora incontrato.</p><p>L'approccio Lean propone di partire da una <b>mappa di ipotesi</b> (il Canvas), verificarle con esperimenti e solo dopo consolidare i numeri.</p><div class='tt-cit'><b>In pratica</b> Prima di scrivere 40 pagine, chiediti: quali ipotesi, se fossero false, farebbero crollare il progetto? Parti da quelle.</div>",
          ricorda: ["Il piano non elimina l'incertezza", "Distinguere fatti e ipotesi", "Verificare prima le ipotesi più rischiose"] }
      ]
    },
    {
      titolo: "Il Business Model Canvas",
      icona: "🧩",
      descrizione: "I 9 blocchi di Osterwalder e come leggerli insieme.",
      schede: [
        { titolo: "I 9 blocchi del Canvas", sintesi: "Il modello di business su una sola pagina",
          html: "<p>Il <b>Business Model Canvas</b>, ideato da <b>Alexander Osterwalder</b> (con Yves Pigneur), descrive un modello di business in 9 blocchi:</p><div class='tt-kv'><b>1. Segmenti di clientela</b><span>per chi creiamo valore</span><b>2. Proposta di valore</b><span>perché dovrebbero scegliere noi</span><b>3. Canali</b><span>come raggiungiamo, vendiamo e consegniamo</span><b>4. Relazioni con i clienti</b><span>che rapporto costruiamo (assistenza personale, self-service, comunità…)</span><b>5. Flussi di ricavi</b><span>come e quanto incassiamo</span><b>6. Risorse chiave</b><span>i beni indispensabili: persone, attrezzature, brevetti, capitali</span><b>7. Attività chiave</b><span>ciò che dobbiamo fare bene per funzionare</span><b>8. Partner chiave</b><span>fornitori e alleati strategici</span><b>9. Struttura dei costi</b><span>le principali voci di spesa</span></div><p>Il lato destro (clienti, proposta, canali, relazioni, ricavi) riguarda il <b>valore</b> per il mercato; il lato sinistro (risorse, attività, partner, costi) riguarda l'<b>efficienza</b>.</p>",
          ricorda: ["9 blocchi su una pagina", "Destra = valore per il cliente", "Sinistra = come lo produciamo e a che costo"] },
        { titolo: "Usare il Canvas come mappa di ipotesi", sintesi: "Non un modulo da compilare una volta",
          html: "<ul><li>Ogni post-it del Canvas è un'<b>ipotesi</b>, non un fatto: «i ristoratori sono disposti a pagare 30 euro al mese».</li><li>I blocchi sono <b>collegati</b>: cambiare segmento di clientela cambia anche canali, relazioni e ricavi.</li><li>Il Canvas si aggiorna dopo ogni esperimento: è un documento vivo.</li><li>Funziona bene in gruppo, su una parete o su una lavagna digitale.</li></ul>",
          ricorda: ["Ogni blocco è un'ipotesi", "I blocchi sono collegati", "Si aggiorna dopo ogni prova"] },
        { titolo: "Il Lean Canvas", sintesi: "La versione di Ash Maurya per le startup",
          html: "<p>Il <b>Lean Canvas</b> di <b>Ash Maurya</b> rielabora il BMC in chiave più operativa e orientata al rischio. Sostituisce alcuni blocchi:</p><ul><li><b>Problema</b>: i 1-3 problemi principali del segmento;</li><li><b>Soluzione</b>: le caratteristiche minime per risolverli;</li><li><b>Metriche chiave</b>: i numeri che dicono se stiamo andando bene;</li><li><b>Vantaggio competitivo</b> (unfair advantage): ciò che è difficile da copiare.</li></ul><p>Restano segmenti, proposta di valore unica, canali, costi e ricavi.</p>",
          ricorda: ["Lean Canvas = Ash Maurya", "Parte dal problema", "Aggiunge metriche e vantaggio competitivo"] }
      ]
    },
    {
      titolo: "La proposta di valore",
      icona: "🎯",
      descrizione: "Value Proposition Canvas: capire il cliente prima della soluzione.",
      schede: [
        { titolo: "Il Value Proposition Canvas", sintesi: "Profilo del cliente e mappa del valore",
          html: "<p>Il <b>Value Proposition Canvas</b> ingrandisce due blocchi del BMC: segmenti di clientela e proposta di valore.</p><div class='tt-kv'><b>Customer Profile</b><span><b>Jobs</b> (che cosa il cliente cerca di fare), <b>Pains</b> (problemi, ostacoli, rischi, frustrazioni), <b>Gains</b> (benefici e risultati desiderati)</span><b>Value Map</b><span><b>Prodotti e servizi</b>, <b>Pain relievers</b> (come riduciamo i problemi), <b>Gain creators</b> (come creiamo benefici)</span></div><p>C'è <b>fit</b> quando la mappa del valore risponde davvero ai jobs, pains e gains più importanti del cliente.</p>",
          ricorda: ["Jobs, Pains, Gains", "Pain relievers e gain creators", "Fit = la soluzione risponde ai bisogni reali"] },
        { titolo: "Errori tipici nella proposta di valore", sintesi: "Innamorarsi della soluzione",
          html: "<ul><li>Partire dalla <b>soluzione</b> senza aver capito il problema.</li><li>Rivolgersi a «tutti»: un segmento troppo largo non si serve bene.</li><li>Elencare caratteristiche tecniche invece di benefici per il cliente.</li><li>Fidarsi delle opinioni («mi piacerebbe!») invece dei comportamenti (iscrizioni, preordini, pagamenti).</li><li>Non chiedersi perché il cliente oggi non risolve già il problema in un altro modo.</li></ul>",
          ricorda: ["Prima il problema, poi la soluzione", "Un segmento preciso", "Comportamenti, non opinioni"] }
      ]
    },
    {
      titolo: "Lean Startup: sperimentare",
      icona: "🧪",
      descrizione: "Build-Measure-Learn, MVP, ipotesi falsificabili ed esperimenti.",
      schede: [
        { titolo: "Il ciclo Build–Measure–Learn", sintesi: "Costruire poco, misurare, imparare",
          html: "<p>La <b>Lean Startup</b>, resa nota da <b>Eric Ries</b>, propone di ridurre gli sprechi imparando in fretta:</p><ol class='tt-steps'><li><b>Build</b>: costruisci il minimo per mettere alla prova un'ipotesi.</li><li><b>Measure</b>: misura il comportamento reale dei clienti.</li><li><b>Learn</b>: decidi se proseguire, correggere o cambiare direzione.</li></ol><p>L'obiettivo è ridurre il tempo di ogni giro: più cicli si fanno, più si impara prima di aver speso troppo.</p>",
          ricorda: ["Build, Measure, Learn", "Eric Ries", "Cicli brevi, meno sprechi"] },
        { titolo: "L'MVP", sintesi: "Il minimo per imparare",
          html: "<p>Il <b>Minimum Viable Product</b> è la versione minima che permette di <b>imparare qualcosa da clienti reali</b>. Non è un prodotto scadente, né il prodotto finale.</p><div class='tt-kv'><b>Landing page</b><span>una pagina che descrive l'offerta e misura iscrizioni o preordini</span><b>Video dimostrativo</b><span>mostra come funzionerebbe il prodotto</span><b>Concierge</b><span>il servizio è svolto a mano, in modo dichiarato, per pochi clienti</span><b>Wizard of Oz</b><span>all'utente il servizio sembra automatico, ma dietro le quinte lo svolgono persone</span><b>Prototipo</b><span>una versione grezza da far provare</span></div>",
          ricorda: ["MVP = minimo per imparare", "Landing page, concierge, Wizard of Oz", "Non è un prodotto scadente"] },
        { titolo: "Ipotesi falsificabili e soglie di successo", sintesi: "Sapere prima che cosa conta come risultato",
          html: "<p>Un'ipotesi è utile se può essere <b>smentita</b> dai dati. Deve indicare chi, che cosa, quanto ed entro quando:</p><div class='tt-cit'>«Almeno il 20% dei freelance che visitano la pagina lascerà l'email entro 7 giorni.»</div><p>«Il prodotto piacerà» non si può verificare. La <b>soglia di successo</b> va fissata <b>prima</b> dell'esperimento, per non interpretare i risultati a proprio favore dopo. Se i risultati sono ambigui, si riprogetta o si ripete l'esperimento.</p>",
          ricorda: ["Chi, che cosa, quanto, entro quando", "Soglia fissata prima del test", "Risultati ambigui: riprogettare il test"] },
        { titolo: "Desiderabilità, fattibilità, sostenibilità", sintesi: "In che ordine verificare i rischi",
          html: "<div class='tt-kv'><b>Desiderabilità</b><span>i clienti vogliono davvero una soluzione a questo problema?</span><b>Fattibilità</b><span>siamo in grado di realizzarla, con risorse e competenze disponibili?</span><b>Sostenibilità</b><span>il modello sta in piedi economicamente: ricavi maggiori dei costi?</span></div><p>Nell'approccio <b>risk-first</b> si parte di solito dalla desiderabilità: costruire perfettamente qualcosa che nessuno vuole è lo spreco più grande.</p>",
          ricorda: ["Desiderabilità prima di tutto", "Poi fattibilità e sostenibilità", "Lo spreco peggiore: ciò che nessuno vuole"] }
      ]
    },
    {
      titolo: "Misurare e decidere",
      icona: "📊",
      descrizione: "Metriche che contano, fit, pivot e startup innovative.",
      schede: [
        { titolo: "Vanity metrics e metriche actionable", sintesi: "Numeri che fanno piacere o che fanno decidere",
          html: "<div class='tt-kv'><b>Vanity metrics</b><span>numeri che sembrano belli ma non guidano decisioni: download totali, like, visualizzazioni non segmentate</span><b>Metriche actionable</b><span>collegate a comportamenti utili: tasso di conversione, retention dopo 30 giorni, clienti che riacquistano, costo di acquisizione per canale</span></div><p>Domanda chiave: <b>se questo numero cambia, che cosa decido di fare?</b> Se la risposta è «niente», probabilmente è una vanity metric.</p>",
          ricorda: ["Vanity = belle ma inutili", "Actionable = guidano decisioni", "Conversione e retention contano"] },
        { titolo: "Problem-Solution Fit e Product-Market Fit", sintesi: "Due traguardi diversi",
          html: "<ul><li><b>Problem-Solution Fit</b>: ci sono prove che la soluzione risponde a un problema reale di un segmento specifico.</li><li><b>Product-Market Fit</b>: il prodotto viene richiesto, usato e pagato da un mercato abbastanza grande; i clienti tornano e lo consigliano.</li></ul><p>Investire molto in marketing e vendite prima del fit significa spesso accelerare verso il fallimento.</p>",
          ricorda: ["Prima il Problem-Solution Fit", "Poi il Product-Market Fit", "Non scalare prima del fit"] },
        { titolo: "Pivot o perseverare", sintesi: "Cambiare strategia sulla base delle prove",
          html: "<p>Un <b>pivot</b> è un cambiamento strategico di una parte del modello basato sulle <b>evidenze</b> raccolte: un altro segmento di clienti, un'altra funzione principale, un altro modo di guadagnare. Non è una reazione emotiva né l'abbandono dell'impresa.</p><p>Esempi spesso citati: <b>Netflix</b>, passata dal noleggio di DVD per posta allo streaming adattando il modello a tecnologie e abitudini; <b>Facebook</b>, che ha validato la desiderabilità con un'adozione fortissima in un perimetro ristretto (Harvard) prima di espandersi.</p>",
          ricorda: ["Pivot = cambio basato su prove", "Non è una reazione emotiva", "Netflix e Facebook come esempi"] },
        { titolo: "Le startup innovative in Italia", sintesi: "Una disciplina specifica",
          html: "<p>In Italia la <b>startup innovativa</b> è disciplinata dal <b>D.L. 179/2012</b> e successive modifiche. Per ottenere lo status servono requisiti precisi (tra cui un oggetto sociale legato all'innovazione tecnologica e almeno un indicatore di innovazione come spese in ricerca e sviluppo, personale qualificato o titolarità di brevetti/software) e l'<b>iscrizione nella sezione speciale del Registro delle imprese</b>.</p><p>Lo status dà accesso a semplificazioni e agevolazioni per un periodo limitato. I requisiti sono stati modificati più volte: prima di presentare la domanda verifica sempre la normativa vigente sul sito del Ministero delle Imprese e del Made in Italy o della Camera di commercio.</p>",
          ricorda: ["D.L. 179/2012 e modifiche", "Sezione speciale del Registro delle imprese", "Verificare sempre i requisiti vigenti"] }
      ]
    }
  ]
};
