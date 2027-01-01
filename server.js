const http=require("http");
const fs=require("fs");
const path=require("path");

const root=__dirname;
const dataDir=path.join(root,"data");
const ordersFile=path.join(dataDir,"orders.json");
const port=process.env.PORT||4173;

if(!fs.existsSync(dataDir))fs.mkdirSync(dataDir);
if(!fs.existsSync(ordersFile))fs.writeFileSync(ordersFile,"[]");

const types={".html":"text/html",".css":"text/css",".js":"text/javascript",".json":"application/json",".svg":"image/svg+xml",".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".webp":"image/webp"};

const server=http.createServer((req,res)=>{
if(req.method==="POST"&&req.url==="/api/orders"){
let body="";
req.on("data",chunk=>{body+=chunk;if(body.length>100000){req.destroy();}});
req.on("end",()=>{
try{
const order=JSON.parse(body);
if(!order.customer?.name||!order.customer?.phone||!order.customer?.address||!Array.isArray(order.items)||order.items.length===0)throw new Error("Invalid order");
const orders=JSON.parse(fs.readFileSync(ordersFile,"utf8"));
orders.push(order);
fs.writeFileSync(ordersFile,JSON.stringify(orders,null,2));
res.writeHead(201,{"Content-Type":"application/json"});
res.end(JSON.stringify({success:true,orderId:order.id}));
}catch(error){res.writeHead(400,{"Content-Type":"application/json"});res.end(JSON.stringify({success:false,error:error.message}))}
});
return;
}

if(req.method==="GET"&&req.url==="/api/orders"){
res.writeHead(200,{"Content-Type":"application/json"});
res.end(fs.readFileSync(ordersFile,"utf8"));
return;
}

const requested=req.url.split("?")[0];
let filePath=path.join(root,requested==="/"?"index.html":requested);
if(!filePath.startsWith(root)){res.writeHead(403);res.end("Forbidden");return}
fs.readFile(filePath,(error,data)=>{
if(error){res.writeHead(404);res.end("Not found");return}
res.writeHead(200,{"Content-Type":types[path.extname(filePath).toLowerCase()]||"application/octet-stream"});
res.end(data);
});
});

server.listen(port,()=>console.log(`HARIKRISHNA MOBILE SHOP running at http://localhost:${port}`));
