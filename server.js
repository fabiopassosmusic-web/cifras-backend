
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const songs = [
  {
    id: 1,
    title: "Pra Não Dizer Que Não Falei das Flores",
    artist: "Geraldo Vandré",
    content: `C
Caminhando e cantando
      F        C
E seguindo a canção
        C
Somos todos iguais
        F          C
Braços dados ou não
        Am
Nas escolas, nas ruas
       G         C
Campos, construções
       F        C
Caminhando e cantando
       G          C
E seguindo a canção`
  },
  {
    id: 2,
    title: "Asa Branca",
    artist: "Luiz Gonzaga",
    content: `Quando olhei a terra ardendo
Qual fogueira de São João
Eu perguntei a Deus do céu, ai
Por que tamanha judiação`
  }
];

app.get("/songs", (req, res) => {
  res.json(songs);
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log("Servidor rodando na porta " + PORT);
});
