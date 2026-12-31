// Setările paginii. Formularul „Ai locuit aici?” apare doar dacă completezi una din primele două.
window.CONFIG={
  email:'',        // adresa la care vin mesajele, de exemplu 'amintiri@exemplu.ro'; va fi vizibilă public
  formular:'',     // adresa scriptului de pe serverul tău, de exemplu '/bucurestiul-demolat/amintiri'
  // Miniaturi ale fotografiilor protejate, puse de editorul site-ului pe răspunderea lui.
  // Copiază fișierul în folderul miniaturi/ și adaugă un rând, de exemplu:
  // alba:[{src:'alba-1936.jpg',titlu:'Fațada, 1936',autor:'Fototeca Ortodoxiei Românești',an:'1936',link:'https://…'}]
  miniaturi:{},
  instalabil:false // true: site-ul se poate instala ca aplicație
};
