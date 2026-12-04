import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { store, save } from '../store.js';
const router = Router();
const products = [
 {id:'p1',name:'DAP Fertilizer',category:'Fertilizer',price:1350,unit:'50 kg bag',stock:24,emoji:'🌱',description:'Phosphorus-rich fertilizer for healthy root development.'},
 {id:'p2',name:'Urea',category:'Fertilizer',price:266,unit:'45 kg bag',stock:40,emoji:'🧪',description:'Nitrogen fertilizer. Apply according to soil and crop needs.'},
 {id:'p3',name:'NPK 19-19-19',category:'Fertilizer',price:1200,unit:'25 kg bag',stock:18,emoji:'🌿',description:'Balanced water-soluble NPK fertilizer.'},
 {id:'p4',name:'MOP (Potash)',category:'Fertilizer',price:850,unit:'50 kg bag',stock:0,emoji:'🍃',description:'Potassium source for crop development.'},
 {id:'p5',name:'Organic Compost',category:'Organic',price:450,unit:'20 kg bag',stock:35,emoji:'♻️',description:'Composted organic matter for soil improvement.'},
 {id:'p6',name:'Hybrid Paddy Seeds',category:'Seeds',price:350,unit:'1 kg pack',stock:28,emoji:'🌾',description:'Hybrid paddy seed pack. Check local suitability before purchase.'},
 {id:'p7',name:'Hybrid Maize Seeds',category:'Seeds',price:280,unit:'1 kg pack',stock:30,emoji:'🌽',description:'Maize seed pack for suitable growing conditions.'},
 {id:'p8',name:'Groundnut Seeds',category:'Seeds',price:220,unit:'1 kg pack',stock:20,emoji:'🥜',description:'Groundnut seed pack.'}
];
const schemes = [
 {name:'PM-KISAN',tag:'Direct Benefit',amount:'₹6,000/year',desc:'Income support for eligible farmer families in three instalments.',url:'https://pmkisan.gov.in/'},
 {name:'Pradhan Mantri Fasal Bima Yojana',tag:'Crop Insurance',amount:'Premium varies',desc:'Crop insurance support against specified natural risks.',url:'https://pmfby.gov.in/'},
 {name:'Kisan Credit Card',tag:'Credit / Loan',amount:'As per bank rules',desc:'Agricultural credit facility through participating banks.',url:'https://www.myscheme.gov.in/'},
 {name:'PM Krishi Sinchai Yojana',tag:'Irrigation',amount:'Subsidy varies',desc:'Initiatives supporting improved irrigation and water-use efficiency.',url:'https://pmksy.gov.in/'},
 {name:'Soil Health Card',tag:'Soil testing',amount:'Government service',desc:'Soil nutrient information and fertilizer recommendations.',url:'https://soilhealth.dac.gov.in/'},
 {name:'e-NAM',tag:'Market platform',amount:'Market access',desc:'Electronic national agriculture market platform.',url:'https://enam.gov.in/'}
];
const equipment = [
 {id:'e1',name:'Power Tiller',dailyRate:900,location:'Local partner listing',availability:'Available',emoji:'🚜'},
 {id:'e2',name:'Tractor',dailyRate:1800,location:'Local partner listing',availability:'Available',emoji:'🚜'},
 {id:'e3',name:'Rotavator',dailyRate:1200,location:'Local partner listing',availability:'Available',emoji:'⚙️'},
 {id:'e4',name:'Seed Drill',dailyRate:700,location:'Local partner listing',availability:'Available',emoji:'🌱'}
];
router.get('/products', (_req,res)=>res.json(products));
router.get('/schemes', (_req,res)=>res.json(schemes));
router.get('/equipment', (_req,res)=>res.json(equipment));
router.get('/market-prices', (_req,res)=>res.json([
 {crop:'Paddy',market:'Sample reference',price:2300,unit:'₹/quintal',note:'Illustrative only'},
 {crop:'Maize',market:'Sample reference',price:2100,unit:'₹/quintal',note:'Illustrative only'},
 {crop:'Groundnut',market:'Sample reference',price:6200,unit:'₹/quintal',note:'Illustrative only'},
 {crop:'Tomato',market:'Sample reference',price:1800,unit:'₹/quintal',note:'Illustrative only'}
]));
router.post('/orders', requireAuth, async (req,res)=>{
 const {items, total, address} = req.body || {};
 if (!Array.isArray(items) || !items.length || !Number.isFinite(Number(total)) || !address?.trim())
   return res.status(400).json({message:'Add products and provide a delivery address.'});
 const order={id:crypto.randomUUID(),userId:req.user.id,items,total:Number(total),address,status:'Placed',createdAt:new Date().toISOString()};
 store().orders.push(order); await save(); res.status(201).json(order);
});
router.get('/orders', requireAuth, (req,res)=>res.json(store().orders.filter(o=>o.userId===req.user.id).reverse()));
router.post('/rentals', requireAuth, async (req,res)=>{
 const {equipmentId,days} = req.body || {};
 const item=equipment.find(e=>e.id===equipmentId);
 if(!item || !Number.isInteger(Number(days)) || Number(days)<1 || Number(days)>30) return res.status(400).json({message:'Choose equipment and 1–30 rental days.'});
 const rental={id:crypto.randomUUID(),userId:req.user.id,equipment:item.name,days:Number(days),total:item.dailyRate*Number(days),status:'Request received',createdAt:new Date().toISOString()};
 store().rentals.push(rental); await save(); res.status(201).json(rental);
});
router.get('/rentals', requireAuth, (req,res)=>res.json(store().rentals.filter(r=>r.userId===req.user.id).reverse()));
router.post('/crop-recommendation', (req,res)=>{
 const {soil='loamy',season='kharif',water='medium'}=req.body||{};
 const map={kharif:['Paddy','Maize','Groundnut'],rabi:['Wheat','Chickpea','Mustard'],summer:['Green gram','Vegetables','Groundnut']};
 let picks=[...(map[season]||map.kharif)];
 if(water==='low') picks=picks.filter(x=>!['Paddy'].includes(x));
 if(soil==='sandy') picks=picks.filter(x=>['Groundnut','Millet','Green gram'].includes(x)).concat(['Millet']).slice(0,3);
 res.json({recommendations:picks,explanation:`General suggestions for ${soil} soil, ${season} season and ${water} water availability. Confirm locally before planting.`});
});
router.post('/plant-diagnosis', (req,res)=>{
 if(!req.body?.image) return res.status(400).json({message:'Please upload a plant leaf image.'});
 if(!process.env.PLANT_DIAGNOSIS_API_URL || !process.env.PLANT_DIAGNOSIS_API_KEY)
   return res.status(503).json({message:'Real plant-disease AI is not configured. Add a compatible provider URL and API key to backend/.env. No diagnosis has been made.'});
 res.status(501).json({message:'Provider adapter needs to be implemented for the selected diagnosis API. No diagnosis has been made.'});
});
export default router;
