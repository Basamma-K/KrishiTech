import { Router } from 'express';
const router=Router();
router.post('/',(req,res)=>{
 const q=String(req.body?.message||'').toLowerCase();
 let answer='I can help with crop planning, soil care, irrigation, fertilizers and basic farming calculations. Tell me your crop, soil type and growing season for more relevant guidance.';
 if(q.includes('yellow')||q.includes('leaf')) answer='Yellow leaves can have several causes, including nutrient imbalance, excess water, pests or disease. Check both sides of leaves, soil moisture and recent weather. Avoid applying chemicals until the cause is identified.';
 else if(q.includes('fertilizer')||q.includes('urea')) answer='Choose fertilizer based on a soil test and crop stage. Apply the recommended dose in split applications where advised, and avoid placing fertilizer directly against seeds or stems.';
 else if(q.includes('paddy')||q.includes('rice')) answer='Paddy planning depends on variety, season, water availability and local rainfall. Use certified seed, prepare a good nursery or follow your chosen establishment method, and monitor water and pests regularly.';
 else if(q.includes('profit')) answer='Estimate profit as total sales revenue minus seed, fertilizer, labour, irrigation, machinery, transport and other costs. Use the Profit Calculator in the dashboard to total these values.';
 res.json({answer,disclaimer:'General educational guidance only. Confirm crop-specific decisions with a local agricultural officer.'});
});
export default router;
