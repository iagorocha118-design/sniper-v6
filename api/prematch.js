module.exports = async function handler(req,res){
 res.status(200).json({
   games:[
     {league:"Teste",home:"Time A",away:"Time B",oddHome:null,posHome:null},
     {league:"Teste",home:"Time C",away:"Time D",oddHome:2.5,posHome:3}
   ]
 });
}
