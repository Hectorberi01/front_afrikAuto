import { readFileSync } from 'fs';

const swagger = JSON.parse(readFileSync('scripts/swagger.json', 'utf-8'));

console.log("=== ENDPOINTS ===");
for (const [path, methods] of Object.entries(swagger.paths || {})) {
  for (const [method, details] of Object.entries(methods)) {
    console.log(`${method.toUpperCase()} ${path} -> ${details.summary || details.operationId || ''}`);
    if (details.requestBody) {
      const content = details.requestBody.content;
      if (content) {
        for (const [ct, val] of Object.entries(content)) {
          if (val.schema && val.schema.$ref) console.log(`  Body: ${val.schema.$ref}`);
          if (val.schema && val.schema.properties) console.log(`  Body props: ${Object.keys(val.schema.properties).join(', ')}`);
        }
      }
    }
    if (details.parameters) {
      for (const p of details.parameters) {
        console.log(`  Param: ${p.in}:${p.name} (${p.required ? 'required' : 'optional'})`);
      }
    }
    if (details.responses) {
      for (const [code, resp] of Object.entries(details.responses)) {
        let schema = '';
        if (resp.content) {
          const json = resp.content['application/json'];
          if (json && json.schema) {
            if (json.schema.$ref) schema = json.schema.$ref;
            else if (json.schema.type === 'array' && json.schema.items && json.schema.items.$ref) schema = `array of ${json.schema.items.$ref}`;
            else schema = JSON.stringify(json.schema).substring(0, 80);
          }
        }
        console.log(`  ${code}: ${resp.description || ''} ${schema}`);
      }
    }
  }
}

console.log("\n=== SCHEMAS ===");
for (const [name, schema] of Object.entries(swagger.components?.schemas || {})) {
  const props = Object.keys(schema.properties || {}).join(', ');
  console.log(`${name}: ${props}`);
}
