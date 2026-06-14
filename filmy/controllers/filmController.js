const Film = require("../models/Film");

exports.vsechnyFilmy = async (req, res) => {
  const filmy = await Film.find().sort({ createdAt: -1 });
  res.render("filmy/index", { filmy });
};

exports.detailFilmu = async (req, res) => {
  const film = await Film.findById(req.params.id);
  res.render("filmy/show", { film });
};

exports.zobrazitFormularPridani = (req, res) => {
  res.render("filmy/create");
};

exports.pridatFilm = async (req, res) => {

  const { nazev, reziser, zanr, rok, popis } = req.body;
  let image = "";
  

  if (req.file) {
    image = req.file.filename;
  }
  
  await Film.create({ nazev, reziser, zanr, rok, popis, image });
  res.redirect("/filmy");
};

exports.zobrazitFormularUpravy = async (req, res) => {
  const film = await Film.findById(req.params.id);
  res.render("filmy/edit", { film });
};

exports.upravitFilm = async (req, res) => {
  const { nazev, reziser, zanr, rok, popis } = req.body;
  const data = { nazev, reziser, zanr, rok, popis };
  

  if (req.file) {
    data.image = req.file.filename;
  }
  
  await Film.findByIdAndUpdate(req.params.id, data);
  res.redirect(`/filmy/${req.params.id}`);
};

exports.smazatFilm = async (req, res) => {
  await Film.findByIdAndDelete(req.params.id);
  res.redirect("/filmy");
};