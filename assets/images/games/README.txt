📁 PASTA DE IMAGENS DOS JOGOS — MicaGames
==========================================

Coloque aqui as imagens dos jogos no formato .jpg ou .png.

Nomes esperados (conforme definido em script.js):
  - elden-ring.jpg
  - cyberpunk.jpg
  - gow.jpg         (God of War: Ragnarök)
  - witcher.jpg
  - forza.jpg
  - re-village.jpg  (Resident Evil Village)
  - aoe4.jpg        (Age of Empires IV)
  - valorant.jpg

Tamanho recomendado: 800x500px ou similar (proporção 3:2 ou 16:9).

Para adicionar um novo jogo:
  1. Salve a imagem aqui com qualquer nome, ex: meu-jogo.jpg
  2. Abra script.js
  3. Adicione um novo objeto no array GAMES:

     {
       id: 9,
       title: "Meu Jogo",
       category: "Ação",
       image: "assets/images/games/meu-jogo.jpg",
       banner: "assets/images/games/meu-jogo.jpg",
       description: "Descrição curta aqui.",
       fullDescription: "Descrição completa aqui.",
       gallery: [
         "assets/images/games/meu-jogo.jpg",
         "assets/images/games/meu-jogo.jpg",
         "assets/images/games/meu-jogo.jpg"
       ],
       requirements: {
         "SO": "Windows 10",
         "Processador": "i5",
         "Memória": "8 GB RAM",
         "Placa de Vídeo": "GTX 1060",
         "Armazenamento": "20 GB"
       },
       featured: false
     }

  4. Pronto! O card aparece automaticamente no grid.
