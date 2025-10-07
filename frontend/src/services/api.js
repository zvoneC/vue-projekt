import axios from 'axios'
export async function listCategories(){ const {data}=await axios.get('/api/categories'); return data }
export async function listProducts({search='',categoryId=null,skip=0,take=12,sortBy='createdAt',sortDir='desc'}={}){ const params={search,skip,take,sortBy,sortDir}; if(categoryId) params.categoryId=categoryId; const {data}=await axios.get('/api/products',{params}); return data }
export async function getProduct(id){ const {data}=await axios.get('/api/products/'+id); return data }
export async function createProduct(payload){ const {data}=await axios.post('/api/products',payload); return data }
export async function updateProduct(id,payload){ const {data}=await axios.put('/api/products/'+id,payload); return data }
export async function removeProduct(id){ await axios.delete('/api/products/'+id) }