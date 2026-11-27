import express from 'express'; 
import 'dotenv/config'; 
 
const app = express(); 
app.use(express.json()); 
 
app.get('/health', (req, res) => { 
  res.json({ status: 'ok' }); 
}); 
 
app.get('/info', (req, res) => { 
  res.json({ 
    uc: 'Sistemas Distribuídos', 
    curso: 'TPSI',
    anoLetivo: '2026/2027', 
    estudante:  36337
  }); 
}); 
 
const port = process.env.PORT || 3000; 
app.listen(port, () => { 
  console.log(`API disponível em http://localhost:${port}`); 
});