import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import { pool } from './db.js'
import 'dotenv/config'
const app = express()
app.use(cors()); app.use(express.json()); app.use(morgan('dev'))
app.get('/api/health', (_req,res)=>res.json({ok:true}))
app.get('/api/categories', async (_req,res)=>{ try{ const [rows]=await pool.query('SELECT id,name FROM categories ORDER BY name ASC'); res.json(rows)} catch(e){console.error(e); res.status(500).json({error:'DB error'})} })
app.get('/api/products', async (req,res)=>{
  const search=(req.query.search||'').toString().trim()
  const categoryId=req.query.categoryId?parseInt(req.query.categoryId):null
  const take=parseInt(req.query.take)||12
  const skip=parseInt(req.query.skip)||0
  const sortBy=['title','price','createdAt','stock'].includes(req.query.sortBy)?req.query.sortBy:'createdAt'
  const sortDir=(req.query.sortDir==='asc'?'ASC':'DESC')
  const params=[]; let where='WHERE 1=1'
  if(search){ where+=' AND (p.title LIKE ? OR p.description LIKE ?)'; params.push(`%${search}%`,`%${search}%`) }
  if(categoryId){ where+=' AND p.categoryId = ?'; params.push(categoryId) }
  try{
    const [rows]=await pool.query(`SELECT SQL_CALC_FOUND_ROWS p.id,p.title,p.description,p.price,p.stock,p.imageUrl,p.createdAt,p.categoryId,c.name AS categoryName FROM products p LEFT JOIN categories c ON c.id=p.categoryId ${where} ORDER BY ${sortBy} ${sortDir} LIMIT ? OFFSET ?`,[...params,take,skip])
    const [cnt]=await pool.query('SELECT FOUND_ROWS() AS total')
    res.json({items:rows,total:cnt[0].total})
  }catch(e){ console.error(e); res.status(500).json({error:'DB error'}) }
})
app.get('/api/products/:id', async (req,res)=>{ const id=parseInt(req.params.id); try{ const [rows]=await pool.query('SELECT * FROM products WHERE id=?',[id]); if(!rows.length) return res.status(404).json({error:'Not found'}); res.json(rows[0]) } catch(e){ console.error(e); res.status(500).json({error:'DB error'}) } })
app.post('/api/products', async (req,res)=>{ const {title,description,price,stock,imageUrl,categoryId}=req.body||{}; if(!title||!description) return res.status(400).json({error:'title i description su obavezni'}); try{ const [r]=await pool.query('INSERT INTO products (title,description,price,stock,imageUrl,categoryId) VALUES (?,?,?,?,?,?)',[title,description,Number(price)||0,Number(stock)||0,imageUrl||null,categoryId?Number(categoryId):null]); const [rows]=await pool.query('SELECT * FROM products WHERE id=?',[r.insertId]); res.status(201).json(rows[0]) } catch(e){ console.error(e); res.status(500).json({error:'DB error'}) } })
app.put('/api/products/:id', async (req,res)=>{ const id=parseInt(req.params.id); const {title,description,price,stock,imageUrl,categoryId}=req.body||{}; try{ const [rows]=await pool.query('SELECT * FROM products WHERE id=?',[id]); if(!rows.length) return res.status(404).json({error:'Not found'}); const ex=rows[0]; await pool.query('UPDATE products SET title=?,description=?,price=?,stock=?,imageUrl=?,categoryId=? WHERE id=?',[title??ex.title,description??ex.description,price!==undefined?Number(price):ex.price,stock!==undefined?Number(stock):ex.stock,imageUrl!==undefined?imageUrl:ex.imageUrl,categoryId!==undefined?(categoryId?Number(categoryId):null):ex.categoryId,id]); const [u]=await pool.query('SELECT * FROM products WHERE id=?',[id]); res.json(u[0]) } catch(e){ console.error(e); res.status(500).json({error:'DB error'}) } })
app.delete('/api/products/:id', async (req,res)=>{ const id=parseInt(req.params.id); try{ const [r]=await pool.query('DELETE FROM products WHERE id=?',[id]); if(!r.affectedRows) return res.status(404).json({error:'Not found'}); res.status(204).send() } catch(e){ console.error(e); res.status(500).json({error:'DB error'}) } })
const PORT=process.env.PORT||4000; app.listen(PORT,()=>console.log('API running at http://localhost:'+PORT))