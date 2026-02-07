const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");

router.post("/", async (req,res)=>res.json(await new Contact(req.body).save()));
router.get("/", async (req,res)=>res.json(await Contact.find()));
router.delete("/:id", async (req,res)=>{
  await Contact.findByIdAndDelete(req.params.id);
  res.json({msg:"deleted"});
});
module.exports = router;