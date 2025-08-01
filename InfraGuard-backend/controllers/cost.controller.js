const { getCostExplorerData } = require("../services/aws/costExplorer");

 exports.getCostData = async(req, res)=>{
    try {
    const data = await getCostExplorerData();
    console.log('data: ', data);
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
 }